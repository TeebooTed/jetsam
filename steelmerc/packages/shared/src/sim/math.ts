// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { Vec3 } from "../types";

export const v3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z });
export const add = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
export const sub = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
export const scale = (a: Vec3, s: number): Vec3 => ({ x: a.x * s, y: a.y * s, z: a.z * s });
export const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
export const len = (a: Vec3): number => Math.sqrt(dot(a, a));
export const dist = (a: Vec3, b: Vec3): number => len(sub(a, b));
export const normalize = (a: Vec3): Vec3 => {
  const l = len(a);
  return l > 1e-9 ? scale(a, 1 / l) : { x: 0, y: 0, z: -1 };
};
export const clamp = (x: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, x));

/** Wrap an angle to (−π, π]. */
export function wrapAngle(a: number): number {
  let r = (a + Math.PI) % (2 * Math.PI);
  if (r < 0) r += 2 * Math.PI;
  return r - Math.PI;
}

/** Move `current` toward `target` by at most `maxStep`. */
export function approach(current: number, target: number, maxStep: number): number {
  if (current < target) return Math.min(target, current + maxStep);
  return Math.max(target, current - maxStep);
}

/** Direction for a yaw/pitch pair. Yaw 0 looks down −z; positive yaw turns left (Three.js convention). */
export function dirFromYawPitch(yaw: number, pitch: number): Vec3 {
  const c = Math.cos(pitch);
  return { x: -Math.sin(yaw) * c, y: Math.sin(pitch), z: -Math.cos(yaw) * c };
}

/** Rotate a local point about +y by `yaw`, then translate. Matches Object3D.rotation.y. */
export function localToWorld(
  local: readonly [number, number, number],
  yaw: number,
  origin: Vec3,
): Vec3 {
  const [x, y, z] = local;
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  return { x: origin.x + x * c + z * s, y: origin.y + y, z: origin.z - x * s + z * c };
}

/** Inverse of localToWorld for a direction (no translation). */
export function rotateY(v: Vec3, yaw: number): Vec3 {
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  return { x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c };
}

export function angleBetween(a: Vec3, b: Vec3): number {
  return Math.acos(clamp(dot(normalize(a), normalize(b)), -1, 1));
}

/** Turn unit vector `from` toward unit vector `to` by at most `maxAngle` radians. */
export function rotateToward(from: Vec3, to: Vec3, maxAngle: number): Vec3 {
  const angle = angleBetween(from, to);
  if (angle <= maxAngle || angle < 1e-9) return normalize(to);
  const t = maxAngle / angle;
  const sinA = Math.sin(angle);
  const a = Math.sin((1 - t) * angle) / sinA;
  const b = Math.sin(t * angle) / sinA;
  return normalize(add(scale(from, a), scale(to, b)));
}
