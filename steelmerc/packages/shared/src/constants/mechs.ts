// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { KMH_TO_MS, DEG } from "./units";
import type { ZoneId } from "./zones";
import type { WeaponId } from "./weapons";

/** Box in a mech's local frame: +x right, +y up, −z forward (meters). */
export interface ZoneBox {
  center: readonly [number, number, number];
  half: readonly [number, number, number];
  /** "legs" boxes turn with the legs; "torso" boxes turn with the torso. */
  frame: "legs" | "torso";
}

export interface MountDef {
  weapon: WeaponId;
  zone: ZoneId;
  /** Muzzle position in the torso frame. */
  muzzle: readonly [number, number, number];
}

export interface MechDef {
  id: string;
  name: string;
  weightClass: "light" | "medium" | "heavy" | "assault";
  /** Base weight with the base loadout, t. */
  tons: number;
  /** Upgrades can't take the suit past this weight, t (game-design.md › Progression). */
  maxTonnage: number;
  topSpeed: number; // m/s
  /** Time to reach top speed from a standstill, s. */
  accelTime: number;
  legTurnRate: number; // rad/s
  torsoTwistRate: number; // rad/s
  torsoTwistLimit: number; // rad
  torsoPitchLimit: number; // rad
  armorTotal: number;
  heatSinks: number;
  jumpJets: boolean;
  /** Collision radius for movement, m. */
  radius: number;
  /** Cockpit eye position in the torso frame. */
  eye: readonly [number, number, number];
  zones: Record<ZoneId, ZoneBox>;
  mounts: readonly MountDef[];
}

/** Throttle range: −30% (reverse) to 100% of top speed. */
export const THROTTLE_MIN = -0.3;
export const THROTTLE_MAX = 1;
/** How fast W/S move the throttle lever, fraction per second. */
export const THROTTLE_CHANGE_RATE = 0.8;

/** Torso twists at twice the leg turn rate (game-design.md). */
export const TORSO_TWIST_RATE_FACTOR = 2;
export const TORSO_TWIST_LIMIT = 75 * DEG;
export const TORSO_PITCH_LIMIT = 25 * DEG;

export const CORSAIR: MechDef = {
  id: "corsair",
  name: "Corsair",
  weightClass: "medium",
  tons: 45,
  maxTonnage: 55,
  topSpeed: 90 * KMH_TO_MS,
  accelTime: 4,
  legTurnRate: 70 * DEG,
  torsoTwistRate: 70 * DEG * TORSO_TWIST_RATE_FACTOR,
  torsoTwistLimit: TORSO_TWIST_LIMIT,
  torsoPitchLimit: TORSO_PITCH_LIMIT,
  armorTotal: 160,
  heatSinks: 12,
  jumpJets: true,
  radius: 2.6,
  // Measured on the authored model (scripts/suit-split prints these); the coded suit is its fallback.
  eye: [0, 7.99, -1.06],
  zones: {
    left_leg: { frame: "legs", center: [-1.53, 2.68, -0.17], half: [1.01, 2.67, 1.47] },
    right_leg: { frame: "legs", center: [1.91, 2.82, -0.36], half: [1.36, 2.79, 1.41] },
    center_torso: { frame: "torso", center: [0, 6.34, 0.31], half: [0.78, 1.12, 1.5] },
    left_torso: { frame: "torso", center: [-1.1, 7.19, 0.71], half: [0.31, 1.23, 1.42] },
    right_torso: { frame: "torso", center: [1.38, 7.26, 0.61], half: [0.6, 1.27, 1.38] },
    left_arm: { frame: "torso", center: [-2.27, 6.22, -0.68], half: [0.86, 1.58, 1.55] },
    right_arm: { frame: "torso", center: [2.68, 6.83, -1.52], half: [0.7, 1.04, 2.11] },
    head: { frame: "torso", center: [-0.02, 8.1, -0.39], half: [0.62, 0.63, 0.72] },
  },
  mounts: [
    { weapon: "pulse_laser", zone: "left_arm", muzzle: [-2.18, 4.76, -2.16] },
    { weapon: "pulse_laser", zone: "right_arm", muzzle: [2.51, 6.45, -3.73] },
    { weapon: "autocannon", zone: "right_torso", muzzle: [0.69, 7.07, -1.06] },
    { weapon: "missile_rack", zone: "left_torso", muzzle: [-1.5, 7.94, 1.2] },
  ],
};

