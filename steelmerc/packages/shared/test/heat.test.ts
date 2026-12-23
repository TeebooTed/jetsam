// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  CORSAIR,
  HEAT_MAX_FRACTION,
  SHUTDOWN_DURATION,
  WEAPONS,
  effectiveTopSpeed,
  heatCapacity,
  heatDissipation,
  swayAmplitude,
  updateHeat,
  type SimEvent,
} from "../src";
import { DT, OPEN, find, input, mech, run, world } from "./helpers";

const CAP = heatCapacity(CORSAIR.heatSinks);

describe("heat constants", () => {
  it("capacity = 50 + 2 × sinks and dissipation = 0.25 × sinks", () => {
    expect(heatCapacity(12)).toBe(74);
    expect(heatDissipation(12)).toBe(3);
  });
});

describe("dissipation", () => {
  it("cools by 0.25 × sinks per second on sand", () => {
    const m = mech();
    m.heat = 30;
    for (let i = 0; i < 60; i++) updateHeat(m, CORSAIR, input(m), DT, []);
    expect(m.heat).toBeCloseTo(30 - 3, 5);
  });

  it("cools 1.5× faster standing in water", () => {
    const m = mech();
    m.heat = 30;
    m.inWater = true;
    for (let i = 0; i < 60; i++) updateHeat(m, CORSAIR, input(m), DT, []);
    expect(m.heat).toBeCloseTo(30 - 4.5, 5);
  });

  it("detects water on Tide Flats from position", () => {
    // Water patch at (−60, −40) radius 45.
    let w = world([mech("p", -60, -40)]);
    w = run(w, 0.1, () => ({}));
    expect(find(w, "p").inWater).toBe(true);
    let dry = world([mech("p", OPEN.x, OPEN.z)]);
    dry = run(dry, 0.1, () => ({}));
    expect(find(dry, "p").inWater).toBe(false);
  });

  it("never goes below zero", () => {
    const m = mech();
    m.heat = 0.01;
    updateHeat(m, CORSAIR, input(m), 1, []);
    expect(m.heat).toBe(0);
  });
});

describe("firing raises heat", () => {
  it("adds heat per shot", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    let w = world([p]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { fire: [true, false, false] }) }));
    // Two pulse lasers fired this tick, then one tick of dissipation.
    expect(find(w, "p").heat).toBeCloseTo(2 * WEAPONS.pulse_laser.heatPerShot - 3 * DT, 5);
  });
});

describe("above 70%", () => {
  it("cuts top speed by 25%", () => {
    const m = mech();
    expect(effectiveTopSpeed(m, CORSAIR)).toBeCloseTo(25, 5);
    m.heat = CAP * 0.71;
    expect(effectiveTopSpeed(m, CORSAIR)).toBeCloseTo(25 * 0.75, 5);
  });

  it("adds aim sway that grows with heat", () => {
    const m = mech();
    m.heat = CAP * 0.7;
    expect(swayAmplitude(m, CORSAIR)).toBe(0);
    m.heat = CAP * 0.85;
    const mid = swayAmplitude(m, CORSAIR);
    m.heat = CAP;
    const full = swayAmplitude(m, CORSAIR);
    expect(mid).toBeGreaterThan(0);
    expect(full).toBeGreaterThan(mid);
  });
});

describe("shutdown and override", () => {
  it("shuts down for 5 s at 100% without override", () => {
    const m = mech();
    m.heat = CAP + 0.5;
    const events: SimEvent[] = [];
    updateHeat(m, CORSAIR, input(m), DT, events);
    expect(m.shutdown).toBe(SHUTDOWN_DURATION);
    expect(events.some((e) => e.type === "shutdown")).toBe(true);
    // Heat keeps dissipating while shut down.
    const before = m.heat;
    let t = 0;
    while (m.shutdown > 0) {
      updateHeat(m, CORSAIR, input(m), DT, []);
      t += DT;
    }
    expect(t).toBeCloseTo(SHUTDOWN_DURATION, 1);
    expect(m.heat).toBeLessThan(before - 14);
  });

  it("a shut-down mech can't move or fire", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    p.heat = CAP;
    let w = world([p]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p")) }));
    expect(find(w, "p").shutdown).toBeGreaterThan(0);
    w = run(w, 2, (w) => ({
      p: input(find(w, "p"), { throttleAxis: 1, fire: [true, true, true], legTurn: 1 }),
    }));
    const m = find(w, "p");
    expect(m.speed).toBe(0);
    expect(m.pos.z).toBeCloseTo(OPEN.z, 5);
    expect(m.legYaw).toBe(0);
    expect(m.weapons.every((x) => x.cooldown === 0)).toBe(true);
  });

  it("override prevents shutdown and burns center-torso structure at 2/s above 100%", () => {
    const m = mech();
    m.heat = CAP * 1.2;
    const ct = m.zones.center_torso;
    const armor = ct.armor;
    const structure = ct.structure;
    for (let i = 0; i < 60; i++) updateHeat(m, CORSAIR, input(m, { override: true }), DT, []);
    expect(m.shutdown).toBe(0);
    expect(m.overriding).toBe(true);
    expect(ct.armor).toBe(armor);
    expect(ct.structure).toBeCloseTo(structure - 2, 5);
  });

  it("releasing override while above 100% shuts down", () => {
    const m = mech();
    m.heat = CAP * 1.1;
    updateHeat(m, CORSAIR, input(m, { override: true }), DT, []);
    expect(m.shutdown).toBe(0);
    updateHeat(m, CORSAIR, input(m, { override: false }), DT, []);
    expect(m.shutdown).toBe(SHUTDOWN_DURATION);
  });

  it("caps heat at 130%", () => {
    const m = mech();
    m.heat = CAP * 2;
    updateHeat(m, CORSAIR, input(m, { override: true }), DT, []);
    expect(m.heat).toBeLessThanOrEqual(CAP * HEAT_MAX_FRACTION);
  });

  it("override can burn out the center torso and destroy the mech", () => {
    const m = mech();
    m.heat = CAP * 1.3;
    const events: SimEvent[] = [];
    for (let i = 0; i < 60 * 60 && !m.destroyed; i++) {
      m.heat = CAP * 1.3; // keep it hot
      updateHeat(m, CORSAIR, input(m, { override: true }), DT, events);
    }
    expect(m.destroyed).toBe(true);
    expect(events.some((e) => e.type === "mech_destroyed")).toBe(true);
  });
});
