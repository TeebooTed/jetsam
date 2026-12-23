// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  MAX_RUN_MOVES,
  PLAUSIBLE_MAX_FAST_MOVES,
  PLAUSIBLE_MIN_MEDIAN_MS,
  PLAUSIBLE_MIN_MOVE_MS,
  SPLIT_POINTS,
} from "./constants";
import { newGame, place, type Move } from "./game";
import { unlocksHit, type UnlockId } from "./unlocks";

/**
 * Checking a ranked run (docs/game-plan.md › How a leaderboard time is verified, steps 4–5).
 * The server calls this with the seed it dealt, the moves the device sent, and the time its own
 * clock stamped on each move. Pure: the times come in as numbers.
 */

export interface Split {
  points: number;
  /** Milliseconds from the first piece placed to the move that passed this total. */
  ms: number;
}

export type NotRankedReason =
  "no_moves" | "too_many_moves" | "illegal_move" | "bad_times" | "too_fast";

export interface RunResult {
  seed: number;
  score: number;
  moves: number;
  /** The game ended with no move left (otherwise the player stopped early). */
  over: boolean;
  splits: Split[];
  unlocks: UnlockId[];
  /** Milliseconds from the first piece placed to the last. */
  durationMs: number;
  ranked: boolean;
  reason?: NotRankedReason;
  /** For an illegal move: its index. */
  badMove?: number;
}

/** Bot check: are these move times humanly possible? */
export function plausible(times: readonly number[]): {
  ok: boolean;
  fastMoves: number;
  medianMs: number;
} {
  const gaps: number[] = [];
  for (let i = 1; i < times.length; i++) gaps.push(times[i]! - times[i - 1]!);
  const fastMoves = gaps.filter((g) => g < PLAUSIBLE_MIN_MOVE_MS).length;
  const sorted = [...gaps].sort((a, b) => a - b);
  const medianMs = sorted.length ? sorted[Math.floor(sorted.length / 2)]! : Infinity;
  // Too few moves to judge the typical pace: only the fast-move count applies.
  const ok =
    fastMoves <= PLAUSIBLE_MAX_FAST_MOVES &&
    (gaps.length < 10 || medianMs >= PLAUSIBLE_MIN_MEDIAN_MS);
  return { ok, fastMoves, medianMs };
}

/** Replay a timed run from its seed: score, split times and unlocks, and whether it can be ranked. */
export function verifyRun(
  seed: number,
  moves: readonly Move[],
  times: readonly number[],
): RunResult {
  const base = {
    seed,
    score: 0,
    moves: moves.length,
    over: false,
    splits: [],
    unlocks: [],
    durationMs: 0,
  };
  if (!moves.length) return { ...base, ranked: false, reason: "no_moves" };
  if (moves.length > MAX_RUN_MOVES) return { ...base, ranked: false, reason: "too_many_moves" };
  const badTimes =
    times.length !== moves.length ||
    times.some((t, i) => !Number.isFinite(t) || (i > 0 && t < times[i - 1]!));
  if (badTimes) return { ...base, ranked: false, reason: "bad_times" };

  const t0 = times[0]!;
  let g = newGame(seed);
  const splits: Split[] = [];
  const unlocks = new Set<UnlockId>();
  for (let i = 0; i < moves.length; i++) {
    const r = place(g, moves[i]!);
    if (!r.ok)
      return { ...base, score: g.score, ranked: false, reason: "illegal_move", badMove: i };
    const ms = times[i]! - t0;
    for (const p of SPLIT_POINTS)
      if (g.score < p && r.game.score >= p) splits.push({ points: p, ms });
    for (const u of unlocksHit(g, r.result, r.game, ms)) unlocks.add(u);
    g = r.game;
  }
  const result: RunResult = {
    ...base,
    score: g.score,
    over: g.over,
    splits,
    unlocks: [...unlocks],
    durationMs: times[times.length - 1]! - t0,
    ranked: true,
  };
  if (!plausible(times).ok) return { ...result, ranked: false, reason: "too_fast" };
  return result;
}
