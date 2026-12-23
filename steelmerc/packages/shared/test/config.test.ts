// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  BREAKWATER,
  GULL,
  KRAKEN,
  MECHS,
  PLATING_ARMOR_PER_TON,
  ZONE_ARMOR_SHARE,
  ZONE_IDS,
  baseConfig,
  configWeight,
  createMech,
  effectiveTopSpeed,
  validateConfig,
} from "../src";
import { OPEN, find, input, run, world } from "./helpers";

describe("all four mechs", () => {
  it("match the design table", () => {
    const rows: [string, number, number, number, number, boolean, number][] = [
      ["gull", 25, 120, 80, 10, true, 3],
      ["corsair", 45, 90, 160, 12, true, 4],
      ["breakwater", 70, 65, 260, 14, false, 6],
      ["kraken", 95, 50, 360, 16, false, 7],
    ];
    for (const [id, tons, kmh, armor, sinks, jets, hardpoints] of rows) {
      const d = MECHS[id]!;
      expect(d.tons).toBe(tons);
      expect(d.topSpeed * 3.6).toBeCloseTo(kmh, 6);
      expect(d.armorTotal).toBe(armor);
      expect(d.heatSinks).toBe(sinks);
      expect(d.jumpJets).toBe(jets);
      expect(d.mounts).toHaveLength(hardpoints);
    }
  });

  it("carry the base loadouts from the design", () => {
    expect(GULL.mounts.map((m) => `${m.weapon}@${m.zone}`)).toEqual([
      "pulse_laser@left_arm",
      "pulse_laser@right_arm",
      "missile_rack@right_torso",
    ]);
    expect(BREAKWATER.mounts.map((m) => m.weapon).sort()).toEqual(
      [
        "autocannon",
        "autocannon",
        "beam_cannon",
        "missile_rack",
        "missile_rack",
        "scattergun",
      ].sort(),
    );
    expect(KRAKEN.mounts.map((m) => m.weapon).sort()).toEqual(
      [
        "autocannon",
        "autocannon",
        "beam_cannon",
        "beam_cannon",
        "missile_rack",
        "missile_rack",
        "scattergun",
      ].sort(),
    );
  });

  it("turn and accelerate by weight class", () => {
    expect(GULL.legTurnRate).toBeGreaterThan(MECHS.corsair!.legTurnRate);
    expect(KRAKEN.accelTime).toBe(6);
    expect(BREAKWATER.torsoTwistRate).toBeCloseTo(BREAKWATER.legTurnRate * 2, 9);
  });
});

describe("suit configs", () => {
  it("base config weighs the base weight", () => {
    for (const id of Object.keys(MECHS)) expect(configWeight(baseConfig(id))).toBe(MECHS[id]!.tons);
  });

  it("weapon swaps change weight by the difference; plating adds its tons", () => {
    const c = baseConfig("gull");
    c.loadout[1] = "autocannon"; // laser 1 t → autocannon 4 t
    c.armorPlating = 2;
    expect(configWeight(c)).toBe(25 + 3 + 2);
    c.loadout[2] = null; // drop the 3 t missile rack
    expect(configWeight(c)).toBe(27);
  });

  it("rejects over-tonnage, wrong hardpoint counts and bad plating", () => {
    const c = baseConfig("gull");
    c.loadout = ["beam_cannon", "beam_cannon", "missile_rack"]; // +8 t → 33 > 32
    expect(validateConfig(c).map((e) => e.code)).toContain("over_tonnage");
    expect(validateConfig({ ...baseConfig("gull"), loadout: [null] }).map((e) => e.code)).toContain(
      "hardpoint_count",
    );
    expect(
      validateConfig({ ...baseConfig("gull"), armorPlating: -1 }).map((e) => e.code),
    ).toContain("negative_plating");
    expect(
      validateConfig({ ...baseConfig("gull"), armorPlating: 0.5 }).map((e) => e.code),
    ).toContain("fractional_plating");
    expect(validateConfig({ ...baseConfig("gull"), armorPlating: 7 })).toEqual([]); // exactly 32 t
    expect(validateConfig({ chassis: "nope", loadout: [], armorPlating: 0 })[0]!.code).toBe(
      "unknown_chassis",
    );
  });

  it("plating adds 16 armor per ton by zone share; structure stays at base", () => {
    const base = createMech({
      id: "a",
      defId: "corsair",
      name: "a",
      kind: "player",
      x: 0,
      z: 0,
      yaw: 0,
    });
    const plated = createMech({
      id: "b",
      defId: "corsair",
      name: "b",
      kind: "player",
      x: 0,
      z: 0,
      yaw: 0,
      config: { ...baseConfig("corsair"), armorPlating: 3 },
    });
    for (const z of ZONE_IDS) {
      expect(plated.zones[z].armor - base.zones[z].armor).toBeCloseTo(
        3 * PLATING_ARMOR_PER_TON * ZONE_ARMOR_SHARE[z],
        9,
      );
      expect(plated.zones[z].structure).toBe(base.zones[z].structure);
    }
  });

  it("builds weapons from the loadout; empty hardpoints have no weapon", () => {
    const c = baseConfig("corsair");
    c.loadout = [null, "beam_cannon", "autocannon", "missile_rack"];
    const m = createMech({
      id: "a",
      defId: "corsair",
      name: "a",
      kind: "player",
      x: 0,
      z: 0,
      yaw: 0,
      config: c,
    });
    expect(m.weapons.map((w) => [w.weapon, w.mount, w.zone, w.group])).toEqual([
      ["beam_cannon", 1, "right_arm", 0],
      ["autocannon", 2, "right_torso", 1],
      ["missile_rack", 3, "left_torso", 2],
    ]);
  });

  it("extra weight scales top speed and acceleration by base ÷ current", () => {
    const c = { ...baseConfig("gull"), armorPlating: 7 }; // 32 t
    const heavy = createMech({
      id: "p",
      defId: "gull",
      name: "p",
      kind: "player",
      x: OPEN.x,
      z: OPEN.z,
      yaw: 0,
      config: c,
    });
    expect(effectiveTopSpeed(heavy, GULL) * 3.6).toBeCloseTo((120 * 25) / 32, 6);
    heavy.throttle = 1;
    let w = world([heavy]);
    w = run(w, 1, (w) => ({ p: input(find(w, "p")) }));
    // Acceleration: (top × 25/32) / 3 s per second.
    expect(find(w, "p").speed).toBeCloseTo((GULL.topSpeed * 25) / 32 / 3, 5);
  });

  it("rejects a config for another chassis", () => {
    expect(() =>
      createMech({
        id: "a",
        defId: "gull",
        name: "a",
        kind: "player",
        x: 0,
        z: 0,
        yaw: 0,
        config: baseConfig("kraken"),
      }),
    ).toThrow();
  });
});
