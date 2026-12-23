// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  PIECES,
  STARTER_THEME_IDS,
  THEME_IDS,
  UNLOCKS,
  dailyUnlocked,
  newGame,
  place,
  unlocksHit,
  type Game,
} from "../src";

const N = 8;
const id = (name: string) => PIECES.findIndex((p) => p.id === name);
function setup(rows: string[], tray: string[], extra: Partial<Game> = {}): Game {
  const g = newGame(3);
  g.board = new Array(N * N).fill(0);
  rows.forEach((r, y) => [...r].forEach((ch, x) => (g.board[y * N + x] = ch === "#" ? 1 : 0)));
  g.tray = tray.map(id);
  g.over = false;
  return { ...g, ...extra };
}
function hit(g: Game, slot: number, row: number, col: number, ms = 999_999) {
  const r = place(g, { slot, row, col });
  if (!r.ok) throw new Error(r.error);
  return unlocksHit(g, r.result, r.game, ms);
}

describe("look unlocks", () => {
  it("one unlock for each of the five locked looks", () => {
    const locked = THEME_IDS.filter((t) => !STARTER_THEME_IDS.includes(t));
    expect(UNLOCKS.map((u) => u.look).sort()).toEqual([...locked].sort());
  });

  it("Starfield: the first board clear", () => {
    expect(hit(setup(["#######."], ["dot", "dot", "dot"]), 0, 0, 7)).toEqual(["first_board_clear"]);
    expect(hit(setup(["#######.", "#......."], ["dot", "dot", "dot"]), 0, 0, 7)).toEqual([]);
  });

  it("Origami: 4 or more lines with one piece", () => {
    // Rows 0–3 full but for column 7; a v4 there clears 4 rows (and a few stray blocks stay).
    const rows = ["#######.", "#######.", "#######.", "#######.", "#......."];
    expect(hit(setup(rows, ["v4", "dot", "dot"]), 0, 0, 7)).toEqual(["big_fold"]);
    expect(hit(setup(rows.slice(1), ["v3", "dot", "dot"]), 0, 0, 7)).toEqual([]);
  });

  it("Pixel Retro: 5,000 points in under 60 seconds", () => {
    const g = setup([], ["dot", "dot", "dot"], { score: 4999 });
    expect(hit(g, 0, 4, 4, 59_000)).toEqual(["speed_5000"]);
    expect(hit(g, 0, 4, 4, 60_000)).toEqual([]);
    expect(hit(setup([], ["dot", "dot", "dot"], { score: 5000 }), 0, 4, 4, 1000)).toEqual([]);
  });

  it("Lava Flow: 10 clearing placements in a row", () => {
    const row = ["#######.", "#......."];
    expect(hit(setup(row, ["dot", "dot", "dot"], { streak: 9 }), 0, 0, 7)).toEqual(["hot_streak"]);
    expect(hit(setup(row, ["dot", "dot", "dot"], { streak: 8 }), 0, 0, 7)).toEqual([]);
  });

  it("Tidepool: the Daily Dash on 7 different days", () => {
    const days = [
      "2026-11-20",
      "2026-11-21",
      "2026-11-22",
      "2026-11-23",
      "2026-11-24",
      "2026-11-25",
    ];
    expect(dailyUnlocked(days)).toBe(false);
    expect(dailyUnlocked([...days, "2026-11-25"])).toBe(false);
    expect(dailyUnlocked([...days, "2026-11-27"])).toBe(true);
  });
});
