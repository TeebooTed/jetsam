// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  COMMENDATIONS,
  SURVIVAL_WIN_WAVES,
  applyMatchResult,
  createMatchState,
  createMech,
  createWorld,
  earnedAchievements,
  matchResultFor,
  newSavePayload,
  type MechState,
  type WorldState,
} from "../src";

const m = (id: string, team: 0 | 1 | null = null): MechState =>
  createMech({ id, defId: "corsair", name: id, kind: "player", x: 0, z: 0, yaw: 0, team });

function ended(mode: "ffa" | "team" | "survival", mechs: MechState[]): WorldState {
  const w = createWorld({
    mapId: "tide_flats",
    seed: 1,
    mechs,
    match: createMatchState(
      mode,
      mechs.map((x) => x.id),
      60,
    ),
  });
  w.match!.ended = true;
  return w;
}

describe("match results (game-design.md › Earning commendations)", () => {
  it("free-for-all: top of the standings wins; kills, finishing and surviving all pay", () => {
    const w = ended("ffa", [m("a"), m("b")]);
    w.match!.scores = { a: { kills: 3, deaths: 1 }, b: { kills: 1, deaths: 3 } };
    const a = matchResultFor(w, "a")!;
    expect(a.won).toBe(true);
    expect(a.commendations).toBe(
      COMMENDATIONS.finish + 3 * COMMENDATIONS.perKill + COMMENDATIONS.survive + COMMENDATIONS.win,
    );
    w.mechs[1]!.destroyed = true;
    const b = matchResultFor(w, "b")!;
    expect(b).toMatchObject({ won: false, survived: false, kills: 1, deaths: 3 });
    expect(b.commendations).toBe(COMMENDATIONS.finish + COMMENDATIONS.perKill);
  });

  it("team battle: the winning team wins; a draw wins nobody", () => {
    const w = ended("team", [m("a", 0), m("b", 1)]);
    w.match!.winnerTeam = 1;
    expect(matchResultFor(w, "a")!.won).toBe(false);
    expect(matchResultFor(w, "b")!.won).toBe(true);
    w.match!.winnerTeam = null;
    expect(matchResultFor(w, "b")!.won).toBe(false);
  });

  it(`survival: clearing ${SURVIVAL_WIN_WAVES} waves counts as a win`, () => {
    const w = ended("survival", [m("a", 0)]);
    w.match!.survival!.cleared = SURVIVAL_WIN_WAVES - 1;
    expect(matchResultFor(w, "a")!.won).toBe(false);
    w.match!.survival!.cleared = SURVIVAL_WIN_WAVES;
    expect(matchResultFor(w, "a")!.won).toBe(true);
  });

  it("no result before the match ends, or for a mech that isn't there", () => {
    const w = ended("ffa", [m("a")]);
    expect(matchResultFor(w, "zz")).toBeNull();
    w.match!.ended = false;
    expect(matchResultFor(w, "a")).toBeNull();
  });

  it("applying a result adds commendations and updates the record without touching the input", () => {
    const save = newSavePayload("RAGNAR");
    const w = ended("ffa", [m("a"), m("b")]);
    w.match!.scores = { a: { kills: 2, deaths: 0 }, b: { kills: 0, deaths: 2 } };
    const r = matchResultFor(w, "a")!;
    const next = applyMatchResult(save, r);
    expect(next.commendations).toBe(save.commendations + r.commendations);
    expect(next.record).toEqual({ matches: 1, wins: 1, kills: 2, deaths: 0 });
    expect(save.record.matches).toBe(0);
  });

  it("achievements: only ones not held yet", () => {
    const w = ended("ffa", [m("a"), m("b")]);
    w.match!.scores = { a: { kills: 1, deaths: 0 }, b: { kills: 0, deaths: 1 } };
    const r = matchResultFor(w, "a")!;
    expect(earnedAchievements(r, new Set())).toEqual(["first-match", "first-kill", "first-win"]);
    expect(earnedAchievements(r, new Set(["first-match", "first-kill"]))).toEqual(["first-win"]);
    const lose = matchResultFor(w, "b")!;
    expect(earnedAchievements(lose, new Set(["first-match"]))).toEqual([]);
  });
});
