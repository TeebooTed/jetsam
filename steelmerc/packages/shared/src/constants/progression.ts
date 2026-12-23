// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { WeaponId } from "./weapons";
import type { MechId } from "./mechs";

/** game-design.md › Progression. First-pass numbers. */

/** Weapon weight in tons, including its ammo. */
export const WEAPON_WEIGHT: Record<WeaponId, number> = {
  pulse_laser: 1,
  missile_rack: 3,
  scattergun: 3,
  autocannon: 4,
  beam_cannon: 5,
};

/** Commendation price of buying one weapon into the armory. */
export const WEAPON_PRICE: Record<WeaponId, number> = {
  pulse_laser: 20,
  missile_rack: 40,
  scattergun: 40,
  autocannon: 50,
  beam_cannon: 80,
};

/** Armor plating comes in 1-ton steps. */
export const PLATING_ARMOR_PER_TON = 16;
export const PLATING_PRICE_PER_TON = 15;

/** Suit prices; each suit requires owning the one before it on the ladder. */
export const MECH_PRICE: Record<MechId, number> = {
  gull: 0,
  corsair: 400,
  breakwater: 900,
  kraken: 1600,
};
export const STARTER_MECH: MechId = "gull";

/** Commendations awarded at match end (server-side, signed). */
export const COMMENDATIONS = {
  finish: 10,
  perKill: 4,
  survive: 5,
  win: 10,
} as const;

/** Survival counts as a win for commendations once this many waves are cleared. */
export const SURVIVAL_WIN_WAVES = 5;

/**
 * Achievements Steelmerc issues (jetsam:Achievement, readable by every Jetsam game). The codes are
 * stable forever once shipped (jetsam-platform.md): never rename or reuse one.
 */
export const ACHIEVEMENTS = {
  "first-match": "First deployment",
  "first-kill": "First kill",
  "first-win": "First victory",
  "held-the-line": "Held the line: cleared 5 Survival waves",
} as const;
export type AchievementCode = keyof typeof ACHIEVEMENTS;
