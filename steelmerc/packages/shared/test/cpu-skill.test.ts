// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  CPU_TUNING,
  baseConfig,
  coverSpot,
  createBrain,
  createFfaWorld,
  createMatchState,
  createMech,
  createWorld,
  heatCapacity,
  getMechDef,
  TIDE_FLATS,
  torsoYaw,
  wrapAngle,
  type CpuDifficulty,
  type MechState,
  type WorldState,
} from "../src";
import { find, run } from "./helpers";

const cpu = (
  id: string,
  x: number,
  z: number,
  yaw = 0,
  chassis = "corsair",
  team: 0 | 1 | null = null,
) =>
  createMech({
    id,
    defId: chassis,
    name: id,
    kind: "cpu",
    x,
    z,
    yaw,
    config: baseConfig(chassis),
    team,
  });
const dummy = (id: string, x: number, z: number, yaw = 0, team: 0 | 1 | null = null) =>
  createMech({ id, defId: "corsair", name: id, kind: "dummy", x, z, yaw, team });
function sturdy(m: MechState): MechState {
  for (const z of Object.values(m.zones)) {
    z.armor *= 30;
    z.maxArmor *= 30;
  }
  return m;
}
function world(
  mechs: MechState[],
  skill: Record<string, CpuDifficulty>,
  mapId = "tide_flats",
  seed = 1,
): WorldState {
  const w = createWorld({
    mapId,
    seed,
    mechs,
    match: createMatchState(
      "ffa",
      mechs.map((m) => m.id),
    ),
  });
  for (const m of mechs)
    if (m.kind === "cpu")
      w.cpu[m.id] = { ...createBrain(m, () => 0.5, skill[m.id] ?? "recruit"), thinkIn: 0 };
  return w;
}

describe("skill levels", () => {
  it("decide at 1.0 s, 0.5 s and 0.25 s", () => {
    expect([
      CPU_TUNING.recruit.reactionTime,
      CPU_TUNING.veteran.reactionTime,
      CPU_TUNING.ace.reactionTime,
    ]).toEqual([1, 0.5, 0.25]);
  });

  it("pick their worlds' difficulty for every CPU", () => {
    const w = createFfaWorld({
      mapId: "tide_flats",
      seed: 2,
      player: null,
      cpuCount: 4,
      difficulty: "ace",
    });
    expect(Object.values(w.cpu).every((b) => b.difficulty === "ace")).toBe(true);
  });
});

describe("Veteran", () => {
  it("focuses a damaged target over a slightly nearer healthy one", () => {
    const hurt = dummy("hurt", 450, 230, Math.PI);
    for (const z of Object.values(hurt.zones)) z.armor = 0;
    let w = world([cpu("v", 450, 450), dummy("fresh", 420, 260, Math.PI), hurt], { v: "veteran" });
    w = run(w, 0.2, () => ({}));
    expect(w.cpu.v!.targetId).toBe("hurt");
    let r = world(
      [cpu("r", 450, 450), dummy("fresh", 420, 260, Math.PI), structuredClone(hurt)],
      {},
    );
    r = run(r, 0.2, () => ({}));
    expect(r.cpu.r!.targetId).toBe("fresh"); // a Recruit just takes the nearest
  });

  it("chain-fires and manages heat: no shutdowns where a Recruit overheats", () => {
    const shutdowns = (skill: CpuDifficulty) => {
      const w = world([cpu("c", 450, 450), sturdy(dummy("d", 450, 300, Math.PI))], { c: skill });
      let n = 0;
      let chain = false;
      run(
        w,
        40,
        () => ({}),
        (w) => {
          n += w.events.filter((e) => e.type === "shutdown").length;
          chain ||= find(w, "c").groups[0]!.chain;
        },
      );
      return { n, chain };
    };
    expect(shutdowns("recruit").n).toBeGreaterThan(0);
    const v = shutdowns("veteran");
    expect(v.n).toBe(0);
    expect(v.chain).toBe(true);
  });

  it("finds cover behind a rock, away from the threat", () => {
    // Rock at (220, 60) r 12: threat to the north → cover on its south side.
    const me = cpu("v", 230, 160);
    const spot = coverSpot(me, { x: 220, y: 6, z: -200 }, TIDE_FLATS);
    expect(spot).not.toBeNull();
    expect(spot!.z).toBeGreaterThan(60);
  });

  it("backs off to cover when hot, then comes back", () => {
    const v = cpu("v", 230, 160, 0);
    const w = world([v, sturdy(dummy("d", 220, -150, Math.PI))], { v: "veteran" });
    let retreated = false;
    let reengaged = false;
    run(
      w,
      45,
      () => ({}),
      (w) => {
        const b = w.cpu.v!;
        if (b.mode === "retreat" && b.cover) retreated = true;
        if (retreated && b.mode === "engage") reengaged = true;
      },
    );
    expect(retreated).toBe(true);
    expect(reengaged).toBe(true);
  });
});

