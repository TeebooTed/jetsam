// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { MechId } from "../constants/mechs";
import type { Emblem, Pattern } from "../constants/paint";
import type { WeaponId } from "../constants/weapons";

/** One paint scheme (jetsam-platform.md save example). */
export interface PaintScheme {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  pattern: Pattern;
  callsign: string;
  emblem: Emblem;
}

export interface OwnedMech {
  /** Tons of armor plating. */
  armorPlating: number;
  /** Weapon per hardpoint (chassis mount order); null = empty. */
  loadout: (WeaponId | null)[];
  activeScheme: number;
  schemes: PaintScheme[];
}

/** Steelmerc's game-specific save payload (game-design.md › Progression › Save data). */
export interface SavePayload {
  commendations: number;
  hangar: {
    activeMech: MechId;
    mechs: Partial<Record<MechId, OwnedMech>>;
  };
  armory: Partial<Record<WeaponId, number>>;
  record: { matches: number; wins: number; kills: number; deaths: number };
  /** Progress on one UTC day's challenges (absent before the first counted match). */
  daily?: { day: string; progress: number[] };
  unlocks: { patterns: Pattern[]; emblems: Emblem[] };
}
