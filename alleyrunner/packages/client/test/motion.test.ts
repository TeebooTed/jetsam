// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { J, Motion, POSE_SIZE, RIG, gaitAt, type MotionInput } from "../src/motion";

const DT = 1 / 60;

/** Where a foot's joints and sole end up (forward, up), from the pose alone. */
function foot(p: Float64Array, side: 0 | 1) {
  const o = J.leg + side * 4;
  let z = 0;
  let y = p[J.hipY]!;
  let a = p[o]!;
  // Angles turn a hanging limb backward when positive.
  const go = (dy: number, dz: number) => {
    y += dy * Math.cos(a) - dz * Math.sin(a);
    z += dy * Math.sin(a) + dz * Math.cos(a);
  };
  go(-RIG.thigh, 0);
  a += p[o + 2]!;
  go(-RIG.shin, RIG.ankleZ);
  a += p[o + 3]!;
  const ankle = { y, z };
  go(-RIG.sole, RIG.ball);
  const ball = { y, z };
  ({ y, z } = ankle);
  go(-RIG.sole, -RIG.heel);
  return { ball, heel: { y, z }, low: Math.min(ball.y, y) };
}

function run(m: Motion, seconds: number, i: Omit<MotionInput, "dt">, each?: () => void) {
  for (let k = 0; k < Math.round(seconds / DT); k++) {
    m.update({ dt: DT, ...i });
    each?.();
  }
}

describe("steps", () => {
  for (const speed of [1.5, 5.5, 10, 15, 20])
    it(`keeps a planted foot still at ${speed} m/s`, () => {
      const m = new Motion();
      run(m, 1.5, { mode: "move", speed });
      // Fine steps, to look inside the short contacts of a fast run.
      const dt = 1 / 960;
      let slip = 0;
      let planted = 0;
      let last = [foot(m.pose, 0), foot(m.pose, 1)];
      for (let k = 0; k < 960 * 2; k++) {
        m.update({ dt, mode: "move", speed });
        const now = [foot(m.pose, 0), foot(m.pose, 1)];
        for (const s of [0, 1]) {
          const a = last[s]!;
          const b = now[s]!;
          // Whichever end of the sole is on the ground in both frames.
          for (const end of ["ball", "heel"] as const)
            if (Math.abs(a[end].y) < 0.002 && Math.abs(b[end].y) < 0.002) {
              planted++;
              slip += Math.abs(b[end].z - a[end].z + speed * dt);
            }
        }
        last = now;
      }
      expect(planted).toBeGreaterThan(100);
      expect(slip / planted / dt).toBeLessThan(0.05 * speed);
    });

  it("never puts a foot through the ground", () => {
    for (const speed of [1.5, 3, 5.5, 10, 20]) {
      const m = new Motion();
      run(m, 1, { mode: "move", speed });
      run(m, 2, { mode: "move", speed }, () => {
        for (const s of [0, 1] as const) expect(foot(m.pose, s).low).toBeGreaterThan(-0.02);
      });
    }
  });

  it("walks with a foot always down, and runs with a flight between steps", () => {
    expect(gaitAt(1.5).duty).toBeGreaterThan(0.5);
    expect(gaitAt(10).duty).toBeLessThan(0.3);
  });

  it("takes a believable number of steps a second", () => {
    for (const [speed, lo, hi] of [
      [1.5, 1.8, 2.6],
      [10, 3, 4.2],
      [20, 4, 5.5],
    ] as const) {
      const m = new Motion();
      let steps = 0;
      run(m, 10, { mode: "move", speed }, () => (steps += m.footfall ? 1 : 0));
      expect(steps / 10).toBeGreaterThan(lo);
      expect(steps / 10).toBeLessThan(hi);
    }
  });

  it("covers the same steps at any frame rate", () => {
    const a = new Motion();
    const b = new Motion();
    for (let k = 0; k < 300; k++) a.update({ dt: 1 / 60, mode: "move", speed: 12 });
    for (let k = 0; k < 720; k++) b.update({ dt: 1 / 144, mode: "move", speed: 12 });
    for (let k = 0; k < POSE_SIZE; k++) expect(a.pose[k]!).toBeCloseTo(b.pose[k]!, 1);
  });
});

describe("weight", () => {
  const jump = (m: Motion, v0: number, landAt: number) => {
    run(m, 1, { mode: "move", speed: 10 });
    let vy = v0;
    for (let y = 0.001; y > landAt || vy > 0;) {
      m.update({ dt: DT, mode: "air", speed: 10, vy });
      y += vy * DT;
      vy -= 32 * DT;
    }
    let deepest = 0;
    run(m, 0.6, { mode: "move", speed: 10 }, () => (deepest = Math.max(deepest, m.sink)));
    return deepest;
  };
  it("sinks into a landing and stands back up, deeper after a longer fall", () => {
    const m = new Motion();
    const hop = jump(m, 9.6, 0);
    expect(hop).toBeGreaterThan(0.08);
    expect(Math.abs(m.sink)).toBeLessThan(0.02);
    expect(jump(new Motion(), 9.6, -4)).toBeGreaterThan(hop * 1.3);
  });

  it("leans into a lane change, not away from it", () => {
    const m = new Motion();
    run(m, 1, { mode: "move", speed: 10 });
    run(m, 0.12, { mode: "move", speed: 10, side: 14 });
    // A negative roll tips the head toward +x, the way it's going.
    expect(m.pose[J.bodyRoll]!).toBeLessThan(-0.1);
  });

  it("moves from one pose to the next without a jump", () => {
    const m = new Motion();
    run(m, 1, { mode: "move", speed: 10 });
    const steps: Omit<MotionInput, "dt">[] = [
      { mode: "air", speed: 10, vy: 9 },
      { mode: "move", speed: 10 },
      { mode: "slide", speed: 10 },
      { mode: "move", speed: 10 },
      { mode: "ride", speed: 10 },
      { mode: "move", speed: 10 },
    ];
    for (const s of steps) {
      const before = Float64Array.from(m.pose);
      m.update({ dt: 1 / 1000, ...s });
      for (let k = 0; k < POSE_SIZE; k++)
        expect(Math.abs(m.pose[k]! - before[k]!)).toBeLessThan(0.12);
      run(m, 0.4, s);
    }
  });

  it("stays finite through long frames and stacked hits", () => {
    const m = new Motion();
    for (const mode of ["idle", "move", "air", "slide", "ride", "guard"] as const)
      for (const dt of [0, 0.001, 1])
        m.update({ dt, mode, speed: 20, vy: -30, side: 16, slope: 2, stumble: 1, flinch: 1 });
    for (const v of m.pose) expect(Number.isFinite(v)).toBe(true);
  });
});