type V3 = readonly [number, number, number];
const sc = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];

/**
 * Hit boxes, eye and muzzles for the Gull are measured on its model in build units
 * (render/suits/*.ts) and multiplied by the suit's render scale here, so they line up.
 */
function scaled(
  k: number,
  eye: V3,
  zones: Record<ZoneId, ZoneBox>,
  mounts: readonly MountDef[],
): Pick<MechDef, "eye" | "zones" | "mounts"> {
  const z = {} as Record<ZoneId, ZoneBox>;
  for (const [id, b] of Object.entries(zones) as [ZoneId, ZoneBox][]) {
    z[id] = { frame: b.frame, center: sc(b.center, k), half: sc(b.half, k) };
  }
  return {
    eye: sc(eye, k),
    zones: z,
    mounts: mounts.map((m) => ({ ...m, muzzle: sc(m.muzzle, k) })),
  };
}

/** Gull (light): render scale 0.82. */
export const GULL: MechDef = {
  id: "gull",
  name: "Gull",
  weightClass: "light",
  tons: 25,
  maxTonnage: 32,
  topSpeed: 120 * KMH_TO_MS,
  accelTime: 3,
  legTurnRate: 90 * DEG,
  torsoTwistRate: 90 * DEG * TORSO_TWIST_RATE_FACTOR,
  torsoTwistLimit: TORSO_TWIST_LIMIT,
  torsoPitchLimit: TORSO_PITCH_LIMIT,
  armorTotal: 80,
  heatSinks: 10,
  jumpJets: true,
  radius: 2.1,
  ...scaled(
    0.82,
    // Measured on the authored Gull model (client public/suits/gull.glb); the coded Gull is its
    // fallback. Its stance is staggered: left foot forward, right foot back.
    [0, 8.25, -1.25],
    {
      left_leg: { frame: "legs", center: [-1.1, 2.9, -0.45], half: [0.7, 2.9, 1.0] },
      right_leg: { frame: "legs", center: [1.0, 2.9, 0.95], half: [0.7, 2.9, 1.0] },
      center_torso: { frame: "torso", center: [0, 6.9, 0.1], half: [0.95, 1.3, 1.0] },
      left_torso: { frame: "torso", center: [-1.5, 6.9, 0.2], half: [0.6, 1.1, 0.9] },
      right_torso: { frame: "torso", center: [1.5, 6.9, 0.2], half: [0.6, 1.1, 0.9] },
      left_arm: { frame: "torso", center: [-1.8, 6.0, -1.3], half: [0.75, 1.9, 2.0] },
      right_arm: { frame: "torso", center: [1.6, 6.1, 0.8], half: [0.8, 1.9, 0.9] },
      head: { frame: "torso", center: [0, 8.1, -0.5], half: [0.65, 0.75, 0.75] },
    },
    [
      { weapon: "pulse_laser", zone: "left_arm", muzzle: [-1.76, 4.49, -3.22] },
      { weapon: "pulse_laser", zone: "right_arm", muzzle: [2.24, 4.39, 0.28] },
      { weapon: "missile_rack", zone: "right_torso", muzzle: [0.61, 8.27, 0.59] },
    ],
  ),
};

/** Breakwater (heavy). */
export const BREAKWATER: MechDef = {
  id: "breakwater",
  name: "Breakwater",
  weightClass: "heavy",
  tons: 70,
  maxTonnage: 82,
  topSpeed: 65 * KMH_TO_MS,
  accelTime: 5,
  legTurnRate: 50 * DEG,
  torsoTwistRate: 50 * DEG * TORSO_TWIST_RATE_FACTOR,
  torsoTwistLimit: TORSO_TWIST_LIMIT,
  torsoPitchLimit: TORSO_PITCH_LIMIT,
  armorTotal: 260,
  heatSinks: 14,
  jumpJets: false,
  radius: 3.1,
  // Measured on the authored model (scripts/suit-split prints these); the coded suit is its fallback.
  eye: [0, 8.94, -1.3],
  zones: {
    left_leg: { frame: "legs", center: [-1.82, 3.14, -0.03], half: [1.25, 3.11, 1.82] },
    right_leg: { frame: "legs", center: [2.17, 3.14, -0.05], half: [1.39, 3.11, 1.74] },
    center_torso: { frame: "torso", center: [0, 7.2, -0.02], half: [1.04, 1.2, 1.5] },
    left_torso: { frame: "torso", center: [-1.68, 8.03, 0.75], half: [0.64, 1.42, 1.71] },
    right_torso: { frame: "torso", center: [1.4, 8.24, 0.63], half: [0.36, 1.5, 1.88] },
    left_arm: { frame: "torso", center: [-3.15, 7, -0.4], half: [0.84, 1.94, 2.19] },
    right_arm: { frame: "torso", center: [3.07, 7.68, -1.46], half: [1.31, 1.58, 3.15] },
    head: { frame: "torso", center: [-0.17, 9.04, -0.54], half: [0.71, 0.63, 0.8] },
  },
  mounts: [
    { weapon: "beam_cannon", zone: "right_arm", muzzle: [3.36, 7.01, -4.68] },
    { weapon: "autocannon", zone: "left_arm", muzzle: [-2.87, 5.08, -2.53] },
    { weapon: "autocannon", zone: "left_torso", muzzle: [-0.94, 7.49, -1.56] },
    { weapon: "missile_rack", zone: "right_torso", muzzle: [1.25, 9.46, 1.25] },
    { weapon: "missile_rack", zone: "left_torso", muzzle: [-1.35, 9.36, 1.25] },
    { weapon: "scattergun", zone: "center_torso", muzzle: [0, 7.07, -1.46] },
  ],
};

