// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

export const ZONE_IDS = [
  "head",
  "center_torso",
  "left_torso",
  "right_torso",
  "left_arm",
  "right_arm",
  "left_leg",
  "right_leg",
] as const;
export type ZoneId = (typeof ZONE_IDS)[number];

/** Share of the mech's total armor for each zone (game-design.md › Damage). */
export const ZONE_ARMOR_SHARE: Record<ZoneId, number> = {
  head: 0.06,
  center_torso: 0.22,
  left_torso: 0.14,
  right_torso: 0.14,
  left_arm: 0.1,
  right_arm: 0.1,
  left_leg: 0.12,
  right_leg: 0.12,
};

/** Internal structure = this fraction of the zone's armor. */
export const STRUCTURE_PER_ARMOR = 0.5;

/** Losing a side torso also destroys the arm on that side. */
export const ZONE_CARRIES: Partial<Record<ZoneId, ZoneId>> = {
  left_torso: "left_arm",
  right_torso: "right_arm",
};

/** Losing any of these destroys the mech. */
export const FATAL_ZONES: readonly ZoneId[] = ["head", "center_torso"];

export const LEG_ZONES: readonly ZoneId[] = ["left_leg", "right_leg"];

/** Top-speed multiplier with one leg lost. Both legs lost: the mech can only twist its torso. */
export const ONE_LEG_SPEED_FACTOR = 0.5;
