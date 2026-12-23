// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  BOARD_CLEAR_BONUS,
  BOARD_SIZE,
  COMBO_GRACE,
  COMBO_MAX,
  PIECES,
  TRAY_SIZE,
  anyFits,
  comboMultiplier,
  FIT_BIAS_START,
  fitBias,
  fits,
  fitsAnywhere,
  levelFor,
  linePoints,
  newGame,
  place,
  replay,
  seedFrom,
  type Game,
  type Move,
} from "../src";

const N = BOARD_SIZE;
const id = (name: string) => PIECES.findIndex((p) => p.id === name);
/** A game with a chosen tray and board (row strings of "." and "#"). */
function setup(tray: string[], rows: string[] = []): Game {
  const g = newGame(1);
  g.board = new Array(N * N).fill(0);
  rows.forEach((r, y) => [...r].forEach((ch, x) => (g.board[y * N + x] = ch === "#" ? 1 : 0)));
  g.tray = tray.map(id);
  g.over = false;
  return g;
}
const ok = (g: Game, m: Move) => {
  const r = place(g, m);
  if (!r.ok) throw new Error(r.error);
  return r;
};

describe("pieces", () => {
  it("about 20 original shapes, each unique, all fitting the board", () => {
    expect(PIECES.length).toBeGreaterThanOrEqual(18);
    const shapes = PIECES.map((p) => JSON.stringify([...p.cells].sort()));
    expect(new Set(shapes).size).toBe(PIECES.length);
    for (const p of PIECES) for (const [r, c] of p.cells) expect(r < 5 && c < 5).toBe(true);
  });
});

describe("dealing", () => {
  it("deals three pieces from the seed: the same seed, the same pieces", () => {
    const a = newGame(seedFrom("2026-11-26"));
    expect(a.tray).toHaveLength(TRAY_SIZE);
    expect(newGame(seedFrom("2026-11-26")).tray).toEqual(a.tray);
    const others = Array.from({ length: 20 }, (_, i) => newGame(i + 100).tray.join());
    expect(new Set(others).size).toBeGreaterThan(10);
  });

  it("deals a new tray once all three are placed", () => {
    let g = setup(["dot", "dot", "dot"]);
    g = ok(g, { slot: 0, row: 0, col: 0 }).game;
    g = ok(g, { slot: 1, row: 0, col: 2 }).game;
    const r = ok(g, { slot: 2, row: 0, col: 4 });
    expect(r.result.dealt).toBe(true);
    expect(r.game.tray.every((p) => p !== null)).toBe(true);
  });
});

describe("fit bias", () => {
  it("levels rise every 1,000 points and the bias fades to nothing by level 9", () => {
    expect([0, 999, 1000, 8000].map(levelFor)).toEqual([1, 1, 2, 9]);
    expect(fitBias(1)).toBe(FIT_BIAS_START);
    for (let l = 2; l <= 9; l++) expect(fitBias(l)).toBeLessThan(fitBias(l - 1));
    expect(fitBias(9)).toBeCloseTo(0, 9);
    expect(fitBias(20)).toBe(0);
  });

  /** Deal many trays onto a crowded board and count how many dealt pieces fit. */
  function fitRate(score: number): number {
    // Crowded: no line is full, and only small pieces fit in the gaps.
    const rows = [
      "##.##.##",
      "#.##.###",
      "###..###",
      "##.###.#",
      ".#####..",
      "####.###",
      "#.######",
      "###.##.#",
    ];
    let fit = 0;
    let dealt = 0;
    for (let seed = 0; seed < 300; seed++) {
      const g = setup(["dot", "dot", "dot"], rows);
      g.rng = seed * 7919 + 1;
      g.score = score;
      g.tray = [id("dot"), null, null];
      // A dot in the top-left gap (no line completes), then the deal.
      const r = ok(g, { slot: 0, row: 0, col: 2 });
      expect(r.result.dealt).toBe(true);
      for (const p of r.game.tray) {
        dealt++;
        if (fitsAnywhere(r.game.board, p!)) fit++;
      }
    }
    return fit / dealt;
  }

  it("early levels deal far more pieces that fit than late ones", () => {
    const early = fitRate(0);
    const late = fitRate(9000);
    expect(early).toBeGreaterThan(0.85);
    expect(late).toBeLessThan(0.45);
    expect(fitRate(4000)).toBeGreaterThan(late);
    expect(fitRate(4000)).toBeLessThan(early);
  });

  it("the bias is part of the seeded deal: replays stay exact", () => {
    const a = fitRate(2500);
    expect(fitRate(2500)).toBe(a);
  });
});

describe("placing", () => {
  it("fills the cells and scores 1 per cell", () => {
    const r = ok(setup(["sq2", "dot", "dot"]), { slot: 0, row: 3, col: 3 });
    expect(r.result.cells.sort((a, b) => a - b)).toEqual([27, 28, 35, 36]);
    expect(r.result.points).toBe(4);
    expect(r.game.tray[0]).toBeNull();
  });

  it("refuses overlaps, the edge, empty and bad slots, and a finished game", () => {
    const g = setup(["h3", "dot", "dot"], ["#......."]);
    expect(place(g, { slot: 0, row: 0, col: 0 })).toEqual({ ok: false, error: "blocked" });
    expect(place(g, { slot: 0, row: 0, col: 6 })).toEqual({ ok: false, error: "blocked" });
    expect(place(g, { slot: 3, row: 0, col: 0 })).toEqual({ ok: false, error: "bad_slot" });
    const used = ok(g, { slot: 1, row: 5, col: 5 }).game;
    expect(place(used, { slot: 1, row: 4, col: 4 })).toEqual({ ok: false, error: "empty_slot" });
    expect(place({ ...g, over: true }, { slot: 0, row: 4, col: 0 })).toEqual({
      ok: false,
      error: "over",
    });
  });
});

