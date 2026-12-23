// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { Block } from "../constants/maps";
import type { MechDef } from "../constants/mechs";
import type { Vec3 } from "../types";

/** World → block-local (x across, z along), the inverse of the block's yaw rotation. */
export function toBlockLocal(b: Block, x: number, z: number): { lx: number; lz: number } {
  const dx = x - b.x;
  const dz = z - b.z;
  const c = Math.cos(-b.yaw);
  const s = Math.sin(-b.yaw);
  return { lx: dx * c + dz * s, lz: -dx * s + dz * c };
}

export function isRamp(b: Block): boolean {
  return b.h0 !== undefined && b.h0 !== b.h;
}

/** Ramps and ramp landings: walked onto with the ramp step tolerance; CPUs don't steer around them. */
export function isWalkable(b: Block): boolean {
  return isRamp(b) || b.walkable === true;
}

/** Top surface height at a local z (ramps rise linearly from h0 at −d/2 to h at +d/2). */
export function blockTopAt(b: Block, lz: number): number {
  if (!isRamp(b)) return b.h;
  const t = Math.max(0, Math.min(1, (lz + b.d / 2) / b.d));
  return b.h0! + (b.h - b.h0!) * t;
}

/** Height a mech's body occupies, for overhang checks. */
export function mechHeight(def: MechDef): number {
  let top = 0;
  for (const z of Object.values(def.zones)) top = Math.max(top, z.center[1] + z.half[1]);
  return top;
}

/**
 * Ray against a block as a convex solid: four sides, the bottom, and a (possibly sloped) top.
 * Returns the entry distance or null.
 */
export function rayBlock(b: Block, o: Vec3, d: Vec3, maxT: number): number | null {
  const lo = toBlockLocal(b, o.x, o.z);
  const c = Math.cos(-b.yaw);
  const s = Math.sin(-b.yaw);
  const ld = { x: d.x * c + d.z * s, y: d.y, z: -d.x * s + d.z * c };
  const p = { x: lo.lx, y: o.y, z: lo.lz };
  const k = isRamp(b) ? (b.h - b.h0!) / b.d : 0;
  const top0 = isRamp(b) ? b.h0! + (k * b.d) / 2 : b.h; // top = top0 + k·z
  // Half-spaces n·x ≤ c.
  const planes: [number, number, number, number][] = [
    [1, 0, 0, b.w / 2],
    [-1, 0, 0, b.w / 2],
    [0, 0, 1, b.d / 2],
    [0, 0, -1, b.d / 2],
    [0, -1, 0, -(b.y0 ?? 0)],
    [0, 1, -k, top0],
  ];
  let tmin = 0;
  let tmax = maxT;
  for (const [nx, ny, nz, cc] of planes) {
    const denom = nx * ld.x + ny * ld.y + nz * ld.z;
    const dist = cc - (nx * p.x + ny * p.y + nz * p.z);
    if (Math.abs(denom) < 1e-12) {
      if (dist < 0) return null;
      continue;
    }
    const t = dist / denom;
    if (denom < 0) tmin = Math.max(tmin, t);
    else tmax = Math.min(tmax, t);
    if (tmin > tmax) return null;
  }
  return tmin;
}

/**
 * Push a mech (circle of `radius`, body from y to y + height) out of a block's footprint when
 * it overlaps the block vertically. Returns the corrected x/z, or null if no overlap.
 */
export function pushOutOfBlock(
  b: Block,
  pos: Vec3,
  radius: number,
  height: number,
  stepTol: number,
): { x: number; z: number } | null {
  const { lx, lz } = toBlockLocal(b, pos.x, pos.z);
  const hw = b.w / 2;
  const hd = b.d / 2;
  // Nearest point of the footprint rectangle.
  const cx = Math.max(-hw, Math.min(hw, lx));
  const cz = Math.max(-hd, Math.min(hd, lz));
  const top = blockTopAt(b, cz);
  const bottom = b.y0 ?? 0;
  if (pos.y >= top - stepTol || pos.y + height <= bottom) return null; // on top of it, or under an overhang
  let nx: number;
  let nz: number;
  const ex = lx - cx;
  const ez = lz - cz;
  const d2 = ex * ex + ez * ez;
  if (d2 > 0) {
    if (d2 >= radius * radius) return null;
    const d = Math.sqrt(d2);
    nx = cx + (ex / d) * radius;
    nz = cz + (ez / d) * radius;
  } else {
    // Center inside the footprint: leave through the nearest side.
    const pen = [hw - lx, lx + hw, hd - lz, lz + hd];
    const i = pen.indexOf(Math.min(...pen));
    nx = i === 0 ? hw + radius : i === 1 ? -hw - radius : lx;
    nz = i === 2 ? hd + radius : i === 3 ? -hd - radius : lz;
  }
  // Back to world.
  const c = Math.cos(b.yaw);
  const s = Math.sin(b.yaw);
  return { x: b.x + nx * c + nz * s, z: b.z - nx * s + nz * c };
}

/** Height of the block's top under a point, if the point is over the block and close enough to step on. */
export function blockSupport(b: Block, pos: Vec3, stepTol: number): number | null {
  const { lx, lz } = toBlockLocal(b, pos.x, pos.z);
  if (Math.abs(lx) > b.w / 2 || Math.abs(lz) > b.d / 2) return null;
  const top = blockTopAt(b, lz);
  return pos.y >= top - stepTol ? top : null;
}
