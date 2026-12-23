// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  CORSAIR,
  CAPTURE_TIME,
  TEAM_DURATION,
  TIDE_FLATS,
  balanceTeams,
  baseConfig,
  createMatchState,
  createMech,
  createTeamWorld,
  createWorld,
  pickCpuChassis,
  step,
  teamOnTime,
  type MechState,
} from "../src";
import { DT, find, input, run } from "./helpers";

const m = (id: string, x: number, z: number, team: 0 | 1, yaw = 0): MechState =>
  createMech({ id, defId: "corsair", name: id, kind: "player", x, z, yaw, team });

describe("team setup", () => {
  it("balances humans by tonnage and fills both teams to six with CPUs", () => {
    const w = createTeamWorld({
      mapId: "tide_flats",
      seed: 4,
      players: [
        { id: "a", name: "A", config: baseConfig("kraken") },
        { id: "b", name: "B", config: baseConfig("gull") },
        { id: "c", name: "C", config: baseConfig("corsair") },
      ],
    });
    expect(w.mechs).toHaveLength(12);
    expect(w.mechs.filter((x) => x.team === 0)).toHaveLength(6);
    expect(w.mechs.filter((x) => x.team === 1)).toHaveLength(6);
    expect(find(w, "a").team).not.toBe(find(w, "c").team); // heaviest two split up
    expect(w.match!.mode).toBe("team");
    expect(w.match!.timeLeft).toBe(TEAM_DURATION);
    expect(w.match!.objectives).toHaveLength(3);
  });

  it("balanceTeams caps a team at six", () => {
    const t = balanceTeams(Array.from({ length: 12 }, (_, i) => ({ id: `p${i}`, tons: 25 })));
    expect(Object.values(t).filter((x) => x === 0)).toHaveLength(6);
  });

  it("CPU suits follow the players' average weight", () => {
    let r = 0;
    const rand = () => ((r = (r * 9301 + 49297) % 233280), r / 233280);
    const picks = Array.from({ length: 200 }, () => pickCpuChassis(25, rand));
    expect(picks.filter((p) => p === "gull" || p === "corsair")).toHaveLength(200);
    expect(picks.filter((p) => p === "gull").length).toBeGreaterThan(100);
    const heavy = Array.from({ length: 200 }, () => pickCpuChassis(95, rand));
    expect(heavy.every((p) => p === "kraken" || p === "breakwater")).toBe(true);
  });

  it("team spawns are on the map and clear of rocks", () => {
    for (const side of TIDE_FLATS.teamSpawns) {
      expect(side).toHaveLength(6);
      for (const s of side)
        for (const r of TIDE_FLATS.rocks)
          expect(Math.hypot(s.x - r.x, s.z - r.z)).toBeGreaterThan(r.radius + 5);
    }
  });
});

describe("no friendly fire", () => {
  it("shots hit a teammate's armor but deal no damage; an enemy takes damage", () => {
    const pitch = Math.atan2(CORSAIR.zones.center_torso.center[1] - CORSAIR.eye[1], 99);
    for (const [team, hurt] of [
      [0, false],
      [1, true],
    ] as const) {
      const shooter = m("s", 450, 450, 0);
      const target = m("t", 450, 350, team, Math.PI);
      let w = createWorld({ mapId: "tide_flats", seed: 1, mechs: [shooter, target] });
      w = run(w, 0.3, (w) => ({ s: input(find(w, "s"), { aimPitch: pitch }) }));
      w = run(w, DT, (w) => ({
        s: input(find(w, "s"), { aimPitch: pitch, fire: [true, false, false] }),
      }));
      const ct = find(w, "t").zones.center_torso;
      expect(ct.armor < ct.maxArmor).toBe(hurt);
    }
  });

  it("missiles don't lock onto teammates", () => {
    const pitch = Math.atan2(CORSAIR.zones.center_torso.center[1] - CORSAIR.eye[1], 299);
    let w = createWorld({
      mapId: "tide_flats",
      seed: 1,
      mechs: [m("s", 450, 450, 0), m("t", 450, 150, 0, Math.PI)],
    });
    w = run(w, 2, (w) => ({ s: input(find(w, "s"), { aimPitch: pitch }) }));
    expect(find(w, "s").lock.targetId).toBeNull();
  });
});