describe("Ace", () => {
  it("retreats to cool down before overheating", () => {
    const a = cpu("a", 450, 450);
    const w = world([a, sturdy(dummy("d", 450, 280, Math.PI))], { a: "ace" });
    let maxHeat = 0;
    let shut = 0;
    let cooled = false;
    const cap = heatCapacity(getMechDef("corsair").heatSinks);
    run(
      w,
      40,
      () => ({}),
      (w) => {
        maxHeat = Math.max(maxHeat, find(w, "a").heat / cap);
        shut += w.events.filter((e) => e.type === "shutdown").length;
        cooled ||= w.cpu.a!.cooling;
      },
    );
    expect(cooled).toBe(true);
    expect(shut).toBe(0);
    expect(maxHeat).toBeLessThan(1);
  });

  it("twists its torso to spread damage while its weapons cool", () => {
    const w = world([cpu("a", 450, 450), sturdy(dummy("d", 450, 300, Math.PI))], { a: "ace" });
    let maxOff = 0;
    run(
      w,
      15,
      () => ({}),
      (w) => {
        const a = find(w, "a");
        if (w.cpu.a!.mode === "engage") {
          const toTarget = Math.atan2(-(450 - a.pos.x), -(300 - a.pos.z));
          maxOff = Math.max(maxOff, Math.abs(wrapAngle(torsoYaw(a) - toTarget)));
        }
      },
    );
    expect(maxOff).toBeGreaterThan(0.6);
  });

  it("coordinates: teammates focus the same enemy", () => {
    const mates = [cpu("a1", -60, 300, 0, "corsair", 0), cpu("a2", 60, 300, 0, "corsair", 0)];
    const enemies = [
      sturdy(dummy("e1", -80, 120, Math.PI, 1)),
      sturdy(dummy("e2", 80, 120, Math.PI, 1)),
    ];
    let w = createWorld({
      mapId: "tide_flats",
      seed: 1,
      mechs: [...mates, ...enemies],
      match: createMatchState("team", ["a1", "a2", "e1", "e2"], 720, 3),
    });
    for (const m of mates) w.cpu[m.id] = { ...createBrain(m, () => 0.5, "ace"), thinkIn: 0 };
    w.cpu.a2!.thinkIn = 0.1; // a1 decides first
    let same = 0;
    w = run(
      w,
      3,
      () => ({}),
      (w) => {
        if (w.cpu.a1!.targetId && w.cpu.a1!.targetId === w.cpu.a2!.targetId) same++;
      },
    );
    expect(same).toBeGreaterThan(20);
  });

  it("uses jump jets to get past what blocks it", () => {
    // Gull Ace facing a 13 m container stack with its goal on the far side.
    const wall = { x: 0, z: 0, w: 60, d: 12, yaw: 0, h: 13, style: "container" };
    const g = cpu("g", 0, 60, 0, "gull");
    let w = world([g], { g: "ace" });
    w = { ...w, mapId: "tide_flats" };
    const map = TIDE_FLATS;
    (map.blocks as unknown as (typeof wall)[]).push(wall);
    w.cpu.g!.goal = { x: 0, z: -150 };
    w.cpu.g!.mode = "patrol";
    w.cpu.g!.modeTime = 1;
    let jetted = false;
    try {
      w = run(
        w,
        12,
        () => ({}),
        (w) => (jetted ||= find(w, "g").jetting),
      );
    } finally {
      (map.blocks as unknown as (typeof wall)[]).pop();
    }
    expect(jetted).toBe(true);
  });
});
