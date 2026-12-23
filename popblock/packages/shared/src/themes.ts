// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  BOARD_SIZE,
  STARTER_THEMES,
  THEME_BIG_CLEAR_LINES,
  THEME_COMBO_STEPS,
  THEME_COMEBACK_FILL,
  THEME_IDS,
  THEME_SCORE_STEP,
} from "./constants";
import type { Game, PlaceResult } from "./game";
import { nextRandom } from "./rng";

/**
 * Look changes (docs/game-plan.md › Themes): which milestones a placement hit, and the random
 * pick of the next look. The pick uses its own generator, seeded from the run's seed but separate
 * from the pieces, so looks never affect what's dealt.
 */

export type ThemeId = (typeof THEME_IDS)[number];
export type Milestone = "combo" | "score" | "big_clear" | "board_clear" | "comeback";

export const STARTER_THEME_IDS: readonly ThemeId[] = THEME_IDS.slice(0, STARTER_THEMES);

/** The milestones one placement hit (empty for most placements). */
export function milestonesHit(before: Game, r: PlaceResult, after: Game): Milestone[] {
  const out: Milestone[] = [];
  const lines = r.rows.length + r.cols.length;
  if (THEME_COMBO_STEPS.some((s) => before.streak < s && after.streak >= s)) out.push("combo");
  if (Math.floor(after.score / THEME_SCORE_STEP) > Math.floor(before.score / THEME_SCORE_STEP))
    out.push("score");
  if (lines >= THEME_BIG_CLEAR_LINES) out.push("big_clear");
  if (r.boardClear) out.push("board_clear");
  if (lines > 0) {
    const filled = before.board.filter((v) => v !== 0).length + r.cells.length;
    if (filled / (BOARD_SIZE * BOARD_SIZE) > THEME_COMEBACK_FILL) out.push("comeback");
  }
  return out;
}

/** The look generator's first state for a run: separate from the piece generator's. */
export function themeSeed(runSeed: number): number {
  return (runSeed ^ 0x9e3779b9) >>> 0;
}

/**
 * Pick the next look at random from the unlocked ones, never the current one.
 * Returns null (and the same state) when there's nothing else to switch to.
 */
export function rollTheme(
  state: number,
  current: ThemeId,
  unlocked: readonly ThemeId[],
): { theme: ThemeId | null; state: number } {
  const choices = unlocked.filter((t) => t !== current);
  if (!choices.length) return { theme: null, state };
  const [v, s] = nextRandom(state);
  return { theme: choices[Math.floor(v * choices.length)]!, state: s };
}
