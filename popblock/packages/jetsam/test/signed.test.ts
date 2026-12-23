// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { applyRun, newSave } from "@popblock/shared";
import {
  entitlementsToTurtle,
  generateSigningKey,
  parseEntitlements,
  signEntitlement,
  signResult,
  signSave,
  trustedKeys,
  verifyEntitlement,
  verifyResult,
  verifySave,
} from "../src";

const ME = "https://ragnar.pod.example/profile/card#me";

describe("signed PopBlock data", async () => {
  const key = await generateSigningKey();
  const other = await generateSigningKey();
  const trusted = trustedKeys(key);

  it("a signed save verifies; edits, other subjects, stale seq and foreign keys don't", async () => {
    const payload = applyRun(
      newSave(),
      "daily",
      "2026-11-27",
      {
        seed: 1,
        score: 1500,
        moves: 20,
        over: true,
        splits: [{ points: 1000, ms: 30_000 }],
        unlocks: [],
        durationMs: 40_000,
        ranked: true,
      },
      "2026-11-27T10:00:00Z",
      new Set(),
    ).save;
    const doc = await signSave(payload, { subject: ME, seq: 5, key });
    expect(
      await verifySave(JSON.stringify(doc), { subject: ME, minSeq: 5, trustedKeys: trusted }),
    ).toMatchObject({ ok: true, seq: 5 });
    const edited = structuredClone(doc);
    edited.payload.best.daily = 999_999;
    expect(
      await verifySave(edited, { subject: ME, minSeq: null, trustedKeys: trusted }),
    ).toMatchObject({ ok: false, reason: "bad_signature" });
    expect(
      await verifySave(doc, {
        subject: "https://x.example/#me",
        minSeq: null,
        trustedKeys: trusted,
      }),
    ).toMatchObject({ ok: false, reason: "wrong_subject" });
    expect(await verifySave(doc, { subject: ME, minSeq: 6, trustedKeys: trusted })).toMatchObject({
      ok: false,
      reason: "stale_seq",
    });
    expect(
      await verifySave(doc, { subject: ME, minSeq: null, trustedKeys: trustedKeys(other) }),
    ).toMatchObject({ ok: false, reason: "bad_signature" });
  });

  it("look entitlements survive the Turtle round trip and verify; a tampered one doesn't", async () => {
    const file = "https://ragnar.pod.example/games/shared/entitlements/popblock.ttl";
    const e = await signEntitlement(
      { file, code: "look-starfield", name: "Starfield", subject: ME },
      key,
    );
    const back = parseEntitlements(entitlementsToTurtle([e]), file);
    expect(back).toHaveLength(1);
    expect(back[0]).toMatchObject({
      code: "look-starfield",
      portable: true,
      cosmeticKind: "block-theme",
    });
    expect(await verifyEntitlement(back[0]!, trusted, ME)).toBe(true);
    const forged = { ...back[0]!, code: "look-lava-flow" };
    expect(await verifyEntitlement(forged, trusted, ME)).toBe(false);
    expect(await verifyEntitlement(back[0]!, trusted, "https://x.example/#me")).toBe(false);
  });

  it("a signed ranked result verifies; an edited time or score fails", async () => {
    const r = await signResult(
      {
        subject: ME,
        mode: "daily",
        period: "2026-11-27",
        seed: 42,
        score: 5100,
        splits: [
          { points: 1000, ms: 21_000 },
          { points: 5000, ms: 88_000 },
        ],
        displayName: "Ragnar",
      },
      key,
    );
    expect((await verifyResult(JSON.parse(JSON.stringify(r)), trusted)).ok).toBe(true);
    const faster = structuredClone(r);
    faster.splits[1]!.ms = 50_000;
    expect((await verifyResult(faster, trusted)).ok).toBe(false);
    const higher = { ...structuredClone(r), score: 9000 };
    expect((await verifyResult(higher, trusted)).ok).toBe(false);
    expect((await verifyResult(r, trustedKeys(other))).ok).toBe(false);
  });
});
