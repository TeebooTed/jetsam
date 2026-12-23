// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { BOARD_SIZE, fits, newGame, place, type Move } from "@popblock/shared";
import { Runs } from "../src/runs";
import { periodFor, seedFor } from "../src/seeds";

/** Legal moves for a seed (first fit, slot by slot). */
function legalMoves(seed: number, n: number): Move[] {
  let g = newGame(seed);
  const out: Move[] = [];
  while (out.length < n && !g.over) {
    let found: Move | null = null;
    for (let slot = 0; slot < 3 && !found; slot++) {
      const p = g.tray[slot];
      if (p === null || p === undefined) continue;
      for (let row = 0; row < BOARD_SIZE && !found; row++)
        for (let col = 0; col < BOARD_SIZE && !found; col++)
          if (fits(g.board, p, row, col)) found = { slot, row, col };
    }
    if (!found) break;
    const r = place(g, found);
    if (!r.ok) break;
    g = r.game;
    out.push(found);
  }
  return out;
}

describe("seeds", () => {
  it("one per UTC day and per ISO week, the same for everyone, unguessable without the key", () => {
    const at = new Date("2026-11-27T13:00:00Z");
    expect(periodFor("daily", at)).toBe("2026-11-27");
    expect(periodFor("weekly", at)).toBe("2026-W48");
    expect(periodFor("weekly", new Date("2027-01-01T00:00:00Z"))).toBe("2026-W53");
    expect(seedFor("k", "daily", "2026-11-27")).toBe(seedFor("k", "daily", "2026-11-27"));
    expect(seedFor("k", "daily", "2026-11-27")).not.toBe(seedFor("k", "daily", "2026-11-28"));
    expect(seedFor("k", "daily", "2026-11-27")).not.toBe(seedFor("k", "weekly", "2026-11-27"));
    expect(seedFor("k", "daily", "2026-11-27")).not.toBe(seedFor("other", "daily", "2026-11-27"));
  });
});

describe("ranked runs", () => {
  const make = () => {
    let t = 10_000;
    const clock = { now: () => t, wait: (ms: number) => (t += ms) };
    const runs = new Runs("test-key", clock.now, () => new Date("2026-11-27T09:00:00Z"));
    return { runs, clock };
  };

  it("everyone starting the same day gets the same seed", () => {
    const { runs } = make();
    const a = runs.start("daily", {});
    const b = runs.start("daily", {});
    expect("seed" in a && "seed" in b && a.seed === b.seed).toBe(true);
    const w = runs.start("weekly", {});
    expect("seed" in w && "seed" in a && w.seed !== a.seed).toBe(true);
  });

  it("times moves on the server's clock from the first piece placed, and replays the run", () => {
    const { runs, clock } = make();
    const me = {};
    const s = runs.start("daily", me);
    if (!("seed" in s)) throw new Error("no start");
    clock.wait(30_000); // time before the first piece doesn't count
    const moves = legalMoves(s.seed, 40);
    let result = null;
    for (const m of moves) {
      const r = runs.move(s.runId, m, me);
      expect(r.ok).toBe(true);
      // Game over finishes the run on the server by itself.
      if (r.ok && r.over) result = r.result;
      clock.wait(900);
    }
    result ??= runs.end(s.runId, me)!;
    expect(result.ranked).toBe(true);
    expect(result.moves).toBe(moves.length);
    expect(result.durationMs).toBe((moves.length - 1) * 900);
    for (const sp of result.splits) expect(sp.ms % 900).toBe(0);
    expect(runs.size).toBe(0); // dropped once checked
  });

  it("an illegal move ends the run unranked; others can't touch a run they didn't start", () => {
    const { runs, clock } = make();
    const me = {};
    const s = runs.start("weekly", me);
    if (!("seed" in s)) throw new Error("no start");
    expect(runs.move(s.runId, legalMoves(s.seed, 1)[0], {})).toMatchObject({
      ok: false,
      error: "no_run",
    });
    expect(runs.move(s.runId, { slot: "x" }, me)).toMatchObject({ ok: false, error: "bad_move" });
    clock.wait(500);
    const r = runs.move(s.runId, { slot: 0, row: 50, col: 50 }, me);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.result).toMatchObject({ ranked: false, reason: "illegal_move" });
    expect(runs.size).toBe(0);
  });

  it("a bot moving every 40 ms isn't ranked", () => {
    const { runs, clock } = make();
    const me = {};
    const s = runs.start("daily", me);
    if (!("seed" in s)) throw new Error("no start");
    for (const m of legalMoves(s.seed, 30)) {
      runs.move(s.runId, m, me);
      clock.wait(40);
    }
    expect(runs.end(s.runId, me)).toMatchObject({ ranked: false, reason: "too_fast" });
  });

  it("closing the connection drops its runs; nothing else is kept", () => {
    const { runs } = make();
    const me = {};
    runs.start("daily", me);
    runs.start("daily", {});
    runs.dropOwner(me);
    expect(runs.size).toBe(1);
  });
});
