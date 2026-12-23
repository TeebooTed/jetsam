// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  SURVIVAL_FIRST_COUNTDOWN,
  SURVIVAL_INTERMISSION,
  baseConfig,
  createSurvivalWorld,
  step,
  survivalWaveDifficulty,
  survivalWaveTons,
  getMechDef,
} from "../src";

const DT = 1 / 20;
const players = (n: number) =>
  Array.from({ length: n }, (_, i) => ({
    id: `p${i}`,
    name: `P${i}`,
    config: baseConfig("kraken"),
  }));

describe("survival", () => {
  it("starts with only players, then wave 1 arrives after the countdown", () => {
    let w = createSurvivalWorld({ mapId: "tide_flats", seed: 1, players: players(1) });
    expect(w.mechs).toHaveLength(1);
    expect(w.match!.survival).toMatchObject({ wave: 0, phase: "intermission" });
    let waves = 0;
    for (let t = 0; t < (SURVIVAL_FIRST_COUNTDOWN + 0.2) / DT; t++) {
      w = step(w, {}, DT);
      waves += w.events.filter((e) => e.type === "wave").length;
    }
    expect(waves).toBe(1);
    expect(w.match!.survival).toMatchObject({ wave: 1, phase: "fighting" });
    expect(w.mechs.filter((m) => m.team === 1)).toHaveLength(2);
    expect(Object.values(w.cpu).every((b) => b.difficulty === "recruit")).toBe(true);
  });

  it("waves get bigger, heavier and smarter", () => {
    expect(survivalWaveDifficulty(1)).toBe("recruit");
    expect(survivalWaveDifficulty(5)).toBe("veteran");
    expect(survivalWaveDifficulty(8)).toBe("ace");
    expect(survivalWaveTons(1)).toBe(25);
    expect(survivalWaveTons(20)).toBe(95);
  });

  it("clearing a wave starts an intermission; the next wave is one bigger and everyone is repaired", () => {
    let w = createSurvivalWorld({ mapId: "tide_flats", seed: 2, players: players(2) });
    while (w.match!.survival!.wave < 1) w = step(w, {}, DT);
    // Wound a player, then wipe the wave out by hand.
    w.mechs[0]!.zones.left_arm.armor = 0;
    for (const m of w.mechs) if (m.team === 1) m.destroyed = true;
    w = step(w, {}, DT);
    expect(w.match!.survival).toMatchObject({ phase: "intermission", cleared: 1 });
    for (let t = 0; t < (SURVIVAL_INTERMISSION + 0.2) / DT; t++) w = step(w, {}, DT);
    expect(w.match!.survival).toMatchObject({ wave: 2, phase: "fighting" });
    expect(w.mechs.filter((m) => m.team === 1)).toHaveLength(3);
    const p0 = w.mechs.find((m) => m.id === "p0")!;
    expect(p0.zones.left_arm.armor).toBe(p0.zones.left_arm.maxArmor);
  });

  it("game over when every player is down during a wave", () => {
    let w = createSurvivalWorld({ mapId: "tide_flats", seed: 3, players: players(1) });
    while (w.match!.survival!.wave < 1) w = step(w, {}, DT);
    w.mechs[0]!.destroyed = true;
    w = step(w, {}, DT);
    expect(w.match!.ended).toBe(true);
  });

  it("never seats more than 12 mechs", () => {
    let w = createSurvivalWorld({ mapId: "tide_flats", seed: 4, players: players(4) });
    w.match!.survival!.wave = 30;
    w.match!.survival!.nextIn = 0;
    w = step(w, {}, DT);
    expect(w.mechs.length).toBeLessThanOrEqual(12);
    expect(w.mechs.filter((m) => m.team === 1).every((m) => getMechDef(m.defId).tons >= 70)).toBe(
      true,
    );
  });

  it("a solo Kraken pilot against real waves plays through several waves without errors", () => {
    let w = createSurvivalWorld({ mapId: "wreck_yard", seed: 5, players: players(1) });
    // The player stands still and fires at the nearest suit; CPUs come to it.
    let t = 0;
    while (!w.match!.ended && t < 600 / DT) {
      const me = w.mechs[0]!;
      const dist = (m: (typeof w.mechs)[0]) => Math.hypot(m.pos.x - me.pos.x, m.pos.z - me.pos.z);
      const foe = w.mechs
        .filter((m) => m.team === 1 && !m.destroyed)
        .sort((a, b) => dist(a) - dist(b))[0];
      const yaw = foe ? Math.atan2(-(foe.pos.x - me.pos.x), -(foe.pos.z - me.pos.z)) : me.legYaw;
      // Aim at the target's chest from the cockpit, whatever suits both are in.
      const drop = foe
        ? foe.pos.y +
          getMechDef(foe.defId).zones.center_torso.center[1] -
          (me.pos.y + getMechDef(me.defId).eye[1])
        : 0;
      const range = foe ? Math.hypot(foe.pos.x - me.pos.x, foe.pos.z - me.pos.z) : 1;
      w = step(
        w,
        {
          p0: {
            throttleAxis: 0,
            zeroThrottle: false,
            legTurn: 0,
            aimYaw: yaw,
            aimPitch: Math.atan2(drop, range),
            fire: [true, true, true],
            toggleChain: [false, false, false],
            jump: false,
            override: false,
          },
        },
        DT,
      );
      t++;
    }
    expect(w.match!.survival!.wave).toBeGreaterThan(1);
  });
});
