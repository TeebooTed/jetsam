// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { applyRun, isSavePayload, newSave, type RunResult } from "../src";

const run = (over: Partial<RunResult> = {}): RunResult => ({
  seed: 1,
  score: 1200,
  moves: 30,
  over: true,
  splits: [{ points: 1000, ms: 40_000 }],
  unlocks: [],
  durationMs: 50_000,
  ranked: true,
  ...over,
});
const AT = "2026-11-27T10:00:00Z";

describe("the save", () => {
  it("a new save is valid; junk isn't", () => {
    expect(isSavePayload(newSave())).toBe(true);
    expect(isSavePayload({ best: {} })).toBe(false);
    expect(isSavePayload(null)).toBe(false);
  });

  it("a checked run sets best score and split bests per mode, and is remembered", () => {
    const { save, report } = applyRun(newSave(), "daily", "2026-11-27", run(), AT, new Set());
    expect(save.best.daily).toBe(1200);
    expect(save.best.classic).toBe(0);
    expect(save.bestSplits.daily["1000"]).toBe(40_000);
    expect(report).toMatchObject({ newBest: true, fasterSplits: [1000] });
    expect(save.dailyDays).toEqual(["2026-11-27"]);
    expect(save.history[0]).toMatchObject({ mode: "daily", score: 1200, ranked: true });
    const again = applyRun(
      save,
      "daily",
      "2026-11-27",
      run({ score: 900, splits: [{ points: 1000, ms: 45_000 }] }),
      AT,
      new Set(),
    );
    expect(again.report).toMatchObject({ newBest: false, fasterSplits: [] });
    expect(again.save.best.daily).toBe(1200);
    expect(again.save.dailyDays).toEqual(["2026-11-27"]);
  });

  it("an unranked ranked-mode run changes nothing", () => {
    const s = newSave();
    expect(
      applyRun(s, "weekly", "2026-W48", run({ ranked: false, reason: "too_fast" }), AT, new Set())
        .save,
    ).toBe(s);
  });

  it("Classic runs (checked, never ranked) count for bests and unlocks", () => {
    const r = applyRun(
      newSave(),
      "classic",
      "",
      run({ ranked: false, unlocks: ["first_board_clear"] }),
      AT,
      new Set(),
    );
    expect(r.save.best.classic).toBe(1200);
    expect(r.report.unlocks).toEqual([{ id: "first_board_clear", look: "starfield" }]);
    // A Classic run with an illegal move doesn't count.
    expect(
      applyRun(
        newSave(),
        "classic",
        "",
        run({ ranked: false, reason: "illegal_move" }),
        AT,
        new Set(),
      ).report.newBest,
    ).toBe(false);
  });

  it("unlocks already held aren't granted again; the 7th Daily Dash day grants Tidepool", () => {
    let s = newSave();
    for (const d of ["20", "21", "22", "23", "24", "25"])
      s = applyRun(s, "daily", `2026-11-${d}`, run(), AT, new Set()).save;
    const r = applyRun(
      s,
      "daily",
      "2026-11-26",
      run({ unlocks: ["big_fold"] }),
      AT,
      new Set(["origami"]),
    );
    expect(r.report.unlocks).toEqual([{ id: "daily_7", look: "tidepool" }]);
  });
});
