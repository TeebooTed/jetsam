// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { CORSAIR, WEAPONS, angleBetween, type WorldState } from "../src";
import { DT, OPEN, find, input, mech, run, world } from "./helpers";

const fire3 = [false, false, true] as [boolean, boolean, boolean];
const pitchTo = (dz: number) =>
  Math.atan2(CORSAIR.zones.center_torso.center[1] - CORSAIR.eye[1], dz);

function setup(targetDz = 300, targetDx = 0): WorldState {
  const p = mech("p", OPEN.x, OPEN.z);
  const d = mech("d", OPEN.x + targetDx, OPEN.z - targetDz, Math.PI, "dummy");
  return world([p, d]);
}

describe("missile lock", () => {
  it("needs 1.5 s on target", () => {
    let w = setup();
    w = run(w, 1.0, (w) => ({ p: input(find(w, "p"), { aimPitch: pitchTo(300) }) }));
    expect(find(w, "p").lock.targetId).toBe("d");
    expect(find(w, "p").lock.locked).toBe(false);
    w = run(w, 0.6, (w) => ({ p: input(find(w, "p"), { aimPitch: pitchTo(300) }) }));
    expect(find(w, "p").lock.locked).toBe(true);
  });

  it("doesn't lock beyond 800 m", () => {
    let w = setup(820);
    w = run(w, 2, (w) => ({ p: input(find(w, "p"), { aimPitch: pitchTo(820) }) }));
    expect(find(w, "p").lock.targetId).toBeNull();
  });

  it("drops a lock when the reticle leaves the keep cone", () => {
    let w = setup();
    w = run(w, 1.6, (w) => ({ p: input(find(w, "p"), { aimPitch: pitchTo(300) }) }));
    expect(find(w, "p").lock.locked).toBe(true);
    w = run(w, 1, (w) => ({ p: input(find(w, "p"), { aimYaw: 0.6 }) }));
    expect(find(w, "p").lock.locked).toBe(false);
  });
});

describe("missile flight", () => {
  it("fly straight without a lock", () => {
    let w = setup(300, 40); // target off to the side; reticle on empty sand
    w = run(w, 0.2, (w) => ({ p: input(find(w, "p")) }));
    expect(find(w, "p").lock.targetId).toBeNull();
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { fire: fire3 }) }));
    const before = w.projectiles.map((p) => ({ ...p.dir }));
    expect(before).toHaveLength(2);
    expect(w.projectiles.every((p) => p.homingTargetId === null)).toBe(true);
    w = run(w, 0.5, (w) => ({ p: input(find(w, "p")) }));
    w.projectiles.forEach((p, i) => expect(angleBetween(p.dir, before[i]!)).toBeLessThan(1e-9));
  });

  it("home on the locked target, turning at most 60°/s, and hit it", () => {
    let w = setup(300);
    w = run(w, 1.6, (w) => ({ p: input(find(w, "p"), { aimPitch: pitchTo(300) }) }));
    expect(find(w, "p").lock.locked).toBe(true);
    // Fire, then immediately look away: the missiles still home.
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { aimPitch: pitchTo(300), fire: fire3 }) }));
    expect(w.projectiles.every((p) => p.homingTargetId === "d")).toBe(true);

    // Move the target sideways after launch.
    find(w, "d").pos.x += 25;
    const maxTurn = WEAPONS.missile_rack.turnRate * DT;
    let hits = 0;
    for (let i = 0; i < 4 / DT && w.projectiles.length > 0; i++) {
      const dirs = new Map(w.projectiles.map((p) => [p.id, { ...p.dir }]));
      w = run(w, DT, (w) => ({ p: input(find(w, "p"), { aimYaw: 1 }) }));
      for (const p of w.projectiles) {
        const prev = dirs.get(p.id);
        if (prev) expect(angleBetween(prev, p.dir)).toBeLessThanOrEqual(maxTurn + 1e-6);
      }
      hits += w.events.filter((e) => e.type === "hit" && e.weapon === "missile_rack").length;
    }
    expect(hits).toBe(2);
  });

  it("a fast-turning target can outrun them", () => {
    // Target crossing at 90° and close: the missile can't turn hard enough.
    let w = setup(60);
    w = run(w, 1.6, (w) => ({ p: input(find(w, "p"), { aimPitch: pitchTo(60) }) }));
    expect(find(w, "p").lock.locked).toBe(true);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { aimPitch: pitchTo(60), fire: fire3 }) }));
    let hits = 0;
    for (let i = 0; i < 2 / DT; i++) {
      // Teleport-strafe the target 50 m/s sideways (well beyond what 60°/s at 180 m/s can follow up close).
      find(w, "d").pos.x += 50 * DT;
      w = run(w, DT, () => ({}));
      hits += w.events.filter((e) => e.type === "hit").length;
    }
    expect(hits).toBe(0);
  });

  it("expire after 800 m", () => {
    let w = setup(300, 60);
    w = run(w, 0.2, (w) => ({ p: input(find(w, "p"), { aimPitch: 0.05 }) }));
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { aimPitch: 0.05, fire: fire3 }) }));
    expect(w.projectiles).toHaveLength(2);
    w = run(w, 800 / 180 + 0.1, () => ({}));
    expect(w.projectiles).toHaveLength(0);
  });
});
