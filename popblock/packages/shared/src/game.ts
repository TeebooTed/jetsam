// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  BOARD_CLEAR_BONUS,
  BOARD_SIZE,
  COMBO_GRACE,
  COMBO_MAX,
  COMBO_STEP,
  FIT_BIAS_START,
  FIT_BIAS_STEP,
  LEVEL_POINTS,
  LINE_POINTS,
  LINE_POINTS_EXTRA,
  LINE_POINTS_FOUR,
  POINTS_PER_CELL,
  TRAY_SIZE,
} from "./constants";
import { PIECES, type PieceIndex } from "./pieces";
import { nextRandom } from "./rng";

/**
 * The rules (docs/game-plan.md › Core rules). A game is plain data; `place` returns a new game
 * and what happened. Deterministic: the same seed and moves always give the same game, which is
 * what lets the server replay ranked runs.
 */

export interface Game {
  seed: number;
  /** The piece generator's state (advances with each piece dealt). */
  rng: number;
  /** Row-major cells: 0 = empty, else 1 + the index of the piece that filled it. */
  board: number[];
  /** The tray: piece indexes, or null once placed. */
  tray: (PieceIndex | null)[];
  score: number;
  /** Consecutive placements that cleared at least one line (the combo). */
  streak: number;
  /** Placements in a row without a clear (the combo resets at COMBO_GRACE). */
  misses: number;
  /** Placements made. */
  moves: number;
  over: boolean;
}

export interface Move {
  /** Tray slot, 0..TRAY_SIZE−1. */
  slot: number;
  /** Board cell for the piece's top-left offset. */
  row: number;
  col: number;
}

export interface PlaceResult {
  /** Board indexes the piece filled. */
  cells: number[];
  rows: number[];
  cols: number[];
  /** Board indexes cleared (rows and columns together). */
  cleared: number[];
  placePoints: number;
  linePoints: number;
  multiplier: number;
  boardClear: boolean;
  points: number;
  streak: number;
  /** A new tray was dealt after this placement. */
  dealt: boolean;
  over: boolean;
}

const N = BOARD_SIZE;
const at = (row: number, col: number) => row * N + col;

/** The run's level from its score: 1, then one more per LEVEL_POINTS. */
export function levelFor(score: number): number {
  return 1 + Math.floor(score / LEVEL_POINTS);
}

/** The chance a piece with nowhere to go is redrawn at this level (0 once the bias has faded). */
export function fitBias(level: number): number {
  return Math.max(0, FIT_BIAS_START - FIT_BIAS_STEP * (level - 1));
}

function draw(g: Game): number {
  const [v, s] = nextRandom(g.rng);
  g.rng = s;
  return v;
}

/** Does this piece fit anywhere on the board? */
export function fitsAnywhere(board: readonly number[], piece: PieceIndex): boolean {
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (fits(board, piece, r, c)) return true;
  return false;
}

/**
 * Deal three pieces. Each is drawn uniformly. While the fit bias is on, a piece that can't go
 * anywhere on the current board is, with the bias's chance, swapped for one picked uniformly
 * from the pieces that do fit. Every roll comes from the seeded generator, so replays stay exact.
 */
function deal(g: Game): void {
  const bias = fitBias(levelFor(g.score));
  const fitting = bias > 0 ? PIECES.map((_, p) => p).filter((p) => fitsAnywhere(g.board, p)) : [];
  for (let i = 0; i < TRAY_SIZE; i++) {
    let p = Math.floor(draw(g) * PIECES.length);
    if (bias > 0 && fitting.length && !fitting.includes(p)) {
      const roll = draw(g);
      if (roll < bias) p = fitting[Math.floor(draw(g) * fitting.length)]!;
    }
    g.tray[i] = p;
  }
}

export function newGame(seed: number): Game {
  const g: Game = {
    seed: seed >>> 0,
    rng: seed >>> 0,
    board: new Array(N * N).fill(0),
    tray: new Array(TRAY_SIZE).fill(null),
    score: 0,
    streak: 0,
    misses: 0,
    moves: 0,
    over: false,
  };
  deal(g);
  g.over = !anyFits(g);
  return g;
}

/** Can this piece go with its top-left at (row, col)? */
export function fits(
  board: readonly number[],
  piece: PieceIndex,
  row: number,
  col: number,
): boolean {
  for (const [dr, dc] of PIECES[piece]!.cells) {
    const r = row + dr;
    const c = col + dc;
    if (r < 0 || c < 0 || r >= N || c >= N || board[at(r, c)] !== 0) return false;
  }
  return true;
}