describe("objectives", () => {
  const obj = TIDE_FLATS.objectives[1]!;
  const teamWorld = (mechs: MechState[]) =>
    createWorld({
      mapId: "tide_flats",
      seed: 1,
      mechs,
      match: createMatchState(
        "team",
        mechs.map((x) => x.id),
        TEAM_DURATION,
        3,
      ),
    });

  it("one mech alone captures a neutral point in CAPTURE_TIME", () => {
    let w = teamWorld([m("a", obj.x, obj.z, 0), m("far", -450, -450, 1)]);
    w = run(w, CAPTURE_TIME - 0.5, () => ({}));
    expect(w.match!.objectives[1]!.owner).toBeNull();
    w = run(w, 1, () => ({}));
    expect(w.match!.objectives[1]!.owner).toBe(0);
  });

  it("more mechs capture faster (up to 3×); contested points don't move", () => {
    let w = teamWorld([
      m("a", obj.x, obj.z, 0),
      m("b", obj.x + 8, obj.z, 0),
      m("far", -450, -450, 1),
    ]);
    w = run(w, CAPTURE_TIME / 2 + 0.2, () => ({}));
    expect(w.match!.objectives[1]!.owner).toBe(0);
    let c = teamWorld([m("a", obj.x, obj.z, 0), m("e", obj.x + 8, obj.z, 1)]);
    c = run(c, 5, () => ({}));
    expect(c.match!.objectives[1]!.progress).toBe(0);
  });

  it("the other team must neutralize a point before taking it", () => {
    let w = teamWorld([m("a", obj.x, obj.z, 1), m("far", -450, -450, 0)]);
    w.match!.objectives[1] = { owner: 0, progress: 1 };
    w = run(w, CAPTURE_TIME + 0.5, () => ({}));
    expect(w.match!.objectives[1]!.owner).toBeNull();
    w = run(w, CAPTURE_TIME + 0.5, () => ({}));
    expect(w.match!.objectives[1]!.owner).toBe(1);
  });
});

describe("team battle end", () => {
  it("ends when one team is destroyed; no respawns", () => {
    const a = m("a", 450, 450, 0);
    const b = m("b", 450, 350, 1, Math.PI);
    b.zones.head.armor = 0;
    b.zones.head.structure = 0.01;
    let w = createWorld({
      mapId: "tide_flats",
      seed: 1,
      mechs: [a, b],
      match: createMatchState("team", ["a", "b"], TEAM_DURATION, 3),
    });
    const pitch = Math.atan2(CORSAIR.zones.head.center[1] - CORSAIR.eye[1], 99);
    w = run(w, 0.3, (w) => ({ a: input(find(w, "a"), { aimPitch: pitch }) }));
    w = run(w, DT * 2, (w) => ({
      a: input(find(w, "a"), { aimPitch: pitch, fire: [true, false, false] }),
    }));
    expect(w.match!.ended).toBe(true);
    expect(w.match!.winnerTeam).toBe(0);
    expect(w.match!.respawnIn).toEqual({});
  });

  it("on time: more points held wins; then more mechs alive; else a draw", () => {
    const w = createWorld({
      mapId: "tide_flats",
      seed: 1,
      mechs: [m("a", 0, 0, 0), m("b", 10, 0, 1), m("c", 20, 0, 1)],
      match: createMatchState("team", ["a", "b", "c"], TEAM_DURATION, 3),
    });
    w.match!.objectives = [
      { owner: 0, progress: 1 },
      { owner: 0, progress: 1 },
      { owner: 1, progress: -1 },
    ];
    expect(teamOnTime(w)).toBe(0);
    w.match!.objectives = [
      { owner: 0, progress: 1 },
      { owner: 1, progress: -1 },
      { owner: null, progress: 0 },
    ];
    expect(teamOnTime(w)).toBe(1); // tie on points, team 1 has two alive
    find(w, "c").destroyed = true;
    expect(teamOnTime(w)).toBeNull();
  });

  it("full 12-minute team battles of 12 Recruit CPUs run to the end", () => {
    // Several seeds: whether a point gets taken before one side is wiped out varies by match.
    let progress = 0;
    for (const seed of [31, 32, 33, 34, 35, 36, 37, 38]) {
      let w = createTeamWorld({ mapId: "tide_flats", seed, players: [] });
      let ticks = 0;
      while (!w.match!.ended) {
        w = step(w, {}, 1 / 20); // server tick rate
        ticks++;
        progress = Math.max(progress, ...w.match!.objectives.map((o) => Math.abs(o.progress)));
        if (ticks > (TEAM_DURATION + 1) * 20) throw new Error("match did not end");
      }
      expect(w.match!.ended).toBe(true);
      for (const x of w.mechs)
        for (const v of [x.pos.x, x.pos.z, x.heat]) expect(Number.isFinite(v)).toBe(true);
    }
    // CPUs go for the points (matches often end by elimination before a point flips).
    expect(progress).toBeGreaterThan(0.2);
  }, 300_000);
});
