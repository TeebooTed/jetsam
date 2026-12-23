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
  eye: [0, 8.6, -1.0],
  zones: {
    left_leg: { frame: "legs", center: [-1.3, 2.5, 0], half: [0.75, 2.5, 0.9] },
    right_leg: { frame: "legs", center: [1.3, 2.5, 0], half: [0.75, 2.5, 0.9] },
    center_torso: { frame: "torso", center: [0, 6.4, 0], half: [1.1, 1.4, 1.2] },
    left_torso: { frame: "torso", center: [-1.95, 6.3, 0.1], half: [0.85, 1.3, 1.1] },
    right_torso: { frame: "torso", center: [1.95, 6.3, 0.1], half: [0.85, 1.3, 1.1] },
    left_arm: { frame: "torso", center: [-3.35, 5.5, -0.3], half: [0.7, 1.9, 0.9] },
    right_arm: { frame: "torso", center: [3.35, 5.6, -1.1], half: [0.65, 1.8, 1.6] },
    head: { frame: "torso", center: [0, 8.4, -0.4], half: [0.75, 0.6, 0.75] },
  },
  mounts: [
    // Muzzles sit at the barrel tips of the Corsair suit model (client render/suits/corsair.ts).
    { weapon: "pulse_laser", zone: "left_arm", muzzle: [-3.95, 5.0, -1.5] },
    { weapon: "pulse_laser", zone: "right_arm", muzzle: [3.35, 4.3, -4.1] },
    { weapon: "autocannon", zone: "right_torso", muzzle: [1.95, 6.95, -3.3] },
    { weapon: "missile_rack", zone: "left_torso", muzzle: [-1.95, 8.2, -0.95] },
  ],
};

type V3 = readonly [number, number, number];
const sc = (v: V3, k: number): V3 => [v[0] * k, v[1] * k, v[2] * k];

/**
 * Hit boxes, eye and muzzles for the other suits are measured on their models in build units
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

/** Breakwater (heavy): render scale 1.12. */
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
  ...scaled(
    1.12,
    [0, 8.2, -1.3],
    {
      left_leg: { frame: "legs", center: [-1.45, 2.35, 0], half: [0.8, 2.35, 1.0] },
      right_leg: { frame: "legs", center: [1.45, 2.35, 0], half: [0.8, 2.35, 1.0] },
      center_torso: { frame: "torso", center: [0, 6.3, 0.1], half: [1.4, 1.45, 1.25] },
      left_torso: { frame: "torso", center: [-2.15, 6.95, 0.15], half: [0.8, 2.0, 1.1] },
      right_torso: { frame: "torso", center: [2.15, 6.95, 0.15], half: [0.8, 2.0, 1.1] },
      left_arm: { frame: "torso", center: [-3.55, 5.85, -0.6], half: [0.8, 1.95, 1.3] },
      right_arm: { frame: "torso", center: [3.55, 5.85, -0.8], half: [0.8, 1.95, 1.6] },
      head: { frame: "torso", center: [0, 8.2, -0.55], half: [0.7, 0.6, 0.75] },
    },
    [
      { weapon: "beam_cannon", zone: "right_arm", muzzle: [3.55, 4.55, -4.44] },
      { weapon: "autocannon", zone: "left_arm", muzzle: [-3.55, 4.54, -4.0] },
      { weapon: "autocannon", zone: "left_torso", muzzle: [-2.15, 5.7, -3.45] },
      { weapon: "missile_rack", zone: "right_torso", muzzle: [2.0, 8.25, -0.55] },
      { weapon: "missile_rack", zone: "left_torso", muzzle: [-2.0, 8.25, -0.55] },
      { weapon: "scattergun", zone: "center_torso", muzzle: [0, 5.6, -2.8] },
    ],
  ),
};

/** Kraken (assault): render scale 1.22. */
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
  ...scaled(
    1.22,
    [0, 8.05, -1.3],
    {
      left_leg: { frame: "legs", center: [-1.55, 2.3, 0], half: [0.9, 2.3, 1.1] },
      right_leg: { frame: "legs", center: [1.55, 2.3, 0], half: [0.9, 2.3, 1.1] },
      center_torso: { frame: "torso", center: [0, 6.4, 0.15], half: [1.5, 1.5, 1.3] },
      left_torso: { frame: "torso", center: [-2.35, 7.2, 0.2], half: [0.95, 2.3, 1.15] },
      right_torso: { frame: "torso", center: [2.35, 6.9, 0.2], half: [0.95, 2.0, 1.15] },
      left_arm: { frame: "torso", center: [-4.0, 5.5, -0.4], half: [0.95, 2.4, 1.3] },
      right_arm: { frame: "torso", center: [4.0, 5.75, -1.8], half: [0.95, 2.3, 2.6] },
      head: { frame: "torso", center: [0, 8.1, -0.6], half: [0.6, 0.45, 0.65] },
    },
    [
      { weapon: "beam_cannon", zone: "left_arm", muzzle: [-4.75, 4.53, -1.67] },
      { weapon: "beam_cannon", zone: "right_arm", muzzle: [4.0, 4.24, -5.83] },
      { weapon: "autocannon", zone: "left_torso", muzzle: [-2.35, 5.65, -3.66] },
      { weapon: "autocannon", zone: "right_torso", muzzle: [2.35, 5.65, -3.66] },
      { weapon: "missile_rack", zone: "left_torso", muzzle: [-2.3, 8.55, -0.5] },
      { weapon: "missile_rack", zone: "right_torso", muzzle: [2.3, 8.1, -0.4] },
      { weapon: "scattergun", zone: "center_torso", muzzle: [0, 5.55, -3.05] },
    ],
  ),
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
