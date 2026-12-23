// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// A stand-in for a second Jetsam game (M6 acceptance: "a second Jetsam game can read that
// achievement"). It knows nothing about Steelmerc except its issuer id and PUBLIC key; it logs in
// as the player (local test pod, client credentials), finds the achievements container through
// the Type Index (read-only), and reads and verifies every achievement there.
// Usage: tsx packages/jetsam/scripts/second-game.ts <email> <password> <webId>
// Needs STEELMERC_SIGNING_PUBLIC_KEY (from .env). Local test pods only.
import { devLogin } from "./dev-login";
import {
  JETSAM,
  STEELMERC_KEYS,
  STEELMERC_KEY_ID,
  findRegistrations,
  readAllAchievements,
} from "../src";

const [email, password, webId] = process.argv.slice(2);
if (!email || !password || !webId)
  throw new Error("usage: second-game.ts <email> <password> <webId>");
const pub = process.env.STEELMERC_SIGNING_PUBLIC_KEY;
if (!pub) throw new Error("STEELMERC_SIGNING_PUBLIC_KEY is not set");

const s = await devLogin(email, password, webId);
const containers = (await findRegistrations(webId, `${JETSAM}Achievement`, s.fetch))
  .map((r) => r.instanceContainer)
  .filter((u): u is string => !!u);
const trusted = [{ id: STEELMERC_KEY_ID, controller: STEELMERC_KEYS, publicKeyMultibase: pub }];
const all = [];
for (const c of containers) all.push(...(await readAllAchievements(c, s.fetch, trusted, webId)));
console.log(
  JSON.stringify({
    containers,
    achievements: all.map((a) => ({
      code: a.code,
      name: a["schema:name"],
      issuer: a.issuer,
      earnedAt: a.earnedAt,
      verified: a.verified,
    })),
  }),
);
await s.logout();
