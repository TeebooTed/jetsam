// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { randomBytes } from "node:crypto";
import { Session } from "@inrupt/solid-client-authn-node";
import { AGE_BRACKETS, SaveCounterStore, type AgeBracket } from "@steelmerc/jetsam";
import type { HangarAction, MatchResult } from "@steelmerc/shared";
import { Server as MatchServer, matchMaker } from "@colyseus/core";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { DEFAULT_SCHEMES, STARTER_MECH, baseConfig, suitConfigOf } from "@steelmerc/shared";
import { issuerAllowed, loadConfig, webIdAllowed } from "./config";
import { PlayerSession } from "./player";
import { MatchRoom } from "./match/room";
import { issueTicket } from "./match/tickets";

const cfg = loadConfig();
const counterPath = resolve(process.cwd(), cfg.counterPath);
mkdirSync(dirname(counterPath), { recursive: true });
const counter = new SaveCounterStore(counterPath, cfg.counterSalt);

/** In-memory only: logging-in sessions and logged-in players, by cookie id. */
const pending = new Map<string, Session>();
const players = new Map<string, PlayerSession>();
const COOKIE = "sm_sid";

function cookieId(req: IncomingMessage): string | null {
  const m = /(?:^|;\s*)sm_sid=([A-Za-z0-9_-]+)/.exec(req.headers.cookie ?? "");
  return m ? m[1]! : null;
}
function setCookie(res: ServerResponse, id: string | null): void {
  res.setHeader(
    "set-cookie",
    id
      ? `${COOKIE}=${id}; Path=/; HttpOnly; SameSite=Lax${cfg.secureCookies ? "; Secure" : ""}`
      : `${COOKIE}=; Path=/; HttpOnly; Max-Age=0`,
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
async function readJson(req: IncomingMessage): Promise<Record<string, unknown>> {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 64_000) throw new Error("Body too large");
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

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const url = new URL(req.url ?? "/", cfg.publicOrigin);
  const sid = cookieId(req);
  const player = sid ? players.get(sid) : undefined;
  if (player) player.lastSeen = Date.now();

  // --- Login (jetsam-platform.md › Login and load flow, steps 1–4)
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
        redirectUrl: `${cfg.publicOrigin}/auth/callback`,
        clientName: "Steelmerc",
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
      await session.handleIncomingRedirect(url.href);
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

  // Totals for the port's status page and metrics. Counts only: never names, WebIDs or addresses.
  if (url.pathname === "/api/stats") {
    const rooms = await matchMaker.query({ name: "match" });
    return send(res, 200, {
      hangars: players.size,
      matches: rooms.map((r) => ({
        mode: r.metadata?.mode,
        map: r.metadata?.map,
        phase: r.metadata?.phase,
        pilots: r.clients,
      })),
    });
  }

  // --- Player API
  if (!url.pathname.startsWith("/api/")) return send(res, 404, { error: "not_found" });
  if (url.pathname === "/api/me")
    return send(res, 200, player ? player.view() : { loggedIn: false, dev: cfg.dev });

  // Match entry: the seat (suit, upgrades, paint, name) comes from the signed save, never the client.
  if (url.pathname === "/api/match/ticket" && req.method === "POST") {
    const matchUrl = cfg.matchPublicUrl;
    if (!player) {
      // Guests play online in a starter Gull with default paint; nothing is saved.
      const name = `GUEST-${randomBytes(2).toString("hex").toUpperCase()}`;
      const d = DEFAULT_SCHEMES[STARTER_MECH];
      const seat = {
        name,
        config: baseConfig(STARTER_MECH),
        paint: { ...d, callsign: name.slice(0, 12) },
        guest: true,
      };
      return send(res, 200, { ticket: issueTicket(seat), matchUrl });
    }
    if (!player.save || player.view().blocked || player.age === null)
      return send(res, 403, { error: "not_ready" });
    const id = player.save.hangar.activeMech;
    const om = player.save.hangar.mechs[id]!;
    const scheme = om.schemes[om.activeScheme] ?? om.schemes[0]!;
    const p = player;
    const seat = {
      name: scheme.callsign,
      config: suitConfigOf(player.save, id),
      paint: scheme,
      guest: false,
      onResult: (r: MatchResult) => p.run(() => p.recordMatch(r)),
    };
    return send(res, 200, { ticket: issueTicket(seat), matchUrl });
  }

  if (!player) return send(res, 401, { error: "not_logged_in" });
  if (req.method !== "POST" && url.pathname !== "/api/save/download")
    return send(res, 405, { error: "method" });

  if (url.pathname === "/api/age") {
    const { bracket } = await readJson(req);
    if (!AGE_BRACKETS.includes(bracket as AgeBracket))
      return send(res, 400, { error: "bad_bracket" });
    await player.run(() => player.affirmAge(bracket as AgeBracket));
    return send(res, 200, player.view());
  }

  const gated = player.age === null || player.view().blocked;
  if (gated) return send(res, 403, { error: "age_gate" });

  if (url.pathname === "/api/hangar") {
    const { action } = await readJson(req);
    const r = await player.run(() => player.act(action as HangarAction));
    return send(res, r.ok ? 200 : 400, r.ok ? player.view() : { error: r.error, ...player.view() });
  }
  // Friends: the player approves (or stops) importing their Podsta friend graph.
  if (url.pathname === "/api/friends") {
    const { approve } = await readJson(req);
    if (typeof approve !== "boolean") return send(res, 400, { error: "bad_request" });
    await player.run(() => player.setFriendsImport(approve));
    return send(res, 200, player.view());
  }
  if (url.pathname === "/api/save/fresh-start") {
    if (player.status.kind !== "rejected") return send(res, 409, { error: "not_rejected" });
    await player.run(() => player.freshStart());
    return send(res, 200, player.view());
  }
  if (url.pathname === "/api/save/retry") {
    await player.run(() => player.retry());
    return send(res, 200, player.view());
  }
  if (url.pathname === "/api/save/download") {
    if (!player.signed) return send(res, 404, { error: "no_save" });
    res.writeHead(200, {
      "content-type": "application/ld+json",
      "content-disposition": 'attachment; filename="steelmerc-state.jsonld"',
    });
    res.end(JSON.stringify(player.signed, null, 2));
    return;
  }
  return send(res, 404, { error: "not_found" });
}

// Drop idle sessions: nothing about a player outlives their session.
setInterval(() => {
  const now = Date.now();
  for (const [id, p] of players) if (now - p.lastSeen > cfg.sessionIdleMs) players.delete(id);
}, 60_000).unref();

// Match server (Colyseus) on its own port; clients join with a ticket from /api/match/ticket.
const matchServer = new MatchServer({ transport: new WebSocketTransport(), greet: false });
matchServer.define("match", MatchRoom).filterBy(["mode", "map", "party"]);
void matchServer
  .listen(cfg.matchPort, cfg.host)
  .then(() => console.log(`Match server on :${cfg.matchPort}`));

createServer((req, res) => {
  handle(req, res).catch((e) => {
    console.error("request failed:", (e as Error).message);
    if (!res.headersSent) send(res, 500, { error: "server_error" });
  });
}).listen(cfg.port, cfg.host, () => {
  console.log(
    `Steelmerc server on :${cfg.port} (${cfg.dev ? "dev" : "production"}); public origin ${cfg.publicOrigin}`,
  );
});
