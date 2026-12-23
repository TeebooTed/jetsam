// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** Daily challenges and pilot levels (game-design.md › Progression). First-pass numbers. */
export type DailyKind = "matches" | "kills" | "wins" | "survivals" | "waves";
export interface DailyDef {
  kind: DailyKind;
  goal: number;
  /** Commendations when finished. */
  reward: number;
  text: string;
}
/** Each day draws DAILY_COUNT of these, never two of one kind. */
export const DAILY_POOL: readonly DailyDef[] = [
  { kind: "matches", goal: 2, reward: 15, text: "Finish 2 online matches" },
  { kind: "matches", goal: 4, reward: 30, text: "Finish 4 online matches" },
  { kind: "kills", goal: 5, reward: 15, text: "Destroy 5 suits" },
  { kind: "kills", goal: 12, reward: 30, text: "Destroy 12 suits" },
  { kind: "wins", goal: 1, reward: 20, text: "Win a match" },
  { kind: "wins", goal: 2, reward: 35, text: "Win 2 matches" },
  { kind: "survivals", goal: 2, reward: 20, text: "Be standing at the end of 2 matches" },
  { kind: "waves", goal: 4, reward: 20, text: "Clear 4 Survival waves" },
];
export const DAILY_COUNT = 3;

/** Pilot experience, worked out from the service record, so nothing extra is saved. */
export const PILOT_XP = { match: 20, win: 30, kill: 5 } as const;
/** Experience from level n to n + 1: LEVEL_BASE + LEVEL_STEP × (n − 1). */
export const LEVEL_BASE = 60;
export const LEVEL_STEP = 20;
/** Rank title from this level up. */
export const PILOT_RANKS: readonly [level: number, title: string][] = [
  [1, "Cadet"],
  [3, "Pilot"],
  [6, "Lead"],
  [10, "Veteran"],
  [15, "Captain"],
  [22, "Commodore"],
];
