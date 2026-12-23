// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  PIECES,
  STARTER_THEME_IDS,
  THEME_IDS,
  milestonesHit,
  newGame,
  place,
  rollTheme,
  themeSeed,
  type Game,
} from "../src";

const N = 8;
const id = (name: string) => PIECES.findIndex((p) => p.id === name);
function setup(rows: string[], tray: string[], extra: Partial<Game> = {}): Game {
  const g = newGame(7);
  g.board = new Array(N * N).fill(0);
  rows.forEach((r, y) => [...r].forEach((ch, x) => (g.board[y * N + x] = ch === "#" ? 1 : 0)));
  g.tray = tray.map(id);
  g.over = false;
  return { ...g, ...extra };
}
function hit(g: Game, slot: number, row: number, col: number) {
  const r = place(g, { slot, row, col });
  if (!r.ok) throw new Error(r.error);
  return milestonesHit(g, r.result, r.game);
}

describe("theme milestones", () => {
  it("a plain placement hits nothing", () => {
    expect(hit(setup([], ["dot", "dot", "dot"]), 0, 4, 4)).toEqual([]);
  });

  it("the combo reaching 3, 6 and 10", () => {
    const row = ["#######."];
    expect(hit(setup(row, ["dot", "dot", "dot"], { streak: 2 }), 0, 0, 7)).toContain("combo");
    expect(hit(setup(row, ["dot", "dot", "dot"], { streak: 3 }), 0, 0, 7)).not.toContain("combo");
    expect(hit(setup(row, ["dot", "dot", "dot"], { streak: 5 }), 0, 0, 7)).toContain("combo");
    expect(hit(setup(row, ["dot", "dot", "dot"], { streak: 9 }), 0, 0, 7)).toContain("combo");
  });

  it("every 2,500 points", () => {
    expect(hit(setup([], ["dot", "dot", "dot"], { score: 2499 }), 0, 4, 4)).toEqual(["score"]);
    expect(hit(setup([], ["dot", "dot", "dot"], { score: 2500 }), 0, 4, 4)).toEqual([]);
    expect(hit(setup([], ["dot", "dot", "dot"], { score: 4999 }), 0, 4, 4)).toEqual(["score"]);
  });

  it("3 or more lines with one piece, and a board clear", () => {
    const rows = ["#######.", "#######.", "#######."];
    const m = hit(setup(rows, ["v3", "dot", "dot"]), 0, 0, 7);
    expect(m).toContain("big_clear");
    expect(m).toContain("board_clear");
    expect(hit(setup(["#######."], ["dot", "dot", "dot"]), 0, 0, 7)).toEqual(["board_clear"]);
  });

  it("a comeback: a clear when the board was more than 75% full", () => {
    // 49 filled + 1 placed = 50 of 64 (78%): a clear counts as a comeback.
    const full = [
      "#######.",
      "########",
      "########",
      "########",
      "########",
      "########",
      "#.#.#.#.",
    ];
    const m = hit(setup(full, ["dot", "dot", "dot"]), 0, 0, 7);
    expect(m).toContain("comeback");
    // The same clear on an emptier board doesn't.
    expect(hit(setup(["#######."], ["dot", "dot", "dot"]), 0, 0, 7)).not.toContain("comeback");
  });
});

describe("theme roll", () => {
  it("picks an unlocked look, never the current one, from its own seeded generator", () => {
    let s = themeSeed(123);
    let cur = STARTER_THEME_IDS[0]!;
    const seen = new Set<string>();
    for (let i = 0; i < 200; i++) {
      const r = rollTheme(s, cur, STARTER_THEME_IDS);
      expect(r.theme).not.toBe(cur);
      expect(STARTER_THEME_IDS).toContain(r.theme);
      seen.add(r.theme!);
      s = r.state;
      cur = r.theme!;
    }
    expect(seen.size).toBe(STARTER_THEME_IDS.length);
    // Same seed, same looks.
    expect(rollTheme(themeSeed(5), "sea-glass", THEME_IDS)).toEqual(
      rollTheme(themeSeed(5), "sea-glass", THEME_IDS),
    );
  });

  it("nothing else unlocked: no change", () => {
    expect(rollTheme(1, "sea-glass", ["sea-glass"])).toEqual({ theme: null, state: 1 });
  });

  it("the look generator is separate from the pieces", () => {
    expect(themeSeed(42)).not.toBe(newGame(42).rng);
    expect(THEME_IDS).toHaveLength(10);
    expect(STARTER_THEME_IDS).toHaveLength(5);
  });
});
