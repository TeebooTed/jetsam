// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  BOARD_SIZE,
  fits,
  newGame,
  place,
  plausible,
  verifyRun,
  type Game,
  type Move,
} from "../src";

const N = BOARD_SIZE;
/** A legal run: a simple bot that prefers moves that clear lines. */
function play(seed: number, maxMoves = 400): { moves: Move[]; game: Game } {
  let g = newGame(seed);
  const moves: Move[] = [];
  while (!g.over && moves.length < maxMoves) {
    let best: { m: Move; s: number } | null = null;
    for (let slot = 0; slot < 3; slot++) {
      const p = g.tray[slot];
      if (p === null || p === undefined) continue;
      for (let row = 0; row < N; row++)
        for (let col = 0; col < N; col++) {
          if (!fits(g.board, p, row, col)) continue;
          const r = place(g, { slot, row, col });
          if (!r.ok) continue;
          const s = r.result.points * 10 - row - col;
          if (!best || s > best.s) best = { m: { slot, row, col }, s };
        }
    }
    if (!best) break;
    const r = place(g, best.m);
    if (!r.ok) break;
    moves.push(best.m);
    g = r.game;
  }
  return { moves, game: g };
}
/** Human-paced times: about 1.2 s a move from a server clock that started at 5,000. */
const human = (n: number) => Array.from({ length: n }, (_, i) => 5000 + i * 1200 + (i % 3) * 90);

describe("verifying a ranked run", () => {
  it("a legal, human-paced run is ranked with the server's score and split times", () => {
    const { moves, game } = play(20261127);
    const times = human(moves.length);
    const r = verifyRun(20261127, moves, times);
    expect(r.ranked).toBe(true);
    expect(r.score).toBe(game.score);
    expect(r.over).toBe(game.over);
    expect(r.durationMs).toBe(times[times.length - 1]! - 5000);
    // Splits are measured from the first piece placed, on the server's clock.
    expect(r.splits.length).toBeGreaterThan(0);
    for (const s of r.splits)
      expect(s.ms % 1200 === 0 || s.ms % 1200 === 90 || s.ms % 1200 === 180).toBe(true);
    expect(r.splits.map((s) => s.points)).toEqual(
      [...r.splits.map((s) => s.points)].sort((a, b) => a - b),
    );
  });

  it("the same seed and moves always give the same result", () => {
    const { moves } = play(77);
    expect(verifyRun(77, moves, human(moves.length))).toEqual(
      verifyRun(77, moves, human(moves.length)),
    );
  });

  it("an illegal move (or moves made for a different seed) isn't ranked", () => {
    const { moves } = play(77);
    const forged = [...moves];
    forged[3] = { slot: 0, row: 99, col: 0 };
    expect(verifyRun(77, forged, human(forged.length))).toMatchObject({
      ranked: false,
      reason: "illegal_move",
      badMove: 3,
    });
    const other = verifyRun(78, moves, human(moves.length));
    expect(other.ranked).toBe(false);
    expect(other.reason).toBe("illegal_move");
  });

  it("missing, unordered or mismatched times aren't ranked", () => {
    const { moves } = play(5);
    expect(verifyRun(5, moves, human(moves.length - 1)).reason).toBe("bad_times");
    const t = human(moves.length);
    [t[2], t[3]] = [t[3]!, t[2]!];
    expect(verifyRun(5, moves, t).reason).toBe("bad_times");
    expect(verifyRun(5, [], []).reason).toBe("no_moves");
  });

  it("a bot playing legal moves faster than a human can drag isn't ranked", () => {
    const { moves } = play(9);
    const botTimes = moves.map((_, i) => 1000 + i * 40);
    const r = verifyRun(9, moves, botTimes);
    expect(r.ranked).toBe(false);
    expect(r.reason).toBe("too_fast");
    expect(r.score).toBeGreaterThan(0);
  });
});

describe("bot check", () => {
  it("a few quick moves are fine; many, or a fast typical pace, aren't", () => {
    const steady = Array.from({ length: 30 }, (_, i) => i * 700);
    expect(plausible(steady).ok).toBe(true);
    const fewQuick = [...steady];
    fewQuick[5] = fewQuick[4]! + 100;
    expect(plausible(fewQuick).ok).toBe(true);
    const manyQuick = Array.from({ length: 30 }, (_, i) => i * 700 + (i % 2 ? -600 : 0)).sort(
      (a, b) => a - b,
    );
    expect(plausible(manyQuick).ok).toBe(false);
    const brisk = Array.from({ length: 30 }, (_, i) => i * 200);
    expect(plausible(brisk).ok).toBe(false);
  });
});
