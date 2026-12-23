// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** All scoring and tuning numbers (docs/game-plan.md › Core rules: first-pass values to tune). */

export const BOARD_SIZE = 8;
/** Pieces dealt per round. */
export const TRAY_SIZE = 3;

/** Points per cell of a placed piece. */
export const POINTS_PER_CELL = 1;
/** Points for clearing n lines with one placement (n = 1, 2, 3). */
export const LINE_POINTS = [0, 100, 300, 600] as const;
/** Four or more lines: this, plus LINE_POINTS_EXTRA for each line past four. */
export const LINE_POINTS_FOUR = 1000;
export const LINE_POINTS_EXTRA = 500;
/** Combo: line points × (1 + COMBO_STEP × (streak − 1)), at most COMBO_MAX. */
export const COMBO_STEP = 0.5;
export const COMBO_MAX = 5;
/** The combo resets after this many placements in a row without a clear. */
export const COMBO_GRACE = 3;
/** Emptying the whole board. */
export const BOARD_CLEAR_BONUS = 2000;

/** Leaderboard split totals: the time to reach each is tracked (docs/game-plan.md › Leaderboard tracks). */
export const SPLIT_POINTS = [1000, 5000, 10000, 25000] as const;

/** A run's level: 1 + one per this many points. Shown in the HUD; it sets the deal's fit bias. */
export const LEVEL_POINTS = 1000;
/**
 * Fit bias: the chance that a dealt piece with nowhere to go is swapped for one that fits, so
 * early levels deal playable pieces. Starts at FIT_BIAS_START at level 1, drops FIT_BIAS_STEP per level, and is
 * gone by level 9 (8,000 points); from there dealing is uniform.
 */
export const FIT_BIAS_START = 0.9;
export const FIT_BIAS_STEP = 0.1125;

/** Themes (docs/game-plan.md › Themes). The first STARTER_THEMES are unlocked from the start. */
export const THEME_IDS = [
  "sea-glass",
  "coral-reef",
  "neon-arcade",
  "driftwood",
  "candy-shop",
  "lava-flow",
  "pixel-retro",
  "starfield",
  "origami",
  "tidepool",
] as const;
export const STARTER_THEMES = 5;
/** Look-change milestones: the combo reaching these, */
export const THEME_COMBO_STEPS = [3, 6, 10] as const;
/** every this many points, */
export const THEME_SCORE_STEP = 2500;
/** this many lines with one piece, */
export const THEME_BIG_CLEAR_LINES = 3;
/** or a clear when the board was fuller than this (counting the piece just placed). */
export const THEME_COMEBACK_FILL = 0.75;
/** At most one look change per this many seconds (the client's clock; looks never affect play). */
export const THEME_COOLDOWN_S = 15;

/** Look unlocks (achievements). Starfield: the first board clear. */
/** Origami: this many lines with one piece. */
export const UNLOCK_FOLD_LINES = 4;
/** Lava Flow: this many clearing placements in a row (the combo counter). */
export const UNLOCK_HOT_STREAK = 10;
/** Pixel Retro: this many points within UNLOCK_SPEED_MS of the run's start. */
export const UNLOCK_SPEED_POINTS = 5000;
export const UNLOCK_SPEED_MS = 60_000;
/** Tidepool: the Daily Dash played on this many different days. */
export const UNLOCK_DAILY_DAYS = 7;

/**
 * Bot check for ranked runs (moves are timed by the server). A human drag takes a few hundred
 * milliseconds, so a run is held back from ranking when more than PLAUSIBLE_MAX_FAST_MOVES moves
 * come less than PLAUSIBLE_MIN_MOVE_MS after the one before, or the typical gap between moves
 * is under PLAUSIBLE_MIN_MEDIAN_MS. First-pass values to tune against real play.
 */
export const PLAUSIBLE_MIN_MOVE_MS = 150;
export const PLAUSIBLE_MAX_FAST_MOVES = 3;
export const PLAUSIBLE_MIN_MEDIAN_MS = 250;
/** Most moves the server accepts in one ranked run (a long run is a few hundred). */
export const MAX_RUN_MOVES = 3000;

/** Checked runs kept in the save's history (per player, newest first). */
export const SAVE_HISTORY = 30;
/** Daily Dash days remembered in the save (enough for the Tidepool unlock and a streak view). */
export const SAVE_DAILY_DAYS = 60;
