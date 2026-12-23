// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { getMechDef, type MechDef } from "../constants/mechs";
import { PLATING_ARMOR_PER_TON, WEAPON_WEIGHT } from "../constants/progression";
import type { WeaponId } from "../constants/weapons";

/** A suit as the player has built it: chassis, the weapon in each hardpoint, armor plating. */
export interface SuitConfig {
  chassis: string;
  /** Weapon per hardpoint, in the chassis' mount order; null = empty. */
  loadout: (WeaponId | null)[];
  /** Tons of added armor plating. */
  armorPlating: number;
}

export function baseConfig(chassis: string): SuitConfig {
  const def = getMechDef(chassis);
  return { chassis, loadout: def.mounts.map((m) => m.weapon), armorPlating: 0 };
}

/** Current weight: base weight, adjusted for weapon swaps, plus plating. */
export function configWeight(c: SuitConfig): number {
  const def = getMechDef(c.chassis);
  let w = def.tons + c.armorPlating;
  def.mounts.forEach((m, i) => {
    const now = c.loadout[i] ?? null;
    w += (now ? WEAPON_WEIGHT[now] : 0) - WEAPON_WEIGHT[m.weapon];
  });
  return w;
}

export function configArmorBonus(c: SuitConfig): number {
  return c.armorPlating * PLATING_ARMOR_PER_TON;
}

/** Top speed and acceleration multiplier: base weight ÷ current weight. */
export function weightSpeedFactor(def: MechDef, weight: number): number {
  return def.tons / weight;
}

export type ConfigError =
  | { code: "unknown_chassis" }
  | { code: "hardpoint_count"; expected: number; got: number }
  | { code: "negative_plating" }
  | { code: "fractional_plating" }
  | { code: "over_tonnage"; weight: number; max: number };

/** Check a config against its chassis: hardpoints, whole-ton plating, max tonnage. */
export function validateConfig(c: SuitConfig): ConfigError[] {
  let def: MechDef;
  try {
    def = getMechDef(c.chassis);
  } catch {
    return [{ code: "unknown_chassis" }];
  }
  const errors: ConfigError[] = [];
  if (c.loadout.length !== def.mounts.length)
    errors.push({ code: "hardpoint_count", expected: def.mounts.length, got: c.loadout.length });
  if (c.armorPlating < 0) errors.push({ code: "negative_plating" });
  if (!Number.isInteger(c.armorPlating)) errors.push({ code: "fractional_plating" });
  const weight = configWeight(c);
  if (weight > def.maxTonnage + 1e-9)
    errors.push({ code: "over_tonnage", weight, max: def.maxTonnage });
  return errors;
}
