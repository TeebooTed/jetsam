// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  CORSAIR,
  ZONE_ARMOR_SHARE,
  ZONE_IDS,
  applyDamage,
  effectiveTopSpeed,
  isWeaponReady,
  type SimEvent,
} from "../src";
import { DT, OPEN, find, input, mech, run, world } from "./helpers";

describe("zone setup", () => {
  it("splits armor by share and gives 50% structure", () => {
    const m = mech();
    let total = 0;
    for (const z of ZONE_IDS) {
      expect(m.zones[z].armor).toBeCloseTo(160 * ZONE_ARMOR_SHARE[z], 6);
      expect(m.zones[z].structure).toBeCloseTo(m.zones[z].armor * 0.5, 6);
      total += m.zones[z].armor;
    }
    expect(total).toBeCloseTo(160, 6);
  });
});

describe("damage rules", () => {
  it("hits armor first, then structure", () => {
    const m = mech();
    const arm = m.zones.left_arm; // 16 armor, 8 structure
    applyDamage(m, "left_arm", 10, []);
    expect(arm.armor).toBeCloseTo(6);
    expect(arm.structure).toBeCloseTo(8);
    applyDamage(m, "left_arm", 10, []);
    expect(arm.armor).toBe(0);
    expect(arm.structure).toBeCloseTo(4);
  });

  it("destroys a zone at 0 structure and its weapons stop working", () => {
    const m = mech();
    const events: SimEvent[] = [];
    applyDamage(m, "left_arm", 24, events);
    expect(m.zones.left_arm.structure).toBe(0);
    expect(events).toContainEqual({ type: "zone_destroyed", mechId: "p", zone: "left_arm" });
    const laser = m.weapons.find((w) => w.zone === "left_arm")!;
    expect(isWeaponReady(m, laser)).toBe(false);
    const other = m.weapons.find((w) => w.zone === "right_arm")!;
    expect(isWeaponReady(m, other)).toBe(true);
    expect(m.destroyed).toBe(false);
  });

  it("a destroyed arm's weapon doesn't fire", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    applyDamage(p, "left_arm", 100, []);
    let w = world([p]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { fire: [true, false, false] }) }));
    const shots = w.events.filter((e) => e.type === "shot");
    expect(shots).toHaveLength(1);
    expect(find(w, "p").heat).toBeCloseTo(6 - 3 * DT, 5);
  });

  it("losing a side torso also destroys that arm", () => {
    const m = mech();
    const events: SimEvent[] = [];
    applyDamage(m, "right_torso", 1000, events);
    expect(m.zones.right_torso.structure).toBe(0);
    expect(m.zones.right_arm.structure).toBe(0);
    expect(m.zones.left_arm.structure).toBeGreaterThan(0);
    expect(
      events
        .filter((e) => e.type === "zone_destroyed")
        .map((e) => e.type === "zone_destroyed" && e.zone),
    ).toEqual(["right_torso", "right_arm"]);
  });

  it("losing one leg halves top speed", () => {
    const m = mech();
    applyDamage(m, "left_leg", 1000, []);
    expect(effectiveTopSpeed(m, CORSAIR)).toBeCloseTo(CORSAIR.topSpeed * 0.5, 6);
  });

  it("losing both legs: the mech can only turn its torso", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    applyDamage(p, "left_leg", 1000, []);
    applyDamage(p, "right_leg", 1000, []);
    let w = world([p]);
    w = run(w, 2, (w) => ({
      p: input(find(w, "p"), { throttleAxis: 1, legTurn: 1, jump: true, aimYaw: 0.5 }),
    }));
    const m = find(w, "p");
    expect(m.pos.x).toBeCloseTo(OPEN.x, 6);
    expect(m.pos.z).toBeCloseTo(OPEN.z, 6);
    expect(m.pos.y).toBe(0);
    expect(m.legYaw).toBe(0);
    expect(m.torsoTwist).toBeCloseTo(0.5, 5);
  });

  it("losing the head destroys the mech", () => {
    const m = mech();
    const events: SimEvent[] = [];
    applyDamage(m, "head", 1000, events);
    expect(m.destroyed).toBe(true);
    expect(events.some((e) => e.type === "mech_destroyed")).toBe(true);
  });

  it("losing the center torso destroys the mech", () => {
    const m = mech();
    applyDamage(m, "center_torso", 52.7, []);
    expect(m.destroyed).toBe(false);
    applyDamage(m, "center_torso", 0.1, []);
    expect(m.destroyed).toBe(true);
  });

  it("ignores damage to a destroyed zone or a destroyed mech", () => {
    const m = mech();
    applyDamage(m, "left_arm", 1000, []);
    const events: SimEvent[] = [];
    applyDamage(m, "left_arm", 10, events);
    expect(events).toHaveLength(0);
    applyDamage(m, "head", 1000, []);
    const ct = m.zones.center_torso.armor;
    applyDamage(m, "center_torso", 5, []);
    expect(m.zones.center_torso.armor).toBe(ct);
  });
});

