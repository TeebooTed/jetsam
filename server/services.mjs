// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// The server parts of the games that ship with Jetsam: logins, signed saves, checked runs,
// leaderboards and online matches. Each runs only while its game is added, on 127.0.0.1.
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import * as Ed25519Multikey from "@digitalbazaar/ed25519-multikey";

/**
 * PopBlock and AlleyRunner share one shape: a game server, and a leaderboard that gets only the
 * public key, so it can check results but never sign one.
 */
const runsGame = (id, prefix) => ({
  prefix,
  secrets: ["SEED_SECRET"],
  processes: ({ keys, ports, origin, providers, dir }) => [
    {
      script: "main.mjs",
      env: {
        ...keys,
        PORT: ports[0],
        [`${prefix}_HOST`]: "127.0.0.1",
        [`${prefix}_PUBLIC_ORIGIN`]: origin,
        [`${prefix}_APP_PATH`]: `/play/${id}/`,
        [`${prefix}_PROVIDERS`]: JSON.stringify(providers),
        [`${prefix}_SAVE_COUNTER_DB`]: join(dir, "save-counter.sqlite"),
        [`${prefix}_LEADERBOARD_URL`]: `http://127.0.0.1:${ports[1]}`,
      },
    },
    {
      script: "leaderboard.mjs",
      env: {
        [`${prefix}_SIGNING_PUBLIC_KEY`]: keys[`${prefix}_SIGNING_PUBLIC_KEY`],
        [`${prefix}_HOST`]: "127.0.0.1",
        [`${prefix}_LEADERBOARD_PORT`]: ports[1],
        [`${prefix}_LEADERBOARD_FILE`]: join(dir, "leaderboard.json"),
      },
    },
  ],
  /** `path` is what follows /play/<id>, already normalized. Anything else is a file of the game. */
  route(path, ports) {
    if (/^\/(api|auth)\//.test(path) || path === "/ws") return { port: ports[0], path };
    // Only reading is public. The game server itself reports what players publish.
    if (path === "/lb/boards" || path === "/lb/periods") return { port: ports[1], path: path.slice(3) };
    return null;
  },
});

const SPECS = {
  steelmerc: {
    prefix: "STEELMERC",
    secrets: [],
    processes: ({ keys, ports, origin, providers, dir }) => [
      {
        script: "main.mjs",
        env: {
          ...keys,
          STEELMERC_HOST: "127.0.0.1",
          STEELMERC_SERVER_PORT: ports[0],
          STEELMERC_MATCH_PORT: ports[1],
          STEELMERC_MATCH_PUBLIC_URL: "/match",
          STEELMERC_PUBLIC_ORIGIN: origin,
          STEELMERC_APP_PATH: "/play/steelmerc/",
          STEELMERC_PROVIDERS: JSON.stringify(providers),
          STEELMERC_SAVE_COUNTER_DB: join(dir, "save-counter.sqlite"),
        },
      },
    ],
    route: () => null, // it uses /auth, /api and /match at the top; see port.mjs
  },
  popblock: runsGame("popblock", "POPBLOCK"),
  alleyrunner: { ...runsGame("alleyrunner", "ALLEYRUNNER"), needsEval: true },
};
export const SERVICE_IDS = Object.keys(SPECS);

/** One signing key per game and port, made on first use. It never leaves the data folder. */
async function secrets(id, { prefix, secrets: extra }, dir) {
  const file = join(dir, "keys.json");
  if (existsSync(file)) return JSON.parse(readFileSync(file, "utf8"));
  mkdirSync(dir, { recursive: true });
  const pair = await Ed25519Multikey.generate({
    id: `https://${id}.jetsam.world/keys#2026`,
    controller: `https://${id}.jetsam.world/keys`,
  });
  const keys = {
    [`${prefix}_SIGNING_PUBLIC_KEY`]: pair.publicKeyMultibase,
    [`${prefix}_SIGNING_SECRET_KEY`]: pair.secretKeyMultibase,
    [`${prefix}_SAVE_COUNTER_SALT`]: randomBytes(24).toString("base64url"),
    ...Object.fromEntries(extra.map((name) => [name, randomBytes(24).toString("base64url")])),
  };
  writeFileSync(file, JSON.stringify(keys, null, 2), { mode: 0o600 });
  return keys;
}

/** Keeps one process running, starting it again with growing waits if it stops. */
class Process {
  constructor(label, script, env, log) {
    Object.assign(this, { label, script, env, log });
    this.child = null;
    this.wanted = true;
    this.crashes = 0;
    this.start();
  }
  start() {
    const child = spawn(process.execPath, ["--disable-warning=ExperimentalWarning", this.script], {
      stdio: "inherit",
      env: {
        PATH: process.env.PATH,
        NODE_EXTRA_CA_CERTS: process.env.NODE_EXTRA_CA_CERTS ?? "",
        NODE_ENV: "production",
        ...Object.fromEntries(Object.entries(this.env).map(([k, v]) => [k, String(v)])),
      },
    });
    this.child = child;
    const startedAt = Date.now();
    child.on("exit", (code) => {
      this.child = null;
      if (!this.wanted) return;
      if (Date.now() - startedAt > 60_000) this.crashes = 0;
      const wait = Math.min(60, 2 ** this.crashes++);
      this.log(`${this.label} stopped (${code}); starting it again in ${wait} s`);
      setTimeout(() => this.wanted && this.start(), wait * 1000).unref();
    });
  }
  stop() {
    this.wanted = false;
    this.child?.kill();
  }
}

export class Service {
  constructor({ id, scriptDir, dataDir, origin, providers, ports, log = console.log }) {
    Object.assign(this, { id, scriptDir, origin, providers, ports, log });
    this.spec = SPECS[id];
    this.dir = join(dataDir, id);
    this.processes = [];
    this.wanted = false;
  }
  get running() {
    return this.processes.length > 0 && this.processes.every((p) => p.child);
  }
  async start() {
    if (this.wanted) return;
    this.wanted = true;
    if (!existsSync(join(this.scriptDir, "main.mjs"))) return;
    const keys = await secrets(this.id, this.spec, this.dir);
    if (!this.wanted || this.processes.length) return;
    this.processes = this.spec
      .processes({ ...this, keys })
      .map(({ script, env }) => new Process(`${this.id}/${script}`, join(this.scriptDir, script), env, this.log));
  }
  stop() {
    this.wanted = false;
    for (const p of this.processes) p.stop();
    this.processes = [];
  }
  route(path) {
    return this.spec.route(path, this.ports);
  }
}

/** Steelmerc's open matches, for the status page. Counts only. */
export async function matchStats(steelmerc) {
  const none = { online: false, pilots: 0, matches: [] };
  if (!steelmerc.running) return none;
  try {
    const res = await fetch(`http://127.0.0.1:${steelmerc.ports[0]}/api/stats`, { signal: AbortSignal.timeout(1000) });
    const { matches } = await res.json();
    return { online: true, pilots: matches.reduce((n, m) => n + m.pilots, 0), matches };
  } catch {
    return none;
  }
}
