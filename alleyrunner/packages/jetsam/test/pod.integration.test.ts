// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { newSave } from "@alleyrunner/shared";
import { devLogin } from "../scripts/dev-login";
import {
  appendEntitlements,
  entitlementsFile,
  generateSigningKey,
  publishResult,
  readOwnEntitlements,
  readPlayer,
  readSettings,
  readStateFile,
  setupPod,
  signEntitlement,
  signResult,
  signSave,
  trustedKeys,
  unpublishResult,
  verifyEntitlement,
  verifyResult,
  verifySave,
  writeAgeAffirmed,
  writePrivateResult,
  writeSettings,
  writeStateFile,
} from "../src";

// Runs against the local Community Solid Server (`pnpm pod` + `pnpm pod:seed`); skipped if it isn't up.
const BASE = process.env.POD_BASE ?? "http://localhost:3021";
const up = await fetch(`${BASE}/.account/`)
  .then((r) => r.ok)
  .catch(() => false);
const WEBID = `${BASE}/ragnar/profile/card#me`;

describe.skipIf(!up)("Alley Runner data in a real pod (local test server)", async () => {
  const session = up ? await devLogin("ragnar@pod.test", "alleyrunner-dev-ragnar", WEBID) : null;
  const f = session?.fetch as typeof fetch;
  const key = await generateSigningKey();

  it("finds or creates its locations through the Type Index, under a alleyrunner/ folder", async () => {
    const loc = await setupPod(WEBID, f);
    expect(loc.state).toMatch(/\/games\/alleyrunner\/state\.jsonld$/);
    expect(loc.settings).toMatch(/\/games\/alleyrunner\/settings\.ttl$/);
    expect((await setupPod(WEBID, f)).state).toBe(loc.state); // stable on a second login
  });

  it("age gate, settings with the jetsam:reducedMotion fallback", async () => {
    const loc = await setupPod(WEBID, f);
    await readPlayer(loc, WEBID, f); // login reads (and on first run creates) player.ttl first
    await writeAgeAffirmed(loc, "13+", f);
    expect((await readPlayer(loc, WEBID, f)).ageAffirmed).toBe("13+");
    await writeSettings(loc, { sound: false }, f);
    expect(await readSettings(loc, f)).toMatchObject({ sound: false, haptics: true });
  });

  it("a signed save round-trips with a conditional write", async () => {
    const loc = await setupPod(WEBID, f);
    const cur = await readStateFile(loc, f);
    const save = newSave();
    save.caps = 1234;
    const doc = await signSave(save, { subject: WEBID, seq: 1, key });
    const w = await writeStateFile(loc, JSON.stringify(doc), cur?.etag ?? null, f);
    expect(w.ok).toBe(true);
    const back = await readStateFile(loc, f);
    const v = await verifySave(back!.body, {
      subject: WEBID,
      minSeq: 1,
      trustedKeys: trustedKeys(key),
    });
    expect(v).toMatchObject({ ok: true, seq: 1 });
    // A stale ETag is refused rather than overwriting.
    const stale = await writeStateFile(loc, JSON.stringify(doc), '"stale"', f);
    expect(stale).toEqual({ ok: false, conflict: true });
  });

  it("look entitlements are appended once and verify", async () => {
    const loc = await setupPod(WEBID, f);
    const file = entitlementsFile(loc);
    // A fresh code per run: each run signs with a new test key, and old receipts are kept as they are.
    const code = `look-test-${Date.now()}`;
    const e = await signEntitlement(
      { file, code, name: "Neon night", subject: WEBID, kind: "outfit" },
      key,
    );
    await appendEntitlements(file, [e], f);
    await appendEntitlements(file, [e], f);
    const mine = (await readOwnEntitlements(file, f)).filter((d) => d.code === code);
    expect(mine).toHaveLength(1);
    expect(await verifyEntitlement(mine[0]!, trustedKeys(key), WEBID)).toBe(true);
  });

  it("a published result is readable by anyone and verifies; unpublishing removes it", async () => {
    const loc = await setupPod(WEBID, f);
    const doc = await signResult(
      {
        subject: WEBID,
        mode: "daily",
        period: "2026-11-27",
        seed: 7,
        score: 2200,
        distance: 900,
        displayName: "Ragnar",
      },
      key,
    );
    await writePrivateResult(loc, doc, f);
    const url = await publishResult(loc, doc, f);
    const anon = await fetch(url);
    expect(anon.status).toBe(200);
    expect((await verifyResult(await anon.json(), trustedKeys(key))).ok).toBe(true);
    await unpublishResult(loc, "daily", "2026-11-27", f);
    // Gone for anonymous readers (401 or 404: the public permission went with the file).
    expect([401, 403, 404]).toContain((await fetch(url)).status);
  });
});
