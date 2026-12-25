// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { randomBytes } from "node:crypto";
import { Session } from "@inrupt/solid-client-authn-node";
import { WebSocketServer, type WebSocket } from "ws";
import {
  AGE_BRACKETS,
  SaveCounterStore,
  type AgeBracket,
  type GameSettings,
} from "@popblock/jetsam";
import { issuerAllowed, loadConfig, webIdAllowed } from "./config";
import { PlayerSession } from "./player";
import { Runs, type Finished, type RunMode } from "./runs";

/**
 * PopBlock game server.
 * - Login with Solid (jetsam-platform.md › Login and load flow), the age gate, and the signed
 *   save, achievements and look receipts in the player's pod (step 5).
 * - Ranked and Classic runs over a WebSocket at /ws: deals seeds, timestamps every move on its
 *   own clock and replays each run (step 4); a logged-in player's checked runs are signed into
 *   their pod; ranked results can be published to the leaderboard (step 6).
 * Keeps nothing about players between sessions: sessions and runs are memory only. The one thing
 * on disk is the save counter (salted hash of the WebID → highest save seq), as the platform allows.
 */

const cfg = loadConfig();
let seedSecret = cfg.seedSecret.startsWith("placeholder") ? "" : cfg.seedSecret;
if (!seedSecret) {
  if (!cfg.dev) throw new Error("SEED_SECRET is required");
  seedSecret = "popblock-dev-only-seed-key";
  console.log("SEED_SECRET not set: using the development key (seeds are guessable; fine locally)");
}
const counterPath = resolve(process.cwd(), cfg.counterPath);
mkdirSync(dirname(counterPath), { recursive: true });
const counter = new SaveCounterStore(counterPath, cfg.counterSalt);
const runs = new Runs(seedSecret);

/** In-memory only: logging-in sessions and logged-in players, by cookie id. */
const pending = new Map<string, Session>();
const players = new Map<string, PlayerSession>();
const COOKIE = "pb_sid";

function cookieId(req: IncomingMessage): string | null {
  const m = /(?:^|;\s*)pb_sid=([A-Za-z0-9_-]+)/.exec(req.headers.cookie ?? "");
  return m ? m[1]! : null;
}
function setCookie(res: ServerResponse, id: string | null): void {
  res.setHeader(
    "set-cookie",
    id
      ? `${COOKIE}=${id}; Path=${cfg.appPath}; HttpOnly; SameSite=Lax${cfg.secureCookies ? "; Secure" : ""}`
      : `${COOKIE}=; Path=${cfg.appPath}; HttpOnly; Max-Age=0`,
  );
}
function send(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}
function redirect(res: ServerResponse, to: string): void {
  res.writeHead(302, { location: to });
  res.end();
}
async function readBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 16_000) throw new Error("Body too large");
  }
  return body ? (JSON.parse(body) as Record<string, unknown>) : {};
}