/** Kraken (assault). */
export const KRAKEN: MechDef = {
  id: "kraken",
  name: "Kraken",
  weightClass: "assault",
  tons: 95,
  maxTonnage: 100,
  topSpeed: 50 * KMH_TO_MS,
  accelTime: 6,
  legTurnRate: 40 * DEG,
  torsoTwistRate: 40 * DEG * TORSO_TWIST_RATE_FACTOR,
  torsoTwistLimit: TORSO_TWIST_LIMIT,
  torsoPitchLimit: TORSO_PITCH_LIMIT,
  armorTotal: 360,
  heatSinks: 16,
  jumpJets: false,
  radius: 3.6,
  // Measured on the authored model (scripts/suit-split prints these); the coded suit is its fallback.
  eye: [0, 9.67, -1.71],
  zones: {
    left_leg: { frame: "legs", center: [-2.03, 3.26, -0.49], half: [1.32, 3.25, 2.15] },
    right_leg: { frame: "legs", center: [2.2, 3.29, -0.57], half: [1.45, 3.24, 2.33] },
    center_torso: { frame: "torso", center: [0, 7.54, -0.48], half: [1.03, 1.68, 1.5] },
    left_torso: { frame: "torso", center: [-2.1, 8.98, 0.51], half: [1.08, 2.26, 1.78] },
    right_torso: { frame: "torso", center: [1.37, 8.22, 0.45], half: [0.35, 1.74, 1.99] },
    left_arm: { frame: "torso", center: [-3.28, 7.53, -0.6], half: [0.6, 2.2, 1.94] },
    right_arm: { frame: "torso", center: [2.96, 7.85, -2.58], half: [1.24, 1.92, 3.87] },
    head: { frame: "torso", center: [-0.01, 9.7, -0.99], half: [0.49, 0.48, 0.71] },
  },
  mounts: [
    { weapon: "beam_cannon", zone: "left_arm", muzzle: [-2.94, 5.43, -2.7] },
    { weapon: "beam_cannon", zone: "right_arm", muzzle: [3.51, 7.03, -6.38] },
    { weapon: "autocannon", zone: "left_torso", muzzle: [-1.14, 8.07, -1.82] },
    { weapon: "autocannon", zone: "right_torso", muzzle: [1.14, 8.07, -1.82] },
    { weapon: "missile_rack", zone: "left_torso", muzzle: [-2.17, 10.52, -1.25] },
    { weapon: "missile_rack", zone: "right_torso", muzzle: [1.14, 9.95, -0.34] },
    { weapon: "scattergun", zone: "center_torso", muzzle: [0, 6.7, -1.71] },
  ],
};

/** The suit ladder, lightest first (game-design.md › Progression). */
export const MECH_LADDER = ["gull", "corsair", "breakwater", "kraken"] as const;
export type MechId = (typeof MECH_LADDER)[number];

export const MECHS: Record<string, MechDef> = {
  gull: GULL,
  corsair: CORSAIR,
  breakwater: BREAKWATER,
  kraken: KRAKEN,
};

export function getMechDef(id: string): MechDef {
  const def = MECHS[id];
  if (!def) throw new Error(`Unknown mech: ${id}`);
  return def;
}
