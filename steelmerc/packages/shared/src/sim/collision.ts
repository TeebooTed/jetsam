// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { MapDef } from "../constants/maps";
import { ZONE_IDS, type ZoneId } from "../constants/zones";
import type { MechState, Vec3 } from "../types";
import { add, dot, scale, sub, rotateY } from "./math";
import { defOf, isZoneDestroyed, torsoYaw } from "./mech";
import { rayBlock } from "./blocks";

export interface RayHit {
  t: number;
  point: Vec3;
  kind: "mech" | "rock" | "ground";
  mechId?: string;
  zone?: ZoneId;
}

/** Slab test against an axis-aligned box. Returns entry distance or null. */
export function rayBox(
  o: Vec3,
  d: Vec3,
  center: readonly [number, number, number],
  half: readonly [number, number, number],
  maxT: number,
): number | null {
  let tmin = 0;
  let tmax = maxT;
  const os = [o.x, o.y, o.z];
  const ds = [d.x, d.y, d.z];
  for (let i = 0; i < 3; i++) {
    const oi = os[i]!;
    const di = ds[i]!;
    const lo = center[i]! - half[i]!;
    const hi = center[i]! + half[i]!;
    if (Math.abs(di) < 1e-12) {
      if (oi < lo || oi > hi) return null;
    } else {
      let t1 = (lo - oi) / di;
      let t2 = (hi - oi) / di;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
  }
  return tmin;
}

/** Ray against a vertical cylinder standing on the ground (side and top cap). */
export function rayCylinder(
  o: Vec3,
  d: Vec3,
  cx: number,
  cz: number,
  r: number,
  h: number,
  maxT: number,
): number | null {
  let best: number | null = null;
  const ox = o.x - cx;
  const oz = o.z - cz;
  const a = d.x * d.x + d.z * d.z;
  const c = ox * ox + oz * oz - r * r;
  if (c <= 0 && o.y >= 0 && o.y <= h) return 0; // starts inside
  if (a > 1e-12) {
    const b = 2 * (ox * d.x + oz * d.z);
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const t = (-b - Math.sqrt(disc)) / (2 * a);
      if (t >= 0 && t <= maxT) {
        const y = o.y + d.y * t;
        if (y >= 0 && y <= h) best = t;
      }
    }
  }
  if (Math.abs(d.y) > 1e-12) {
    const t = (h - o.y) / d.y;
    if (t >= 0 && t <= maxT && (best === null || t < best)) {
      const x = ox + d.x * t;
      const z = oz + d.z * t;
      if (x * x + z * z <= r * r) best = t;
    }
  }
  return best;
}

/** Ray against one mech's live zone boxes. */
export function rayMech(
  mech: MechState,
  origin: Vec3,
  dir: Vec3,
  maxT: number,
): { t: number; zone: ZoneId } | null {
  const def = defOf(mech);
  // Broad phase: bounding sphere around the mech.
  const c = add(mech.pos, { x: 0, y: 5, z: 0 });
  const oc = sub(origin, c);
  const along = -dot(oc, dir);
  const closest = add(oc, scale(dir, along));
  if (dot(closest, closest) > 64 || along < -8 || along > maxT + 8) return null;

  let best: { t: number; zone: ZoneId } | null = null;
  const yaws = { legs: mech.legYaw, torso: torsoYaw(mech) };
  for (const zone of ZONE_IDS) {
    if (isZoneDestroyed(mech, zone)) continue;
    const box = def.zones[zone];
    const yaw = yaws[box.frame];
    const lo = rotateY(sub(origin, mech.pos), -yaw);
    const ld = rotateY(dir, -yaw);
    const t = rayBox(lo, ld, box.center, box.half, best ? best.t : maxT);
    if (t !== null && (!best || t < best.t)) best = { t, zone };
  }
  return best;
}

/** First thing a ray hits: live mechs (not `ignoreId`), rocks and blocks, then the ground. */
export function castRay(
  mechs: readonly MechState[],
  map: MapDef,
  origin: Vec3,
  dir: Vec3,
  maxDist: number,
  ignoreId: string | null,
): RayHit | null {
  let best: RayHit | null = null;
  let maxT = maxDist;
  for (const m of mechs) {
    if (m.destroyed || m.id === ignoreId) continue;
    const hit = rayMech(m, origin, dir, maxT);
    if (hit && hit.t <= maxT) {
      maxT = hit.t;
      best = {
        t: hit.t,
        point: add(origin, scale(dir, hit.t)),
        kind: "mech",
        mechId: m.id,
        zone: hit.zone,
      };
    }
  }
  for (const b of map.blocks) {
    const t = rayBlock(b, origin, dir, maxT);
    if (t !== null && t <= maxT) {
      maxT = t;
      best = { t, point: add(origin, scale(dir, t)), kind: "rock" };
    }
  }
  for (const r of map.rocks) {
    const t = rayCylinder(origin, dir, r.x, r.z, r.radius, r.height, maxT);
    if (t !== null && t <= maxT) {
      maxT = t;
      best = { t, point: add(origin, scale(dir, t)), kind: "rock" };
    }
  }
  if (dir.y < 0) {
    const t = -origin.y / dir.y;
    if (t >= 0 && t <= maxT) best = { t, point: add(origin, scale(dir, t)), kind: "ground" };
  }
  return best;
}
