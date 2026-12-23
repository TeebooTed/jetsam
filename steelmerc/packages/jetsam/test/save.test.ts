// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { applyHangarAction, newSavePayload } from "@steelmerc/shared";
import { SaveCounterStore } from "../src/counter";
import { trustedKeys } from "../src/keys";
import { signSave, verifySave } from "../src/save";
import { generateSigningKey } from "../src/signing";

const RAGNAR = "http://localhost:3001/ragnar/profile/card#me";
const SIGRID = "http://localhost:3001/sigrid/profile/card#me";

describe("signed saves", async () => {
  const key = await generateSigningKey();
  const trusted = trustedKeys(key);
  const payload = newSavePayload("RAGNAR");

  it("round-trips: sign, then verify for the same player", async () => {
    const doc = await signSave(payload, { subject: RAGNAR, seq: 1, key });
    expect(doc.proof?.cryptosuite).toBe("eddsa-rdfc-2022");
    const r = await verifySave(JSON.stringify(doc), {
      subject: RAGNAR,
      minSeq: 1,
      trustedKeys: trusted,
    });
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.payload).toEqual(payload);
  });

  it("rejects a hand-edited save", async () => {
    const doc = await signSave(payload, { subject: RAGNAR, seq: 1, key });
    const edited = JSON.parse(JSON.stringify(doc));
    edited.payload.commendations = 99999;
    const r = await verifySave(edited, { subject: RAGNAR, minSeq: null, trustedKeys: trusted });
    expect(r).toMatchObject({ ok: false, reason: "bad_signature" });
  });

  it("rejects edits anywhere in the document, not just the payload", async () => {
    const doc = await signSave(payload, { subject: RAGNAR, seq: 5, key });
    for (const mutate of [
      (d: Record<string, unknown>) => (d.seq = 6),
      (d: Record<string, unknown>) => (d.savedAt = "2030-01-01T00:00:00Z"),
      (d: Record<string, unknown>) => (d.sealed = { x: 1 }),
      (d: Record<string, unknown>) =>
        ((d.payload as { hangar: { activeMech: string } }).hangar.activeMech = "kraken"),
    ]) {
      const edited = JSON.parse(JSON.stringify(doc));
      mutate(edited);
      expect(
        (await verifySave(edited, { subject: RAGNAR, minSeq: null, trustedKeys: trusted })).ok,
      ).toBe(false);
    }
  });

  it("rejects another player's save, even when correctly signed", async () => {
    const doc = await signSave(payload, { subject: SIGRID, seq: 1, key });
    expect(
      await verifySave(doc, { subject: RAGNAR, minSeq: null, trustedKeys: trusted }),
    ).toMatchObject({ ok: false, reason: "wrong_subject" });
  });

  it("rejects a save below the server's counter (rollback)", async () => {
    const old = await signSave(payload, { subject: RAGNAR, seq: 3, key });
    expect(
      await verifySave(old, { subject: RAGNAR, minSeq: 4, trustedKeys: trusted }),
    ).toMatchObject({ ok: false, reason: "stale_seq" });
    expect((await verifySave(old, { subject: RAGNAR, minSeq: 3, trustedKeys: trusted })).ok).toBe(
      true,
    );
  });

  it("rejects saves signed by an untrusted key", async () => {
    const other = await generateSigningKey();
    const doc = await signSave(payload, { subject: RAGNAR, seq: 1, key: other });
    expect(
      await verifySave(doc, { subject: RAGNAR, minSeq: null, trustedKeys: trusted }),
    ).toMatchObject({ ok: false, reason: "bad_signature" });
  });

  it("rejects junk", async () => {
    expect(
      await verifySave("{not json", { subject: RAGNAR, minSeq: null, trustedKeys: trusted }),
    ).toMatchObject({ ok: false, reason: "not_json" });
    expect(
      (
        await verifySave(
          { hello: "world" },
          { subject: RAGNAR, minSeq: null, trustedKeys: trusted },
        )
      ).ok,
    ).toBe(false);
  });

  it("signs a save after hangar actions (a payload with plating and a second suit)", async () => {
    let s = newSavePayload("RAGNAR");
    for (const a of [
      { type: "dev_grant", amount: 1000 },
      { type: "buy_plating", mech: "gull", tons: 2 },
      { type: "buy_mech", mech: "corsair" },
    ] as const) {
      const r = applyHangarAction(s, a);
      if (!r.ok) throw new Error(r.error);
      s = r.save;
    }
    const doc = await signSave(s, { subject: RAGNAR, seq: 2, key });
    const r = await verifySave(doc, { subject: RAGNAR, minSeq: 2, trustedKeys: trusted });
    expect(r.ok && r.payload.hangar.mechs.corsair).toBeTruthy();
  });
});

describe("save counter store", () => {
  it("stores only a salted hash → seq, and never lowers it", () => {
    const dir = mkdtempSync(join(tmpdir(), "steelmerc-counter-"));
    const store = new SaveCounterStore(join(dir, "c.sqlite"), "test-salt-0123456789");
    expect(store.get(RAGNAR)).toBeNull();
    store.bump(RAGNAR, 5);
    store.bump(RAGNAR, 3);
    expect(store.get(RAGNAR)).toBe(5);
    expect(store.get(SIGRID)).toBeNull();
    expect(store.key(RAGNAR)).toMatch(/^[0-9a-f]{64}$/);
    expect(store.key(RAGNAR)).not.toContain("ragnar");
    store.close();
  });

  it("refuses a missing or short salt", () => {
    expect(() => new SaveCounterStore(":memory:", "")).toThrow();
  });
});
