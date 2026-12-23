// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { resolve } from "node:path";
import { POPBLOCK_KEYS, POPBLOCK_KEY_ID } from "@popblock/jetsam";
import { BOARDS, rank, type BoardId } from "./board";
import { LeaderboardStore, RECHECK_MS } from "./service";

/**
 * PopBlock leaderboard service (step 6). Ranks only results players publish, after reading each
 * from the player's own pod and checking the game server's signature. It needs only the game's
 * PUBLIC key; it can't sign anything. Keeps only published entries (on disk, so a restart keeps
 * the board), and drops unpublished ones within hours.
 */

const PORT = Number(process.env.POPBLOCK_LEADERBOARD_PORT ?? 5182);
const pub = process.env.POPBLOCK_SIGNING_PUBLIC_KEY;
if (!pub || pub.startsWith("placeholder"))
  throw new Error("POPBLOCK_SIGNING_PUBLIC_KEY is required (pnpm keys:dev)");
const store = new LeaderboardStore(
  [{ id: POPBLOCK_KEY_ID, controller: POPBLOCK_KEYS, publicKeyMultibase: pub }],
  fetch,
  resolve(
    process.cwd(),
    process.env.POPBLOCK_LEADERBOARD_FILE ?? "../../.server-data/leaderboard.json",
  ),
);

function send(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}
async function readBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 200_000) throw new Error("Body too large");
  }
  return body ? (JSON.parse(body) as Record<string, unknown>) : {};
}
const PERIOD = /^(\d{4}-\d{2}-\d{2}|\d{4}-W\d{2})$/;

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const url = new URL(req.url ?? "/", "http://localhost");
  const body =
    req.method === "POST" ? await readBody(req).catch(() => ({}) as Record<string, unknown>) : {};
  switch (url.pathname) {
    case "/health":
      return send(res, 200, { ok: true, entries: store.entries.size });
    case "/submit": {
      const r = await store.submit(String(body.url ?? ""));
      return send(res, r.ok ? 200 : 400, r.ok ? { ok: true } : r);
    }
    case "/withdraw":
      return send(res, 200, { dropped: await store.withdraw(String(body.url ?? "")) });
    case "/periods": {
      const mode = url.searchParams.get("mode") === "weekly" ? "weekly" : "daily";
      const periods = [
        ...new Set([...store.entries.values()].filter((e) => e.mode === mode).map((e) => e.period)),
      ];
      return send(res, 200, { periods: periods.sort().reverse().slice(0, 30) });
    }
    case "/boards": {
      // GET for everyone; POST with { friends: [webId…] } for the friends-only view.
      const q = req.method === "POST" ? body : Object.fromEntries(url.searchParams);
      const mode = q.mode === "weekly" ? "weekly" : "daily";
      const period = String(q.period ?? "");
      const board = (BOARDS as readonly string[]).includes(String(q.board))
        ? (q.board as BoardId)
        : "score";
      if (!PERIOD.test(period)) return send(res, 400, { error: "bad_period" });
      const friends = Array.isArray(body.friends)
        ? new Set((body.friends as unknown[]).map(String).slice(0, 1000))
        : undefined;
      return send(res, 200, {
        rows: rank(store.entries.values(), { mode, period, board, friends, limit: 100 }),
      });
    }
    default:
      return send(res, 404, { error: "not_found" });
  }
}

createServer((req, res) => {
  handle(req, res).catch((e) => {
    console.error("leaderboard request failed:", (e as Error).message);
    if (!res.headersSent) send(res, 500, { error: "server_error" });
  });
}).listen(PORT, process.env.POPBLOCK_HOST, () =>
  console.log(`PopBlock leaderboard on :${PORT} (${store.entries.size} published)`),
);

// Re-check published results regularly (an hour's tick; each entry every RECHECK_MS).
setInterval(
  () => {
    store
      .recheck()
      .then(
        (r) => r.dropped && console.log(`leaderboard: dropped ${r.dropped} unpublished result(s)`),
      )
      .catch((e) => console.error("recheck failed:", (e as Error).message));
  },
  Math.min(RECHECK_MS, 60 * 60 * 1000),
).unref();
