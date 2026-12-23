// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { randomInt, randomUUID } from "node:crypto";
import {
  MAX_RUN_MOVES,
  newGame,
  place,
  verifyRun,
  type Game,
  type Move,
  type RunResult,
} from "@popblock/shared";
import { periodFor, seedFor, type RankedMode } from "./seeds";

/** Classic runs go through the server too when the player is logged in (best scores and unlocks are signed only from checked runs). */
export type RunMode = RankedMode | "classic";

/**
 * Ranked runs in progress (steps 1–5 of the verification flow). A run lives in memory only and
 * is dropped when it ends, when its connection closes, or after RUN_IDLE_MS without a move.
 * Nothing about a player is kept: there's no identity here at all until step 5 (pods).
 */

export const RUN_IDLE_MS = 15 * 60_000;
export const MAX_RUNS = 5000;

interface Run {
  id: string;
  mode: RunMode;
  period: string;
  seed: number;
  game: Game;
  moves: Move[];
  /** The server's clock when each move arrived. */
  times: number[];
  lastSeen: number;
  owner: object;
}

export interface Started {
  runId: string;
  mode: RunMode;
  period: string;
  seed: number;
}

export interface Finished extends RunResult {
  runId: string;
  mode: RunMode;
  period: string;
}

export type MoveReply =
  | { ok: true; over: false }
  | { ok: true; over: true; result: Finished }
  | { ok: false; error: string; result?: Finished };

export class Runs {
  private runs = new Map<string, Run>();

  constructor(
    private secret: string,
    /** The server's clock, ms (monotonic). */
    private clock: () => number = () => performance.now(),
    /** Wall-clock date, for the day or week. */
    private today: () => Date = () => new Date(),
  ) {}

  get size(): number {
    return this.runs.size;
  }

  start(mode: RunMode, owner: object): Started | { error: string } {
    this.sweep();
    if (this.runs.size >= MAX_RUNS) return { error: "busy" };
    // Classic: a fresh random seed every run. Ranked: the day's or week's shared seed.
    const period = mode === "classic" ? "" : periodFor(mode, this.today());
    const seed = mode === "classic" ? randomInt(2 ** 32) : seedFor(this.secret, mode, period);
    const run: Run = {
      id: randomUUID(),
      mode,
      period,
      seed,
      game: newGame(seed),
      moves: [],
      times: [],
      lastSeen: this.clock(),
      owner,
    };
    this.runs.set(run.id, run);
    return { runId: run.id, mode, period, seed };
  }

  /** A move arrives: stamp it on the server's clock and check it at once. */
  move(runId: string, m: unknown, owner: object): MoveReply {
    const now = this.clock();
    const run = this.runs.get(runId);
    if (!run || run.owner !== owner) return { ok: false, error: "no_run" };
    const move = parseMove(m);
    if (!move) return { ok: false, error: "bad_move" };
    if (run.moves.length >= MAX_RUN_MOVES)
      return { ok: false, error: "too_many_moves", result: this.finish(run) };
    const r = place(run.game, move);
    run.moves.push(move);
    run.times.push(now);
    run.lastSeen = now;
    // An illegal move ends the run: the replay will say why, and it isn't ranked.
    if (!r.ok) return { ok: false, error: r.error, result: this.finish(run) };
    run.game = r.game;
    if (r.game.over) return { ok: true, over: true, result: this.finish(run) };
    return { ok: true, over: false };
  }

  /** The player stops early: check what they've played so far. */
  end(runId: string, owner: object): Finished | null {
    const run = this.runs.get(runId);
    if (!run || run.owner !== owner) return null;
    return this.finish(run);
  }

  /** A connection closed: drop its runs unchecked. */
  dropOwner(owner: object): void {
    for (const [id, r] of this.runs) if (r.owner === owner) this.runs.delete(id);
  }

  private finish(run: Run): Finished {
    this.runs.delete(run.id);
    // Steps 4–5: rebuild the whole run from the seed and moves with the shared rules.
    const result = verifyRun(run.seed, run.moves, run.times);
    // Classic runs are checked the same way but never ranked on a leaderboard.
    if (run.mode === "classic") result.ranked = false;
    return { ...result, runId: run.id, mode: run.mode, period: run.period };
  }

  private sweep(): void {
    const now = this.clock();
    for (const [id, r] of this.runs) if (now - r.lastSeen > RUN_IDLE_MS) this.runs.delete(id);
  }
}

function parseMove(m: unknown): Move | null {
  if (!m || typeof m !== "object") return null;
  const { slot, row, col } = m as Record<string, unknown>;
  const int = (v: unknown) => Number.isInteger(v) && Math.abs(v as number) < 100;
  if (!int(slot) || !int(row) || !int(col)) return null;
  return { slot: slot as number, row: row as number, col: col as number };
}
