// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  CORSAIR,
  CPU_TUNING,
  FFA_DURATION,
  baseConfig,
  createBrain,
  createFfaWorld,
  createMatchState,
  createMech,
  createWorld,
  healthFraction,
  step,
  type MechState,
  type WorldState,
} from "../src";
import { DT, find, run } from "./helpers";

function cpu(id: string, x: number, z: number, yaw = 0, chassis = "corsair"): MechState {
  return createMech({
    id,
    defId: chassis,
    name: id,
    kind: "cpu",
    x,
    z,
    yaw,
    config: baseConfig(chassis),
  });
}
function dummy(id: string, x: number, z: number, yaw = 0): MechState {
  return createMech({ id, defId: "corsair", name: id, kind: "dummy", x, z, yaw });
}
function withBrains(mechs: MechState[], seed = 1): WorldState {
  const w = createWorld({
    mapId: "tide_flats",
    seed,
    mechs,
    match: createMatchState(
      "ffa",
      mechs.map((m) => m.id),
    ),
  });
  for (const m of mechs)
    if (m.kind === "cpu") w.cpu[m.id] = { ...createBrain(m, () => 0.5), thinkIn: 0 };
  return w;
}
const totalHealth = (m: MechState) => healthFraction(m);
/** A target that survives a long fight, so CPU behavior can play out. */
function sturdy(m: MechState): MechState {
  for (const z of Object.values(m.zones)) {
    z.armor *= 20;
    z.maxArmor *= 20;
  }
  return m;
}

describe("Recruit CPU", () => {
  it("patrols when it sees nobody: walks, stays on the map", () => {
    let w = withBrains([cpu("c", 0, 450)]);
    const start = { ...find(w, "c").pos };
    w = run(w, 30, () => ({}));
    const c = find(w, "c");
    expect(w.cpu.c!.mode).toBe("patrol");
    expect(Math.hypot(c.pos.x - start.x, c.pos.z - start.z)).toBeGreaterThan(50);
    expect(Math.abs(c.pos.x)).toBeLessThan(500);
    expect(Math.abs(c.pos.z)).toBeLessThan(500);
  });

  it("engages a visible enemy, walks at it and damages it", () => {
    let w = withBrains([cpu("c", 450, 450), dummy("d", 450, 200, Math.PI)]);
    w = run(w, 2, () => ({}));
    expect(w.cpu.c!.mode).toBe("engage");
    expect(w.cpu.c!.targetId).toBe("d");
    const before = find(w, "c").pos.z;
    w = run(w, 20, () => ({}));
    expect(find(w, "c").pos.z).toBeLessThan(before - 50); // closed in
    expect(totalHealth(find(w, "d"))).toBeLessThan(0.9);
  });

  it("can't see through rocks", () => {
    // Rock at (220, 60), radius 12, height 15, sits between them.
    let w = withBrains([cpu("c", 220, 0, Math.PI), dummy("d", 220, 120)]);
    w = run(w, 3, () => ({}));
    expect(w.cpu.c!.targetId).toBeNull();
  });

  it("reacts slowly: its picture of the target updates once per reaction time", () => {
    let w = withBrains([cpu("c", 450, 450), dummy("d", 450, 200, Math.PI)]);
    w = run(w, DT * 2, () => ({}));
    const seen = { ...w.cpu.c!.seenAt! };
    find(w, "d").pos.x -= 30; // target moves
    w = run(w, CPU_TUNING.recruit.reactionTime * 0.8, () => ({}));
    expect(w.cpu.c!.seenAt!.x).toBeCloseTo(seen.x, 6);
    w = run(w, CPU_TUNING.recruit.reactionTime * 0.4, () => ({}));
    expect(w.cpu.c!.seenAt!.x).toBeCloseTo(seen.x - 30, 6);
  });

  it("retreats when badly damaged, moving away from its target", () => {
    const c = cpu("c", 450, 300);
    for (const z of Object.values(c.zones)) {
      z.armor = 0;
      z.structure *= 0.6; // about 20% health left
    }
    let w = withBrains([c, sturdy(dummy("d", 450, 100, Math.PI))]);
    w = run(w, 2.5, () => ({}));
    expect(w.cpu.c!.mode).toBe("retreat");
    const d0 = Math.abs(find(w, "c").pos.z - 100);
    w = run(w, 5, () => ({}));
    expect(Math.abs(find(w, "c").pos.z - 100)).toBeGreaterThan(d0 + 20);
  });

  it("regroups after retreating, then goes back to patrol or engage", () => {
    const c = cpu("c", 450, 300);
    for (const z of Object.values(c.zones)) {
      z.armor = 0;
      z.structure *= 0.6;
    }
    const w = withBrains([c, sturdy(dummy("d", 450, 100, Math.PI))]);
    const modes = new Set<string>();
    run(
      w,
      30,
      () => ({}),
      (w) => modes.add(w.cpu.c!.mode),
    );
    expect([...modes]).toEqual(expect.arrayContaining(["engage", "retreat", "regroup"]));
  });

  it("sometimes flanks while engaged", () => {
    let flanked = false;
    for (let seed = 1; seed <= 6 && !flanked; seed++) {
      let w = withBrains([cpu("c", 450, 450), dummy("d", 450, 100, Math.PI)], seed);
      for (const m of w.mechs)
        if (m.id === "d") for (const z of Object.values(m.zones)) z.armor *= 20; // keep it alive
      w = run(
        w,
        60,
        () => ({}),
        (w) => (flanked ||= w.cpu.c!.mode === "flank"),
      );
    }
    expect(flanked).toBe(true);
  });

  it("often overheats: it keeps firing into a shutdown", () => {
    const d = dummy("d", 450, 300, Math.PI);
    for (const z of Object.values(d.zones)) z.armor *= 20;
    const w = withBrains([cpu("c", 450, 450), d]);
    let shutdowns = 0;
    run(
      w,
      40,
      () => ({}),
      (w) => (shutdowns += w.events.filter((e) => e.type === "shutdown").length),
    );
    expect(shutdowns).toBeGreaterThan(0);
  });

  it("drives through the same InputFrame rules (no special powers): torso twist is rate-limited", () => {
    let w = withBrains([cpu("c", 450, 450), dummy("d", 200, 450)]); // target 90° to the left
    w = run(w, DT * 3, () => ({}));
    expect(Math.abs(find(w, "c").torsoTwist)).toBeLessThanOrEqual(
      CORSAIR.torsoTwistRate * DT * 3 + 1e-9,
    );
  });
});

