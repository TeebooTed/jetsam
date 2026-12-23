// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  HEARTS,
  HIGH_TOP,
  INPUT,
  LOW_TOP,
  PLANK_LENGTH,
  TICK_HZ,
  newRun,
  step,
  type Platform,
  type Run,
  type RunEvent,
} from "../src";

function clear(): Run {
  const run = newRun(1);
  run.track.obstacles = [];
  run.track.enemies = [];
  run.track.pickups = [];
  run.track.platforms = [];
  run.track.nextZ = 1e9;
  return run;
}
let nextId = 1;
function plat(
  run: Run,
  lane: number,
  z0: number,
  z1: number,
  kind: Platform["kind"],
  o: Partial<Platform> = {},
): Platform {
  const p: Platform = {
    id: nextId++,
    kind,
    lane,
    z0,
    z1,
    h: kind === "scaffold" ? HIGH_TOP : LOW_TOP,
    plankIn: true,
    plankFrom: 0,
    plankDown: false,
    plankTo: 0,
    ...o,
  };
  run.track.platforms.push(p);
  return p;
}
function go(run: Run, seconds: number, inputs: Record<number, number> = {}): RunEvent[] {
  const out: RunEvent[] = [];
  for (let i = 0; i < seconds * TICK_HZ && !run.over; i++) out.push(...step(run, inputs[i] ?? 0));
  return out;
}

describe("planks and raised paths", () => {
  it("running into a plank carries the runner up onto a dumpster; off the end, a drop (no heart lost)", () => {
    const run = clear();
    plat(run, 1, 10, 30, "dumpster");
    const ev = go(run, 2.2);
    expect(ev.some((e) => e.type === "climb")).toBe(true);
    expect(run.runner.y).toBe(LOW_TOP);
    const more = go(run, 2);
    expect(more.some((e) => e.type === "drop")).toBe(true);
    expect(run.runner.y).toBe(0);
    expect(run.hearts).toBe(HEARTS);
  });

  it("a plank down at the end walks the runner back down", () => {
    const run = clear();
    plat(run, 1, 10, 20, "dumpster", { plankDown: true });
    const ev = go(run, 3.5);
    expect(ev.some((e) => e.type === "drop")).toBe(false);
    expect(run.runner.y).toBe(0);
  });

  it("from a dumpster, a plank up onto scaffolding (4 m)", () => {
    const run = clear();
    plat(run, 1, 8, 20, "dumpster");
    plat(run, 1, 24, 50, "scaffold", { plankFrom: LOW_TOP });
    go(run, 3.2);
    expect(run.runner.y).toBe(HIGH_TOP);
  });

  it("the street runs under scaffolding (no plank in that lane)", () => {
    const run = clear();
    plat(run, 0, 8, 40, "scaffold");
    go(run, 3);
    expect(run.runner.y).toBe(0);
    expect(run.hearts).toBe(HEARTS);
  });

  it("a gap between decks can be jumped; missing it drops a level with no heart lost", () => {
    const jumped = clear();
    plat(jumped, 1, 4, 30, "scaffold", { plankFrom: 0 });
    plat(jumped, 1, 34, 60, "scaffold", { plankIn: false });
    jumped.runner.y = HIGH_TOP;
    jumped.z = 5;
    // Jump just before the edge at 30 (10 m/s: about 2.4 s after starting at 5 m).
    go(jumped, 2.35);
    go(jumped, 1.5, { 0: INPUT.JUMP });
    expect(jumped.runner.y).toBe(HIGH_TOP);
    const missed = clear();
    plat(missed, 1, 4, 30, "scaffold");
    plat(missed, 1, 34, 60, "scaffold", { plankIn: false });
    missed.runner.y = HIGH_TOP;
    missed.z = 5;
    const ev = go(missed, 4);
    expect(ev.some((e) => e.type === "drop")).toBe(true);
    expect(missed.runner.y).toBe(0);
    expect(missed.hearts).toBe(HEARTS);
  });
});

describe("lanes on raised paths", () => {
  it("from the street, the side of a dumpster refuses a lane change (a bump, not a hit)", () => {
    const run = clear();
    plat(run, 0, 0, 40, "dumpster");
    const ev = go(run, 0.5, { 2: INPUT.LEFT });
    expect(ev.some((e) => e.type === "bump")).toBe(true);
    expect(run.runner.lane).toBe(1);
    expect(run.hearts).toBe(HEARTS);
  });

  it("on top, a lane change onto a top at the same height stays up; onto the street drops", () => {
    const run = clear();
    plat(run, 1, 6, 60, "dumpster");
    plat(run, 0, 6, 60, "cans");
    go(run, 1.5);
    expect(run.runner.y).toBe(LOW_TOP);
    go(run, 0.5, { 0: INPUT.LEFT });
    expect(run.runner.lane).toBe(0);
    expect(run.runner.y).toBe(LOW_TOP);
    const ev = go(run, 1, { 0: INPUT.RIGHT, 20: INPUT.RIGHT });
    expect(ev.some((e) => e.type === "drop")).toBe(true);
    expect(run.runner.y).toBe(0);
  });

  it("a jump under a scaffold deck stops at the deck", () => {
    const run = clear();
    plat(run, 1, 0, 40, "scaffold", { plankIn: false, h: 3 });
    go(run, 1, { 0: INPUT.JUMP });
    expect(run.runner.y).toBe(0);
    expect(run.hearts).toBe(HEARTS);
  });
});

describe("the track's raised paths", () => {
  it("raised sections appear in runs, and planks are laid from the level below", () => {
    let seen = 0;
    for (let seed = 1; seed < 20; seed++) {
      const run = newRun(seed);
      for (let i = 0; i < 60 * TICK_HZ && !run.over; i++) {
        run.runner.invulnerableT = 10;
        step(run, 0);
        for (const p of run.track.platforms) {
          if (p.kind === "scaffold" && p.plankIn)
            expect([0, LOW_TOP, HIGH_TOP]).toContain(p.plankFrom);
          expect(p.z0 - PLANK_LENGTH).toBeGreaterThan(0);
        }
        seen += run.track.platforms.length;
      }
    }
    expect(seen).toBeGreaterThan(0);
  });

  it("rats only on the street; thugs no higher than the dumpster tops", () => {
    for (let seed = 1; seed < 30; seed++) {
      const run = newRun(seed);
      for (let i = 0; i < 120 * TICK_HZ && !run.over; i++) {
        run.runner.invulnerableT = 10;
        step(run, 0);
      }
      for (const e of run.track.enemies) {
        if (e.kind === "rat") expect(e.base).toBe(0);
        if (e.kind === "thug") expect(e.base).toBeLessThanOrEqual(LOW_TOP);
      }
    }
  });
});
