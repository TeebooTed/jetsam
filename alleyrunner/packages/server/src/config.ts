// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { isIP } from "node:net";
import { signingKeyFromEnv } from "@alleyrunner/jetsam";

/** Server settings from the environment (.env, git-ignored; see .env.example). */
export function loadConfig(env = process.env) {
  const dev = env.NODE_ENV !== "production";
  const publicOrigin = env.ALLEYRUNNER_PUBLIC_ORIGIN ?? "http://localhost:5185";
  return {
    dev,
    /** Address to listen on. Behind the Jetsam hub this is 127.0.0.1, so only the hub can reach it. */
    host: env.ALLEYRUNNER_HOST,
    port: Number(env.PORT ?? 5186),
    /** Origin the browser sees (the Vite dev server passes /auth, /api and /ws through). */
    publicOrigin,
    /**
     * Path the game is served under. The Jetsam hub uses /play/alleyrunner/ and passes requests on
     * without it, so /play/alleyrunner/api/me arrives here as /api/me.
     */
    appPath: env.ALLEYRUNNER_APP_PATH ?? "/",
    /** Browsers drop Secure cookies on plain http, which a home network may use. */
    secureCookies: publicOrigin.startsWith("https://"),
    signingKey: signingKeyFromEnv(env),
    counterPath: env.ALLEYRUNNER_SAVE_COUNTER_DB ?? "../../.server-data/save-counter.sqlite",
    counterSalt: env.ALLEYRUNNER_SAVE_COUNTER_SALT ?? "",
    seedSecret: env.SEED_SECRET ?? "",
    /** The leaderboard service the game server tells about publishes and unpublishes. */
    leaderboardUrl: env.ALLEYRUNNER_LEADERBOARD_URL ?? "http://localhost:5187",
    /**
     * Identity providers offered at login. Dev builds only talk to the local test pod server
     * (jetsam-platform.md: never point dev builds at real pod providers).
     */
    providers: dev
      ? [{ name: "Local test pod", issuer: env.ALLEYRUNNER_DEV_POD ?? "http://localhost:3021/" }]
      : (JSON.parse(env.ALLEYRUNNER_PROVIDERS ?? "[]") as { name: string; issuer: string }[]),
    /** Idle sessions are dropped after this long (memory only). */
    sessionIdleMs: 2 * 60 * 60 * 1000,
  };
}
export type Config = ReturnType<typeof loadConfig>;

/**
 * Which typed-in addresses this server will fetch. The address comes from anyone who can open the
 * page, so it must not become a way to make the server call other machines on a home network:
 * plain http is only fetched from the pod servers the operator listed.
 */
export function webIdAllowed(cfg: Config, webId: string): boolean {
  let url: URL;
  try {
    url = new URL(webId);
  } catch {
    return false;
  }
  if (cfg.providers.some((p) => new URL(p.issuer).origin === url.origin)) return true;
  if (cfg.dev) return url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (url.protocol !== "https:" || url.port !== "") return false;
  return url.hostname.includes(".") && !isIP(url.hostname.replace(/^\[|\]$/g, ""));
}

/** The same rule for identity providers. Dev builds accept only local ones. */
export function issuerAllowed(cfg: Config, issuer: string): boolean {
  return cfg.providers.some((p) => p.issuer === issuer) || webIdAllowed(cfg, issuer);
}
