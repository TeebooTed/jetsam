// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { Gait, solveLeg, strideLength, type GaitInput, type LegGeometry } from "../src/render/gait";

const leg = (side: number): LegGeometry => ({
  hip: { x: side * 0.92, y: 4.8, z: -0.15 },
  knee: { x: side * 0.4, y: -1.75, z: -0.55 },
  ankle: { x: side * 0.5, y: -2.1, z: 0.95 },
  home: { x: side * 1.82, z: 0.25 },
  ankleHeight: 0.92,
  toe: 1.6,
  heel: 1,
});
const suit = (tons = 45) => new Gait([leg(-1), leg(1)], tons);
const DT = 1 / 60;

/** Where the drawn sole is, worked forward from the hips and joint angles. */
function soles(g: Gait, p: GaitInput): { x: number; y: number; z: number }[] {
  return g.legs.map((l, i) => {
    const geo = leg(i === 0 ? -1 : 1);
    const rx = (v: { x: number; y: number; z: number }, a: number) => ({
      x: v.x,
      y: v.y * Math.cos(a) - v.z * Math.sin(a),
      z: v.y * Math.sin(a) + v.z * Math.cos(a),
    });
    const rz = (v: { x: number; y: number; z: number }, a: number) => ({
      x: v.x * Math.cos(a) - v.y * Math.sin(a),
      y: v.x * Math.sin(a) + v.y * Math.cos(a),
      z: v.z,
    });
    const ry = (v: { x: number; y: number; z: number }, a: number) => ({
      x: v.x * Math.cos(a) + v.z * Math.sin(a),
      y: v.y,
      z: -v.x * Math.sin(a) + v.z * Math.cos(a),
    });
    const shin = rx(geo.ankle, l.kneeX);
    const k = { x: geo.knee.x + shin.x, y: geo.knee.y + shin.y, z: geo.knee.z + shin.z };
    const a = rz(rx(k, l.hipX), l.hipZ);
    const c = g.hipCenter;
    let v = { x: a.x + geo.hip.x, y: a.y + geo.hip.y - c.y, z: a.z + geo.hip.z - c.z };
    v = ry(rx(rz(v, g.hips.roll), g.hips.pitch), g.hips.yaw);
    v = ry({ x: v.x + g.hips.x, y: v.y + c.y + g.hips.y, z: v.z + c.z }, p.yaw);
    return { x: v.x + p.pos.x, y: v.y + p.pos.y - geo.ankleHeight, z: v.z + p.pos.z };
  });
}

function input(over: Partial<GaitInput> = {}): GaitInput {
  return {
    pos: { x: 0, y: 0, z: 0 },
    yaw: 0,
    grounded: true,
    jetting: false,
    groundAt: () => 0,
    lost: [false, false],
    ...over,
  };
}

/** Walk straight ahead (−z) for a while and return the footfalls. */
function walk(g: Gait, speed: number, seconds: number, p = input()) {
  const falls: { x: number; z: number; t: number }[] = [];
  for (let t = 0; t < seconds; t += DT) {
    p.pos.z -= speed * DT;
    g.update(p, DT);
    for (const f of g.footfalls) falls.push({ x: f.x, z: f.z, t });
  }
  return { falls, p };
}

describe("leg solve", () => {
  it("puts the ankle where it was asked to go", () => {
    const geo = leg(1);
    const t = { x: 1.2, y: -3.2, z: -1.1 };
    const s = solveLeg(geo, t);
    const shinY = geo.ankle.y * Math.cos(s.kneeX) - geo.ankle.z * Math.sin(s.kneeX);
    const shinZ = geo.ankle.y * Math.sin(s.kneeX) + geo.ankle.z * Math.cos(s.kneeX);
    const y = geo.knee.y + shinY;
    const z = geo.knee.z + shinZ;
    const y2 = y * Math.cos(s.hipX) - z * Math.sin(s.hipX);
    const x = geo.knee.x + geo.ankle.x;
    expect(x * Math.cos(s.hipZ) - y2 * Math.sin(s.hipZ)).toBeCloseTo(t.x, 5);
    expect(x * Math.sin(s.hipZ) + y2 * Math.cos(s.hipZ)).toBeCloseTo(t.y, 5);
    expect(y * Math.sin(s.hipX) + z * Math.cos(s.hipX)).toBeCloseTo(t.z, 5);
  });

  it("stays finite when the target is out of reach", () => {
    for (const t of [
      { x: 9, y: -9, z: 9 },
      { x: 0, y: 0, z: 0 },
    ])
      for (const v of Object.values(solveLeg(leg(1), t))) expect(Number.isFinite(v)).toBe(true);
  });
});