describe("free-for-all against Recruits (M2 acceptance)", () => {
  it("is deterministic for a seed", () => {
    const play = () => {
      let w = createFfaWorld({ mapId: "tide_flats", seed: 77, player: null, cpuCount: 12 });
      w = run(w, 20, () => ({}));
      return JSON.stringify({ m: w.mechs, s: w.match!.scores });
    };
    expect(play()).toBe(play());
  });

  it("a full 10-minute match with the player and 11 Recruit CPUs runs to the end", () => {
    let w = createFfaWorld({
      mapId: "tide_flats",
      seed: 2026,
      player: { id: "you", name: "You", config: baseConfig("gull") },
      cpuCount: 11,
    });
    const moved = new Map<string, number>();
    let kills = 0;
    let respawns = 0;
    let ticks = 0;
    while (!w.match!.ended) {
      const prev = w;
      w = step(w, {}, DT);
      ticks++;
      for (const m of w.mechs) {
        const p = prev.mechs.find((x) => x.id === m.id)!;
        if (!m.destroyed && !p.destroyed)
          moved.set(
            m.id,
            (moved.get(m.id) ?? 0) + Math.hypot(m.pos.x - p.pos.x, m.pos.z - p.pos.z),
          );
        for (const v of [m.pos.x, m.pos.y, m.pos.z, m.heat, m.speed])
          expect(Number.isFinite(v)).toBe(true);
      }
      kills += w.events.filter((e) => e.type === "mech_destroyed").length;
      respawns += w.events.filter((e) => e.type === "respawn").length;
      if (ticks > (FFA_DURATION + 1) / DT) throw new Error("match did not end");
    }
    expect(w.match!.timeLeft).toBe(0);
    expect(kills).toBeGreaterThan(5);
    expect(respawns).toBeGreaterThan(0);
    for (const m of w.mechs)
      if (m.kind === "cpu") expect(moved.get(m.id) ?? 0).toBeGreaterThan(100);
    const scored = Object.values(w.match!.scores).reduce((a, s) => a + s.kills, 0);
    expect(scored).toBeGreaterThan(0);
  }, 300_000);
});