/** Resolve a typed-in WebID to its identity provider (solid:oidcIssuer). */
async function issuerForWebId(webId: string): Promise<string | null> {
  const res = await fetch(webId.split("#")[0]!, {
    headers: { accept: "text/turtle" },
    redirect: "error",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const text = await res.text();
  const m =
    /solid:oidcIssuer\s*<([^>]+)>/.exec(text) ??
    /<http:\/\/www\.w3\.org\/ns\/solid\/terms#oidcIssuer>\s*<([^>]+)>/.exec(text);
  return m ? m[1]! : null;
}

const PERIOD = /^(\d{4}-\d{2}-\d{2}|\d{4}-W\d{2})$/;

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const url = new URL(req.url ?? "/", cfg.publicOrigin);
  const sid = cookieId(req);
  const player = sid ? players.get(sid) : undefined;
  if (player) player.lastSeen = Date.now();

  if (url.pathname === "/api/health") return send(res, 200, { ok: true });

  // --- Login (steps 1–4)
  if (url.pathname === "/auth/providers") return send(res, 200, { providers: cfg.providers });

  if (url.pathname === "/auth/login") {
    let issuer = url.searchParams.get("issuer");
    const webId = url.searchParams.get("webId");
    if (!issuer && webId && webIdAllowed(cfg, webId))
      issuer = await issuerForWebId(webId).catch(() => null);
    if (!issuer) return redirect(res, `${cfg.appPath}?login_error=no_issuer`);
    if (!issuerAllowed(cfg, issuer))
      return redirect(res, `${cfg.appPath}?login_error=issuer_not_allowed`);
    const id = randomBytes(18).toString("base64url");
    const session = new Session({ sessionInfo: { sessionId: id, isLoggedIn: false } });
    pending.set(id, session);
    setCookie(res, id);
    try {
      await session.login({
        oidcIssuer: issuer,
        redirectUrl: `${cfg.publicOrigin}${cfg.appPath}auth/callback`,
        clientName: "PopBlock",
        handleRedirect: (to: string) => redirect(res, to),
      });
    } catch (e) {
      // The provider can't be reached, or this server doesn't trust its certificate.
      console.error("login failed:", (e as Error).message);
      pending.delete(id);
      if (!res.headersSent) redirect(res, `${cfg.appPath}?login_error=login_failed`);
    }
    return;
  }

  if (url.pathname === "/auth/callback") {
    const session = sid ? pending.get(sid) : undefined;
    if (!session) return redirect(res, `${cfg.appPath}?login_error=no_session`);
    try {
      await session.handleIncomingRedirect(
        `${cfg.publicOrigin}${cfg.appPath}auth/callback${url.search}`,
      );
      if (!session.info.isLoggedIn || !session.info.webId)
        return redirect(res, `${cfg.appPath}?login_error=not_logged_in`);
      pending.delete(sid!);
      const p = new PlayerSession(session, cfg, counter);
      await p.open();
      players.set(sid!, p);
      return redirect(res, cfg.appPath);
    } catch (e) {
      console.error("login failed:", (e as Error).message);
      return redirect(res, `${cfg.appPath}?login_error=login_failed`);
    }
  }

  if (url.pathname === "/auth/logout" && req.method === "POST") {
    if (player) await player.session.logout().catch(() => undefined);
    if (sid) {
      players.delete(sid);
      pending.delete(sid);
    }
    setCookie(res, null);
    return send(res, 200, { ok: true });
  }

  // --- Player API
  if (!url.pathname.startsWith("/api/")) return send(res, 404, { error: "not_found" });
  if (url.pathname === "/api/me")
    return send(res, 200, player ? player.view() : { loggedIn: false, dev: cfg.dev });
  if (!player) return send(res, 401, { error: "not_logged_in" });
  if (req.method !== "POST" && url.pathname !== "/api/results")
    return send(res, 405, { error: "post_only" });
  const body =
    req.method === "POST" ? await readBody(req).catch(() => ({}) as Record<string, unknown>) : {};

  try {
    switch (url.pathname) {
      case "/api/age": {
        const b = body.bracket as AgeBracket;
        if (!AGE_BRACKETS.includes(b)) return send(res, 400, { error: "bad_bracket" });
        await player.run(() => player.affirmAge(b));
        return send(res, 200, player.view());
      }
      case "/api/fresh-start":
        if (player.status.kind !== "rejected") return send(res, 409, { error: "not_rejected" });
        await player.run(() => player.freshStart());
        return send(res, 200, player.view());
      case "/api/retry":
        await player.run(() => player.retry());
        return send(res, 200, player.view());
      case "/api/settings": {
        const patch: Partial<GameSettings> = {};
        for (const k of ["sound", "haptics", "reducedMotion", "importFriends"] as const)
          if (typeof body[k] === "boolean") patch[k] = body[k] as boolean;
        if (typeof body.startLook === "string") patch.startLook = body.startLook;
        await player.run(() => player.setSettings(patch));
        return send(res, 200, player.view());
      }
      case "/api/results":
        return send(res, 200, { results: await player.run(() => player.results()) });
      case "/api/publish":
      case "/api/unpublish": {
        const mode = body.mode === "daily" || body.mode === "weekly" ? body.mode : null;
        const period =
          typeof body.period === "string" && PERIOD.test(body.period) ? body.period : null;
        if (!mode || !period) return send(res, 400, { error: "bad_result" });
        if (url.pathname === "/api/unpublish") {
          await player.run(() => player.unpublish(mode, period));
          return send(res, 200, { ok: true });
        }
        const r = await player.run(() => player.publish(mode, period));
        return send(res, r.ok ? 200 : 403, r);
      }
      default:
        return send(res, 404, { error: "not_found" });
    }
  } catch (e) {
    console.error(`${url.pathname} failed:`, (e as Error).message);
    return send(res, 502, { error: "pod_error" });
  }
}

const http = createServer((req, res) => {
  handle(req, res).catch((e) => {
    console.error("request failed:", (e as Error).message);
    if (!res.headersSent) send(res, 500, { error: "server_error" });
  });
});

// --- Runs over a WebSocket (verification steps 1–5). The login cookie ties a socket to a player.
const wss = new WebSocketServer({ server: http, path: "/ws", maxPayload: 4096 });
wss.on("connection", (ws: WebSocket, req: IncomingMessage) => {
  const owner = {};
  const sid = cookieId(req);
  const send = (msg: unknown) => ws.readyState === ws.OPEN && ws.send(JSON.stringify(msg));
  /** A checked run: tell the device, then sign it into a logged-in player's pod. */
  const finished = (result: Finished) => {
    send({ type: "result", result });
    const p = sid ? players.get(sid) : undefined;
    if (!p || !p.save) return;
    p.run(() => p.recordRun(result))
      .then((receipt) => send({ type: "saved", runId: result.runId, receipt, me: p.view() }))
      .catch((e) => console.error("recording a run failed:", (e as Error).message));
  };
  ws.on("message", (data) => {
    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(String(data));
    } catch {
      return send({ type: "error", error: "bad_json" });
    }
    const runId = String(msg.runId ?? "");
    switch (msg.type) {
      case "start": {
        const mode = (["daily", "weekly", "classic"] as const).find((m) => m === msg.mode);
        if (!mode) return send({ type: "error", error: "bad_mode" });
        const s = runs.start(mode as RunMode, owner);
        return send("error" in s ? { type: "error", error: s.error } : { type: "started", ...s });
      }
      case "move": {
        const r = runs.move(runId, msg.move, owner);
        if (!r.ok) {
          send({ type: "rejected", error: r.error });
          if (r.result) finished(r.result);
          return;
        }
        if (r.over) return finished(r.result);
        return send({ type: "ack" });
      }
      case "end": {
        const result = runs.end(runId, owner);
        return result ? finished(result) : send({ type: "error", error: "no_run" });
      }
      default:
        return send({ type: "error", error: "bad_type" });
    }
  });
  ws.on("close", () => runs.dropOwner(owner));
});

// Idle sessions are dropped (memory only).
setInterval(() => {
  const cutoff = Date.now() - cfg.sessionIdleMs;
  for (const [id, p] of players) if (p.lastSeen < cutoff) players.delete(id);
}, 60_000).unref();

http.listen(cfg.port, cfg.host, () => console.log(`PopBlock server on :${cfg.port}`));
