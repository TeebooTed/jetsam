// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { applyRun, newSave } from "@alleyrunner/shared";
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

describe("signed Alley Runner data", async () => {
  const key = await generateSigningKey();
  const other = await generateSigningKey();
  const trusted = trustedKeys(key);

  it("a signed save verifies; edits, other subjects, stale seq and foreign keys don't", async () => {
    const payload = applyRun(newSave(), {
      caps: 40,
      score: 1500,
      distance: 900,
      defeated: { rat: 2, thug: 1, mugger: 0 },
    }).save;
    const doc = await signSave(payload, { subject: ME, seq: 5, key });
    expect(
      await verifySave(JSON.stringify(doc), { subject: ME, minSeq: 5, trustedKeys: trusted }),
    ).toMatchObject({ ok: true, seq: 5 });
    const edited = structuredClone(doc);
    edited.payload.caps = 999_999;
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

  it("outfit and strike-style receipts survive the Turtle round trip and verify; a tampered one doesn't", async () => {
    const file = "https://ragnar.pod.example/games/shared/entitlements/alleyrunner.ttl";
    const e = await signEntitlement(
      { file, code: "outfit-neon-night", name: "Neon night", subject: ME, kind: "outfit" },
      key,
    );
    const back = parseEntitlements(entitlementsToTurtle([e]), file);
    expect(back[0]).toMatchObject({
      code: "outfit-neon-night",
      portable: true,
      cosmeticKind: "outfit",
    });
    expect(await verifyEntitlement(back[0]!, trusted, ME)).toBe(true);
    expect(await verifyEntitlement({ ...back[0]!, code: "outfit-gold-rush" }, trusted, ME)).toBe(
      false,
    );
  });

  it("a signed Daily Alley result verifies; an edited score or distance fails", async () => {
    const r = await signResult(
      {
        subject: ME,
        mode: "daily",
        period: "2026-11-27",
        seed: 42,
        score: 5100.7,
        distance: 1820.4,
        displayName: "Ragnar",
      },
      key,
    );
    expect(r.score).toBe(5100);
    expect(r.distance).toBe(1820);
    expect((await verifyResult(JSON.parse(JSON.stringify(r)), trusted)).ok).toBe(true);
    expect((await verifyResult({ ...structuredClone(r), score: 9000 }, trusted)).ok).toBe(false);
    expect((await verifyResult({ ...structuredClone(r), distance: 9000 }, trusted)).ok).toBe(false);
    expect((await verifyResult(r, trustedKeys(other))).ok).toBe(false);
  });
});
