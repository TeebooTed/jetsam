// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  achievementsToTurtle,
  parseAchievements,
  signAchievement,
  verifyAchievement,
} from "../src/achievements";
import { generateSigningKey } from "../src/signing";

const FILE = "http://localhost:3001/ragnar/games/shared/achievements/steelmerc.ttl";
const RAGNAR = "http://localhost:3001/ragnar/profile/card#me";

describe("signed achievements (jetsam:Achievement)", () => {
  it("sign → Turtle → parse → verify round trip", async () => {
    const key = await generateSigningKey();
    const a = await signAchievement(
      { file: FILE, code: "first-win", name: 'First "victory"', subject: RAGNAR },
      key,
    );
    const ttl = achievementsToTurtle([a]);
    expect(ttl).toContain("a jetsam:Achievement");
    expect(ttl).toContain('jetsam:code "first-win"');
    const [back] = parseAchievements(ttl, FILE);
    expect(back).toEqual(a);
    expect(await verifyAchievement(back!, [key], RAGNAR)).toBe(true);
  });

  it("rejects a tampered achievement, another subject, or an untrusted key", async () => {
    const key = await generateSigningKey();
    const other = await generateSigningKey();
    const a = await signAchievement(
      { file: FILE, code: "first-kill", name: "First kill", subject: RAGNAR },
      key,
    );
    const ttl = achievementsToTurtle([a]).replace('"first-kill"', '"first-win"');
    const [forged] = parseAchievements(ttl, FILE);
    expect(await verifyAchievement(forged!, [key])).toBe(false);
    expect(await verifyAchievement(a, [key], "http://localhost:3001/sigrid/profile/card#me")).toBe(
      false,
    );
    expect(await verifyAchievement(a, [other])).toBe(false);
  });

  it("garbage parses to nothing instead of throwing", () => {
    expect(parseAchievements("this is not turtle {{{", FILE)).toEqual([]);
  });
});
