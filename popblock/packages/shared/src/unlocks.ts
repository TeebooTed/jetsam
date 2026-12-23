// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  UNLOCK_DAILY_DAYS,
  UNLOCK_FOLD_LINES,
  UNLOCK_HOT_STREAK,
  UNLOCK_SPEED_MS,
  UNLOCK_SPEED_POINTS,
} from "./constants";
import type { Game, PlaceResult } from "./game";
import type { ThemeId } from "./themes";

/**
 * Look unlocks (achievements). Each is checked from the run itself, so the server can confirm it
 * when it replays the run (step 4) before signing the unlock into the player's pod (step 5).
 */

export type UnlockId = "first_board_clear" | "big_fold" | "speed_5000" | "hot_streak" | "daily_7";

export interface Unlock {
  id: UnlockId;
  look: ThemeId;
  title: string;
  /** How to earn it, shown on the locked look. */
  how: string;
}

export const UNLOCKS: readonly Unlock[] = [
  {
    id: "first_board_clear",
    look: "starfield",
    title: "Into the void",
    how: "Clear the whole board",
  },
  {
    id: "big_fold",
    look: "origami",
    title: "Perfect fold",
    how: `Clear ${UNLOCK_FOLD_LINES} or more lines with one piece`,
  },
  {
    id: "speed_5000",
    look: "pixel-retro",
    title: "High score rush",
    how: `Reach ${UNLOCK_SPEED_POINTS.toLocaleString("en-US")} points in under ${UNLOCK_SPEED_MS / 1000} seconds`,
  },
  {
    id: "hot_streak",
    look: "lava-flow",
    title: "Hot streak",
    how: `Clear lines with ${UNLOCK_HOT_STREAK} placements in a row`,
  },
  {
    id: "daily_7",
    look: "tidepool",
    title: "Regular at the shore",
    how: `Play the Daily Dash on ${UNLOCK_DAILY_DAYS} different days`,
  },
];

export const unlockForLook = (look: ThemeId) => UNLOCKS.find((u) => u.look === look);

/**
 * The unlocks one placement earned. `elapsedMs` is the time since the run started when the move
 * was made (the device's clock for now; the server's clock in ranked runs from step 4).
 */
export function unlocksHit(
  before: Game,
  r: PlaceResult,
  after: Game,
  elapsedMs: number,
): UnlockId[] {
  const out: UnlockId[] = [];
  const lines = r.rows.length + r.cols.length;
  if (r.boardClear) out.push("first_board_clear");
  if (lines >= UNLOCK_FOLD_LINES) out.push("big_fold");
  if (
    before.score < UNLOCK_SPEED_POINTS &&
    after.score >= UNLOCK_SPEED_POINTS &&
    elapsedMs < UNLOCK_SPEED_MS
  )
    out.push("speed_5000");
  if (after.streak >= UNLOCK_HOT_STREAK) out.push("hot_streak");
  return out;
}

/** The Daily Dash days played (e.g. "2026-11-27"): Tidepool once there are enough different ones. */
export function dailyUnlocked(days: readonly string[]): boolean {
  return new Set(days).size >= UNLOCK_DAILY_DAYS;
}
