// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  DAILY_COUNT,
  applyDaily,
  createTeamWorld,
  baseConfig,
  dailyChallenges,
  dailyProgress,
  dayKey,
  isSavePayload,
  newPartyCode,
  newSavePayload,
  parsePartyCode,
  parsePing,
  pilotLevel,
  type MatchResult,
} from "../src";

const result = (o: Partial<MatchResult> = {}): MatchResult => ({
  mode: "ffa",
  kills: 20,
  deaths: 0,
  survived: true,
  won: true,
  wavesCleared: 0,
  commendations: 0,
  breakdown: { finish: 0, kills: 0, survive: 0, win: 0 },
  ...o,
});

describe("daily challenges", () => {
  it("are the same for everyone on a day, and never two of a kind", () => {
    const kinds = new Set<string>();
    for (let d = 1; d <= 28; d++) {
      const day = `2026-12-${String(d).padStart(2, "0")}`;
      const list = dailyChallenges(day);
      expect(list).toEqual(dailyChallenges(day));
      expect(list).toHaveLength(DAILY_COUNT);
      expect(new Set(list.map((c) => c.kind)).size).toBe(DAILY_COUNT);
      list.forEach((c) => kinds.add(c.kind));
    }
    expect(kinds.size).toBe(5);
    expect(dayKey(new Date("2026-12-23T23:59:59Z"))).toBe("2026-12-23");
  });

  it("pay once when finished, and start over the next day", () => {
    const day = "2026-12-23";
    let save = newSavePayload();
    let paid = 0;
    for (let i = 0; i < 6; i++) {
      const r = applyDaily(save, result({ mode: "survival", wavesCleared: 4 }), day);
      save = r.save;
      paid += r.completed.length;
    }
    const list = dailyChallenges(day);
    expect(paid).toBe(DAILY_COUNT);
    expect(save.commendations).toBe(list.reduce((a, c) => a + c.reward, 0));
    expect(dailyProgress(save, day)).toEqual(list.map((c) => c.goal));
    expect(dailyProgress(save, "2026-12-24")).toEqual([0, 0, 0]);
    expect(isSavePayload(save)).toBe(true);
  });

  it("a match with nothing to count changes nothing but the match count", () => {
    const r = applyDaily(
      newSavePayload(),
      result({ kills: 0, won: false, survived: false }),
      "2026-12-23",
    );
    dailyChallenges("2026-12-23").forEach((c, i) =>
      expect(r.save.daily!.progress[i]).toBe(c.kind === "matches" ? 1 : 0),
    );
  });
});

describe("pilot level", () => {
  it("starts at 1 and rises with the service record", () => {
    expect(pilotLevel({ matches: 0, wins: 0, kills: 0, deaths: 9 })).toMatchObject({
      level: 1,
      rank: "Cadet",
      into: 0,
    });
    const later = pilotLevel({ matches: 50, wins: 10, kills: 150, deaths: 0 });
    expect(later.level).toBeGreaterThan(8);
    expect(later.into).toBeLessThan(later.need);
  });
});

describe("parties and pings", () => {
  it("codes round-trip, and junk means public matchmaking", () => {
    const c = newPartyCode(() => 0.42);
    expect(parsePartyCode(` ${c.toLowerCase()} `)).toBe(c);
    for (const bad of ["", "ABC", "<b>12", 7, null, "AEIOU"]) expect(parsePartyCode(bad)).toBe("");
  });

  it("pings off the map or malformed are dropped; a bad target becomes a plain spot", () => {
    expect(parsePing({ x: 1, y: 2, z: 3, target: 4 }, 1000, 12)).toEqual({
      x: 1,
      y: 2,
      z: 3,
      target: 4,
    });
    expect(parsePing({ x: 1, y: 2, z: 3, target: 99 }, 1000, 12)!.target).toBeNull();
    for (const bad of [null, "x", {}, { x: NaN, y: 0, z: 0 }, { x: 900, y: 0, z: 0 }])
      expect(parsePing(bad, 1000, 12)).toBeNull();
  });

  it("a party fights a team battle on one side", () => {
    const players = ["a", "b", "c"].map((id) => ({ id, name: id, config: baseConfig("gull") }));
    const w = createTeamWorld({ mapId: "tide_flats", seed: 1, players, together: true });
    expect(w.mechs.filter((m) => m.kind === "player").map((m) => m.team)).toEqual([0, 0, 0]);
    expect(w.mechs.filter((m) => m.team === 1)).toHaveLength(6);
  });
});
