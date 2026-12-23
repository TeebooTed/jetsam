// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { CORSAIR, THROTTLE_MIN, TORSO_TWIST_LIMIT, dirFromYawPitch, torsoYaw } from "../src";
import { DT, OPEN, find, input, mech, run, world } from "./helpers";

describe("throttle movement", () => {
  it("reaches top speed in 4 s for a medium mech and moves forward (−z at yaw 0)", () => {
    let w = world([mech("p", OPEN.x, OPEN.z)]);
    // Push the lever to full (1/0.8 s), then hold.
    w = run(w, 1.25, (w) => ({ p: input(find(w, "p"), { throttleAxis: 1 }) }));
    expect(find(w, "p").throttle).toBeCloseTo(1, 5);
    w = run(w, 4, (w) => ({ p: input(find(w, "p")) }));
    const m = find(w, "p");
    expect(m.speed).toBeCloseTo(CORSAIR.topSpeed, 5);
    expect(m.pos.z).toBeLessThan(OPEN.z - 50);
    expect(m.pos.x).toBeCloseTo(OPEN.x, 5);
  });

  it("accelerates at top speed / accel time", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    p.throttle = 1;
    let w = world([p]);
    w = run(w, 1, (w) => ({ p: input(find(w, "p")) }));
    expect(find(w, "p").speed).toBeCloseTo(CORSAIR.topSpeed / 4, 5);
  });

  it("reverse is limited to −30%", () => {
    let w = world([mech("p", OPEN.x, 0)]);
    w = run(w, 8, (w) => ({ p: input(find(w, "p"), { throttleAxis: -1 }) }));
    const m = find(w, "p");
    expect(m.throttle).toBe(THROTTLE_MIN);
    expect(m.speed).toBeCloseTo(-0.3 * CORSAIR.topSpeed, 5);
    expect(m.pos.z).toBeGreaterThan(0);
  });

  it("X zeroes the throttle", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    p.throttle = 0.8;
    let w = world([p]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { zeroThrottle: true }) }));
    expect(find(w, "p").throttle).toBe(0);
  });
});

describe("leg turning and torso twist", () => {
  it("legs turn at 70°/s; D turns right (negative yaw)", () => {
    let w = world([mech("p", OPEN.x, OPEN.z)]);
    w = run(w, 1, (w) => ({ p: input(find(w, "p"), { legTurn: 1, aimYaw: find(w, "p").legYaw }) }));
    expect(find(w, "p").legYaw).toBeCloseTo(-CORSAIR.legTurnRate, 5);
  });

  it("torso twists at twice the leg rate, up to ±75°", () => {
    let w = world([mech("p", OPEN.x, OPEN.z)]);
    w = run(w, 0.25, (w) => ({ p: input(find(w, "p"), { aimYaw: 2 }) }));
    expect(find(w, "p").torsoTwist).toBeCloseTo(CORSAIR.legTurnRate * 2 * 0.25, 5);
    w = run(w, 2, (w) => ({ p: input(find(w, "p"), { aimYaw: 2 }) }));
    expect(find(w, "p").torsoTwist).toBeCloseTo(TORSO_TWIST_LIMIT, 5);
  });

  it("torso twist works while walking another direction", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    p.throttle = 1;
    let w = world([p]);
    const aim = 1.0; // ~57° left of the walking direction
    w = run(w, 3, (w) => ({ p: input(find(w, "p"), { aimYaw: aim }) }));
    const m = find(w, "p");
    expect(m.legYaw).toBe(0);
    expect(torsoYaw(m)).toBeCloseTo(aim, 5);
    expect(m.pos.z).toBeLessThan(OPEN.z - 20); // still walking straight
    expect(m.pos.x).toBeCloseTo(OPEN.x, 5);
  });
});

describe("collisions", () => {
  it("rocks block walking", () => {
    // Rock at (30, −90) radius 6. Walk at it from (30, −60).
    const p = mech("p", 30, -60);
    p.throttle = 1;
    let w = world([p]);
    w = run(w, 5, (w) => ({ p: input(find(w, "p")) }));
    const m = find(w, "p");
    expect(-90 - m.pos.z).toBeLessThan(0); // never passes the rock center
    expect(Math.hypot(m.pos.x - 30, m.pos.z + 90)).toBeGreaterThanOrEqual(
      6 + CORSAIR.radius - 1e-6,
    );
  });

  it("mechs don't overlap", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    p.throttle = 1;
    let w = world([p, mech("d", OPEN.x, OPEN.z - 30, 0, "dummy")]);
    w = run(w, 5, (w) => ({ p: input(find(w, "p")) }));
    const a = find(w, "p").pos;
    const b = find(w, "d").pos;
    expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeGreaterThanOrEqual(2 * CORSAIR.radius - 1e-6);
  });

  it("stays inside the map", () => {
    const p = mech("p", OPEN.x, 480);
    p.legYaw = Math.PI; // facing +z, toward the edge
    p.throttle = 1;
    let w = world([p]);
    w = run(w, 5, (w) => ({ p: input(find(w, "p"), { aimYaw: Math.PI }) }));
    expect(find(w, "p").pos.z).toBeLessThanOrEqual(500);
  });
});

describe("math", () => {
  it("yaw 0 looks down −z, positive yaw turns left", () => {
    const f = dirFromYawPitch(0, 0);
    expect(f.z).toBeCloseTo(-1);
    expect(dirFromYawPitch(Math.PI / 2, 0).x).toBeCloseTo(-1);
  });
});