describe("walking and running", () => {
  it("takes longer steps at speed, and shorter ones in a heavier mech", () => {
    expect(strideLength(25, 4.8, 45)).toBeGreaterThan(strideLength(6, 4.8, 45) * 2);
    expect(strideLength(10, 4.8, 95)).toBeLessThan(strideLength(10, 4.8, 25));
  });

  it("alternates feet, at a cadence a big machine could manage", () => {
    const { falls } = walk(suit(), 25, 6);
    const perSecond = falls.length / 6;
    expect(perSecond).toBeGreaterThan(1.5);
    expect(perSecond).toBeLessThan(3.5);
    for (let i = 3; i < falls.length; i++)
      expect(Math.sign(falls[i]!.x)).toBe(-Math.sign(falls[i - 1]!.x));
  });

  it("keeps a planted sole still on the ground while the mech walks over it", () => {
    const g = suit();
    const { p } = walk(g, 5, 3);
    let checked = 0;
    let before = soles(g, p);
    for (let i = 0; i < 240; i++) {
      p.pos.z -= 5 * DT;
      g.update(p, DT);
      const now = soles(g, p);
      now.forEach((f, k) => {
        // Flat on the ground in both frames: mid-stance.
        if (Math.abs(f.y) > 0.005 || Math.abs(before[k]!.y) > 0.005) return;
        if (Math.abs(g.legs[k]!.footPitch) > 0.001) return;
        expect(Math.hypot(f.x - before[k]!.x, f.z - before[k]!.z)).toBeLessThan(0.01);
        checked++;
      });
      before = now;
    }
    expect(checked).toBeGreaterThan(40);
  });

  it("stands still when nothing moves, and settles after stopping", () => {
    const g = suit();
    const { p } = walk(g, 12, 3);
    walk(g, 0, 4, p);
    const a = JSON.stringify(g.legs);
    const { falls } = walk(g, 0, 2, p);
    expect(falls).toHaveLength(0);
    expect(soles(g, p).every((s) => Math.abs(s.y) < 0.02)).toBe(true);
    const b = JSON.parse(a) as typeof g.legs;
    g.legs.forEach((l, i) => expect(l.kneeX).toBeCloseTo(b[i]!.kneeX, 2));
  });

  it("sets each foot at the height of the slope under it", () => {
    const slope = (_x: number, z: number) => Math.max(0, -z * 0.25);
    const g = suit();
    const p = input({ groundAt: slope });
    let checked = 0;
    for (let i = 0; i < 300; i++) {
      p.pos.z -= 5 * DT;
      p.pos.y = slope(0, p.pos.z);
      g.update(p, DT);
      if (i < 120) continue;
      soles(g, p).forEach((f, k) => {
        if (Math.abs(g.legs[k]!.footPitch) > 0.001) return;
        expect(f.y - slope(f.x, f.z)).toBeGreaterThan(-0.05);
        if (f.y - slope(f.x, f.z) < 0.05) checked++;
      });
    }
    expect(checked).toBeGreaterThan(30);
  });

  it("steps round when turning on the spot", () => {
    const g = suit();
    const p = input();
    let falls = 0;
    for (let i = 0; i < 180; i++) {
      p.yaw += 1.2 * DT;
      g.update(p, DT);
      falls += g.footfalls.length;
    }
    expect(falls).toBeGreaterThanOrEqual(4);
  });
});

describe("jumping", () => {
  /** Drop from a height and return the deepest the hips sink afterwards. */
  function drop(height: number): number {
    const g = suit();
    const p = input({ grounded: true });
    g.update(p, DT);
    const stand = g.hips.y;
    let y = 0;
    // Up quickly in small steps, then fall freely.
    while (y < height) {
      y += 0.2;
      p.pos.y = y;
      p.grounded = false;
      g.update(p, DT);
    }
    let v = 0;
    while (y > 0) {
      v -= 9.81 * DT;
      y = Math.max(0, y + v * DT);
      p.pos.y = y;
      p.grounded = y === 0;
      g.update(p, DT);
    }
    expect(g.airborne).toBe(false);
    let deepest = 0;
    for (let i = 0; i < 90; i++) {
      deepest = Math.min(deepest, g.hips.y - stand);
      g.update(p, DT);
    }
    expect(g.hips.y).toBeCloseTo(stand, 1);
    return -deepest;
  }

  it("crouches deeper into a harder landing, then stands up again", () => {
    const soft = drop(2);
    const hard = drop(12);
    expect(soft).toBeGreaterThan(0.1);
    expect(hard).toBeGreaterThan(soft * 1.5);
  });

  it("keeps the feet down while the legs push off, then lets go", () => {
    const g = suit();
    const p = input();
    g.update(p, DT);
    p.jetting = true;
    p.grounded = false;
    p.pos.y = 0.1;
    g.update(p, DT);
    expect(Math.max(...soles(g, p).map((s) => s.y))).toBeLessThan(0.05);
    for (let i = 0; i < 60; i++) {
      p.pos.y += 0.06;
      g.update(p, DT);
    }
    expect(g.airborne).toBe(true);
    expect(Math.min(...soles(g, p).map((s) => s.y))).toBeGreaterThan(1.5);
  });

  it("doesn't step across the map on a respawn", () => {
    const g = suit();
    const { p } = walk(g, 20, 1);
    p.pos = { x: 300, y: 0, z: -200 };
    g.update(p, DT);
    for (const s of soles(g, p)) expect(Math.hypot(s.x - 300, s.z + 200)).toBeLessThan(3);
  });
});