// Aim points come from the suit itself, so the tests hold when a model is re-measured.
const EYE_Y = CORSAIR.eye[1];
const CT_Y = CORSAIR.zones.center_torso.center[1];
const ARM = CORSAIR.zones.left_arm.center;

describe("hit location", () => {
  it("a shot at the arm damages the arm; at the center hits the center torso", () => {
    // Target 100 m ahead (−z), facing the shooter.
    const shooter = mech("p", OPEN.x, OPEN.z);
    const dummy = mech("d", OPEN.x, OPEN.z - 100, Math.PI, "dummy");
    let w = world([shooter, dummy]);
    // Aim straight: from the eye down to the center torso.
    const pitchTo = (y: number) => Math.atan2(y - EYE_Y, 100 - 1);
    w = run(w, 0.5, (w) => ({ p: input(find(w, "p"), { aimPitch: pitchTo(CT_Y) }) }));
    w = run(w, DT, (w) => ({
      p: input(find(w, "p"), { aimPitch: pitchTo(CT_Y), fire: [true, false, false] }),
    }));
    const hits = w.events.filter((e) => e.type === "hit");
    expect(hits.length).toBe(2);
    expect(hits.every((h) => h.type === "hit" && h.zone === "center_torso")).toBe(true);

    // Dummy faces +z, so its left arm (local −x) is at world +x.
    const yawToArm = -Math.atan2(-ARM[0], 99);
    w = run(w, 1.2, (w) => ({
      p: input(find(w, "p"), { aimPitch: pitchTo(ARM[1]), aimYaw: yawToArm }),
    }));
    w = run(w, DT, (w) => ({
      p: input(find(w, "p"), {
        aimPitch: pitchTo(ARM[1]),
        aimYaw: yawToArm,
        fire: [true, false, false],
      }),
    }));
    const armHits = w.events.filter((e) => e.type === "hit");
    expect(armHits.length).toBe(2);
    expect(armHits.every((h) => h.type === "hit" && h.zone === "left_arm")).toBe(true);
  });

  it("shooting a dummy's arm off destroys its weapons; destroying its center torso destroys it", () => {
    const shooter = mech("p", OPEN.x, OPEN.z);
    const dummy = mech("d", OPEN.x, OPEN.z - 100, Math.PI, "dummy");
    let w = world([shooter, dummy]);
    const pitchTo = (y: number) => Math.atan2(y - EYE_Y, 99);
    const yawToArm = -Math.atan2(-ARM[0], 99);
    const aimArm = { aimPitch: pitchTo(ARM[1]), aimYaw: yawToArm };
    w = run(w, 1.5, (w) => ({ p: input(find(w, "p"), { ...aimArm }) }));
    w = run(w, 10, (w) => ({
      p: input(find(w, "p"), { ...aimArm, fire: [true, false, false], override: true }),
    }));
    const d = find(w, "d");
    expect(d.zones.left_arm.structure).toBe(0);
    expect(
      isWeaponReady(
        d,
        d.weapons.find((x) => x.zone === "left_arm")!,
      ),
    ).toBe(false);
    expect(d.destroyed).toBe(false);

    const aimCT = { aimPitch: pitchTo(CT_Y), aimYaw: 0 };
    w = run(w, 1.5, (w) => ({ p: input(find(w, "p"), { ...aimCT, override: true }) }));
    find(w, "p").heat = 0; // let the shooter cool off between phases
    w = run(w, 6, (w) => ({
      p: input(find(w, "p"), { ...aimCT, fire: [true, true, false], override: true }),
    }));
    expect(find(w, "d").destroyed).toBe(true);
  });
});