/** Does any remaining tray piece fit anywhere? */
export function anyFits(g: Game): boolean {
  return g.tray.some((p) => p !== null && fitsAnywhere(g.board, p));
}

/** Points for clearing `n` lines with one placement, before the combo. */
export function linePoints(n: number): number {
  if (n <= 0) return 0;
  if (n < 4) return LINE_POINTS[n]!;
  return LINE_POINTS_FOUR + (n - 4) * LINE_POINTS_EXTRA;
}

export function comboMultiplier(streak: number): number {
  return streak <= 0 ? 1 : Math.min(COMBO_MAX, 1 + COMBO_STEP * (streak - 1));
}

export type PlaceError = "over" | "bad_slot" | "empty_slot" | "blocked";

/** Make a move. Returns the new game and what happened, or why the move isn't allowed. */
export function place(
  game: Game,
  move: Move,
): { ok: true; game: Game; result: PlaceResult } | { ok: false; error: PlaceError } {
  if (game.over) return { ok: false, error: "over" };
  if (!Number.isInteger(move.slot) || move.slot < 0 || move.slot >= TRAY_SIZE)
    return { ok: false, error: "bad_slot" };
  const piece = game.tray[move.slot];
  if (piece === null || piece === undefined) return { ok: false, error: "empty_slot" };
  if (!fits(game.board, piece, move.row, move.col)) return { ok: false, error: "blocked" };

  const g: Game = { ...game, board: [...game.board], tray: [...game.tray] };
  const cells = PIECES[piece]!.cells.map(([dr, dc]) => at(move.row + dr, move.col + dc));
  for (const i of cells) g.board[i] = piece + 1;
  g.tray[move.slot] = null;
  g.moves += 1;

  // Full rows and columns clear together.
  const rows: number[] = [];
  const cols: number[] = [];
  for (let r = 0; r < N; r++) {
    let full = true;
    for (let c = 0; c < N && full; c++) full = g.board[at(r, c)] !== 0;
    if (full) rows.push(r);
  }
  for (let c = 0; c < N; c++) {
    let full = true;
    for (let r = 0; r < N && full; r++) full = g.board[at(r, c)] !== 0;
    if (full) cols.push(c);
  }
  const clearedSet = new Set<number>();
  for (const r of rows) for (let c = 0; c < N; c++) clearedSet.add(at(r, c));
  for (const c of cols) for (let r = 0; r < N; r++) clearedSet.add(at(r, c));
  for (const i of clearedSet) g.board[i] = 0;
  const lines = rows.length + cols.length;

  // Combo: grows with each clearing placement; resets after COMBO_GRACE placements without one.
  if (lines > 0) {
    g.streak += 1;
    g.misses = 0;
  } else {
    g.misses += 1;
    if (g.misses >= COMBO_GRACE) g.streak = 0;
  }
  const multiplier = lines > 0 ? comboMultiplier(g.streak) : 1;
  const placePoints = cells.length * POINTS_PER_CELL;
  const lp = Math.round(linePoints(lines) * multiplier);
  const boardClear = lines > 0 && g.board.every((v) => v === 0);
  // The board-clear bonus is multiplied by the combo too (owner, 2026-11-27).
  const bonus = boardClear ? Math.round(BOARD_CLEAR_BONUS * multiplier) : 0;
  const points = placePoints + lp + bonus;
  g.score += points;

  // All three placed: deal three more.
  const dealt = g.tray.every((p) => p === null);
  if (dealt) deal(g);
  g.over = !anyFits(g);

  return {
    ok: true,
    game: g,
    result: {
      cells,
      rows,
      cols,
      cleared: [...clearedSet],
      placePoints,
      linePoints: lp,
      multiplier,
      boardClear,
      points,
      streak: g.streak,
      dealt,
      over: g.over,
    },
  };
}

/** Replay a run from its seed and moves (the server's check). Stops at the first illegal move. */
export function replay(
  seed: number,
  moves: readonly Move[],
): { game: Game; valid: boolean; badMove: number | null } {
  let g = newGame(seed);
  for (let i = 0; i < moves.length; i++) {
    const r = place(g, moves[i]!);
    if (!r.ok) return { game: g, valid: false, badMove: i };
    g = r.game;
  }
  return { game: g, valid: true, badMove: null };
}
