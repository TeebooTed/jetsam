// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { Session } from "@inrupt/solid-client-authn-node";
import { newSavePayload } from "@steelmerc/shared";
import { readPlayer, readStateFile, setupPod, writeAgeAffirmed, writeStateFile } from "../src/pod";
import { signSave, verifySave } from "../src/save";
import { generateSigningKey } from "../src/signing";
import { trustedKeys } from "../src/keys";
import {
  achievementsFile,
  appendAchievements,
  readAllAchievements,
  readOwnAchievements,
  signAchievement,
} from "../src/achievements";
import { JETSAM, findRegistrations, readFriends, readSettings, writeSettings } from "../src/pod";

// Runs against the local Community Solid Server (`pnpm pod` + `pnpm pod:seed`); skipped if it isn't up.
const BASE = process.env.POD_BASE ?? "http://localhost:3001";
const up = await fetch(`${BASE}/.account/`)
  .then((r) => r.ok)
  .catch(() => false);

interface Controls {
  password: { login: string };
  account: { clientCredentials: string };
}

async function clientSession(email: string, password: string, webId: string): Promise<Session> {
  const getJson = async <T>(res: Promise<Response>): Promise<T> => (await (await res).json()) as T;
  const controls = async (token?: string): Promise<Controls> =>
    (
      await getJson<{ controls: Controls }>(
        fetch(`${BASE}/.account/`, {
          headers: token ? { authorization: `CSS-Account-Token ${token}` } : {},
        }),
      )
    ).controls;
  const c0 = await controls();
  const { authorization } = await getJson<{ authorization: string }>(
    fetch(c0.password.login, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    }),
  );
  const c = await controls(authorization);
  const cred = (await (
    await fetch(c.account.clientCredentials, {
      method: "POST",
      headers: {
        authorization: `CSS-Account-Token ${authorization}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ name: `test-${Date.now()}`, webId }),
    })
  ).json()) as { id: string; secret: string };
  const session = new Session();
  await session.login({ clientId: cred.id, clientSecret: cred.secret, oidcIssuer: `${BASE}/` });
  return session;
}

describe.skipIf(!up)("pod layout and save I/O on the local pod", () => {
  const webId = `${BASE}/sigrid/profile/card#me`;

  it("sets up the Type Index and containers, then finds them again by registration", async () => {
    const s = await clientSession("sigrid@pod.test", "steelmerc-dev-sigrid", webId);
    const loc = await setupPod(webId, s.fetch);
    expect(loc.storage).toBe(`${BASE}/sigrid/`);
    expect(loc.state).toBe(`${BASE}/sigrid/games/steelmerc/state.jsonld`);
    expect(loc.playerDoc).toBe(`${BASE}/sigrid/games/shared/player.ttl`);
    const again = await setupPod(webId, s.fetch);
    expect(again).toEqual(loc);
    const idx = await (await s.fetch(loc.typeIndex)).text();
    expect(idx).toContain("https://jetsam.world/ns#GameState");
    for (const c of [loc.avatars, loc.achievements, loc.entitlements, loc.steelmercFolder])
      expect((await s.fetch(c, { method: "HEAD" })).ok).toBe(true);
    await s.logout();
  });

  it("age gate: player.ttl starts without a bracket; writing one sticks", async () => {
    const s = await clientSession("sigrid@pod.test", "steelmerc-dev-sigrid", webId);
    const loc = await setupPod(webId, s.fetch);
    const p = await readPlayer(loc, webId, s.fetch);
    expect(p).toHaveProperty("ageAffirmed");
    await writeAgeAffirmed(loc, "18+", s.fetch);
    expect((await readPlayer(loc, webId, s.fetch)).ageAffirmed).toBe("18+");
    await s.logout();
  });

  it("writes a signed save with If-None-Match, then If-Match; a stale ETag conflicts", async () => {
    const s = await clientSession("sigrid@pod.test", "steelmerc-dev-sigrid", webId);
    const loc = await setupPod(webId, s.fetch);
    await s.fetch(loc.state, { method: "DELETE" });
    const key = await generateSigningKey();
    const doc1 = await signSave(newSavePayload("SIGRID"), { subject: webId, seq: 1, key });
    const w1 = await writeStateFile(loc, JSON.stringify(doc1), null, s.fetch);
    expect(w1.ok).toBe(true);
    const read = await readStateFile(loc, s.fetch);
    expect(read).not.toBeNull();
    expect(
      (await verifySave(read!.body, { subject: webId, minSeq: 1, trustedKeys: trustedKeys(key) }))
        .ok,
    ).toBe(true);
    const doc2 = await signSave(newSavePayload("SIGRID"), { subject: webId, seq: 2, key });
    const w2 = await writeStateFile(loc, JSON.stringify(doc2), read!.etag, s.fetch);
    expect(w2.ok).toBe(true);
    const stale = await writeStateFile(loc, JSON.stringify(doc2), read!.etag, s.fetch);
    expect(stale).toEqual({ ok: false, conflict: true });
    const create = await writeStateFile(loc, JSON.stringify(doc2), null, s.fetch);
    expect(create).toEqual({ ok: false, conflict: true });
    await s.logout();
  });

  it("achievements: append without duplicates; any game finds and verifies them via the Type Index", async () => {
    const s = await clientSession("sigrid@pod.test", "steelmerc-dev-sigrid", webId);
    const loc = await setupPod(webId, s.fetch);
    const file = achievementsFile(loc);
    await s.fetch(file, { method: "DELETE" });
    const key = await generateSigningKey();
    const a = (code: string) => signAchievement({ file, code, name: code, subject: webId }, key);
    await appendAchievements(file, [await a("first-match")], s.fetch);
    await appendAchievements(file, [await a("first-match"), await a("first-kill")], s.fetch);
    expect((await readOwnAchievements(file, s.fetch)).map((d) => d.code)).toEqual([
      "first-match",
      "first-kill",
    ]);
    const [reg] = await findRegistrations(webId, `${JETSAM}Achievement`, s.fetch);
    expect(reg?.instanceContainer).toBe(loc.achievements);
    const all = await readAllAchievements(loc.achievements, s.fetch, trustedKeys(key), webId);
    expect(all.filter((d) => d.verified).map((d) => d.code)).toEqual(["first-match", "first-kill"]);
    const other = await generateSigningKey();
    const untrusted = await readAllAchievements(loc.achievements, s.fetch, trustedKeys(other));
    expect(untrusted.every((d) => !d.verified)).toBe(true);
    await s.logout();
  });

  it("settings and friends: approval is stored in the pod; friends come from foaf:knows", async () => {
    const s = await clientSession("sigrid@pod.test", "steelmerc-dev-sigrid", webId);
    const loc = await setupPod(webId, s.fetch);
    await writeSettings(loc, { importFriends: true }, s.fetch);
    expect((await readSettings(loc, s.fetch)).importFriends).toBe(true);
    await writeSettings(loc, { importFriends: false }, s.fetch);
    expect((await readSettings(loc, s.fetch)).importFriends).toBe(false);
    // `pnpm pod:seed` makes Ragnar and Sigrid friends.
    const friends = await readFriends(webId, s.fetch);
    expect(friends.map((f) => f.webId)).toContain(`${BASE}/ragnar/profile/card#me`);
    await s.logout();
  });
});