describe("clearing and scoring", () => {
  it("clears a full row: 100 points plus the cells", () => {
    const r = ok(setup(["h3", "dot", "dot"], ["#####...", "#......."]), {
      slot: 0,
      row: 0,
      col: 5,
    });
    expect(r.result.boardClear).toBe(false);
    expect(r.result.rows).toEqual([0]);
    expect(r.result.linePoints).toBe(100);
    expect(r.result.points).toBe(103);
    expect(r.game.board.slice(0, N).every((v) => v === 0)).toBe(true);
  });

  it("rows and columns that fill together clear together (a cross counts 2 lines)", () => {
    const rows = [
      "...#....",
      "...#....",
      "...#....",
      "###.####",
      "...#....",
      "...#....",
      "...#....",
      "...#....",
    ];
    const r = ok(setup(["dot", "dot", "dot"], rows), { slot: 0, row: 3, col: 3 });
    expect(r.result.rows).toEqual([3]);
    expect(r.result.cols).toEqual([3]);
    expect(r.result.cleared).toHaveLength(15);
    expect(r.result.linePoints).toBe(300);
  });

  it("line points: 100, 300, 600, then 1,000 plus 500 per extra line", () => {
    expect([1, 2, 3, 4, 5, 6].map(linePoints)).toEqual([100, 300, 600, 1000, 1500, 2000]);
  });

  it("clearing the whole board adds the bonus", () => {
    const r = ok(setup(["h3", "dot", "dot"], ["#####..."]), { slot: 0, row: 0, col: 5 });
    expect(r.result.boardClear).toBe(true);
    expect(r.result.points).toBe(3 + 100 + BOARD_CLEAR_BONUS);
  });

  it("the board-clear bonus is multiplied by the combo", () => {
    // Third clearing placement in a row: ×2 on the line points and on the bonus.
    const g = { ...setup(["h3", "dot", "dot"], ["#####..."]), streak: 2 };
    const r2 = ok(g, { slot: 0, row: 0, col: 5 });
    expect(r2.result.multiplier).toBe(2);
    expect(r2.result.points).toBe(3 + 200 + BOARD_CLEAR_BONUS * 2);
  });
});

describe("combos", () => {
  it("each clearing placement raises the multiplier by 0.5, capped at ×5", () => {
    expect([0, 1, 2, 3, 9, 20].map(comboMultiplier)).toEqual([1, 1, 1.5, 2, 5, COMBO_MAX]);
  });

  it("survives a couple of misses and resets after three placements without a clear", () => {
    // Row 0 one short twice: clear, clear → streak 2 (×1.5).
    let g = setup(["dot", "dot", "dot"], ["#######.", "#######."]);
    let r = ok(g, { slot: 0, row: 0, col: 7 });
    expect(r.result.streak).toBe(1);
    r = ok(r.game, { slot: 1, row: 1, col: 7 });
    expect(r.result.streak).toBe(2);
    expect(r.result.multiplier).toBe(1.5);
    expect(r.result.linePoints).toBe(150);
    g = r.game;
    // Misses: the streak holds until the third.
    g = { ...g, tray: [id("dot"), id("dot"), id("dot")] };
    for (let i = 0; i < COMBO_GRACE - 1; i++) g = ok(g, { slot: i, row: 5, col: i * 2 }).game;
    expect(g.streak).toBe(2);
    g = ok(g, { slot: 2, row: 5, col: 6 }).game;
    expect(g.streak).toBe(0);
  });
});

describe("game over", () => {
  // A checkerboard: no two empty cells touch, so only a single block fits anywhere.
  const checker = Array.from({ length: N }, (_, y) => (y % 2 ? ".#.#.#.#" : "#.#.#.#."));

  it("is detected when none of the remaining pieces fits", () => {
    expect(anyFits(setup(["sq3", "v5", "h5"], checker))).toBe(false);
    expect(anyFits(setup(["sq3", "v5", "dot"], checker))).toBe(true);
    expect(fits(setup(["dot"], checker).board, id("dot"), 0, 1)).toBe(true);
  });

  it("ends the game after the placement that leaves nothing playable", () => {
    const r = ok(setup(["sq3", "v5", "dot"], checker), { slot: 2, row: 0, col: 1 });
    expect(r.result.over).toBe(true);
    expect(place(r.game, { slot: 0, row: 0, col: 0 })).toEqual({ ok: false, error: "over" });
  });
});

describe("replay", () => {
  it("a run replays exactly from its seed and moves, and an illegal move is caught", () => {
    // Play a greedy game: first legal spot for the first piece that fits.
    let g = newGame(seedFrom("replay-test"));
    const moves: Move[] = [];
    while (!g.over && moves.length < 300) {
      let made = false;
      for (let s = 0; s < TRAY_SIZE && !made; s++)
        for (let r = 0; r < N && !made; r++)
          for (let c = 0; c < N && !made; c++) {
            const p = place(g, { slot: s, row: r, col: c });
            if (p.ok) {
              moves.push({ slot: s, row: r, col: c });
              g = p.game;
              made = true;
            }
          }
      if (!made) break;
    }
    expect(moves.length).toBeGreaterThan(5);
    const again = replay(seedFrom("replay-test"), moves);
    expect(again.valid).toBe(true);
    expect(again.game).toEqual(g);
    const forged = [...moves];
    forged[2] = { ...forged[2]!, row: 99 };
    expect(replay(seedFrom("replay-test"), forged)).toMatchObject({ valid: false, badMove: 2 });
  });
});
