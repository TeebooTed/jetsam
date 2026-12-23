// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  ENEMIES,
  HEARTS,
  INPUT,
  KNOCKBACK,
  MULTIPLIER_MAX,
  STRIKE_COOLDOWN_S,
  TICK_HZ,
  laneCentre,
  newRun,
  step,
  type Enemy,
  type EnemyKind,
  type Run,
  type RunEvent,
} from "../src";

/** A run with an empty track, at a chosen speed (by setting its clock). */
function clear(seconds = 0): Run {
  const run = newRun(1);
  run.track.obstacles = [];
  run.track.enemies = [];
  run.track.pickups = [];
  run.track.platforms = [];
  run.track.nextZ = 1e9;
  run.tick = seconds * TICK_HZ;
  return run;
}
function put(
  run: Run,
  kind: EnemyKind,
  lane: number,
  ahead: number,
  extra: Partial<Enemy> = {},
): Enemy {
  const e: Enemy = {
    id: 900 + run.track.enemies.length,
    kind,
    lane,
    x: laneCentre(lane),
    z: run.z + ahead,
    base: 0,
    hp: ENEMIES[kind].strikes,
    state: "active",
    crossTo: null,
    stepped: false,
    struckTick: -1,
    ...extra,
  };
  run.track.enemies.push(e);
  return e;
}
/** Step, collecting events; `strike` presses strike whenever the cooldown allows. */
function go(run: Run, ticks: number, opts: { strike?: boolean; first?: number } = {}): RunEvent[] {
  const out: RunEvent[] = [];
  for (let i = 0; i < ticks && !run.over; i++) {
    let input = i === 0 && opts.first ? opts.first : 0;
    if (opts.strike && run.runner.strikeCooldownT <= 1e-9) input |= INPUT.STRIKE;
    out.push(...step(run, input));
  }
  return out;
}

describe("strikes", () => {
  it("one strike defeats a rat in reach; a strike with nothing in reach whiffs", () => {
    const run = clear();
    put(run, "rat", 1, 4);
    const ev = go(run, 1, { first: INPUT.STRIKE });
    expect(ev.some((e) => e.type === "defeat" && e.enemy.kind === "rat")).toBe(true);
    expect(run.score).toBeGreaterThanOrEqual(ENEMIES.rat.points);
    const far = clear();
    put(far, "rat", 1, 9);
    expect(go(far, 1, { first: INPUT.STRIKE })).toContainEqual({
      type: "strike",
      combo: 0,
      target: null,
    });
  });

  it("only hits the runner's own lane", () => {
    const run = clear();
    put(run, "rat", 0, 3);
    go(run, 1, { first: INPUT.STRIKE });
    expect(run.track.enemies[0]!.state).toBe("active");
  });

  it("a thug takes two strikes; the first knocks him back 3 m", () => {
    const run = clear();
    const t = put(run, "thug", 1, 4);
    const z0 = t.z;
    go(run, 1, { first: INPUT.STRIKE });
    expect(t.hp).toBe(1);
    expect(t.z).toBeCloseTo(z0 + KNOCKBACK - ENEMIES.thug.speed / TICK_HZ, 6);
    go(run, 60, { strike: true });
    expect(t.state).toBe("defeated");
  });

  it("strikes repeat every 0.15 s and chain punch → kick → spinning kick", () => {
    const run = clear();
    const combos: number[] = [];
    for (let i = 0; i < 40; i++)
      for (const e of step(run, INPUT.STRIKE)) if (e.type === "strike") combos.push(e.combo);
    expect(combos.length).toBe(Math.ceil(40 / (STRIKE_COOLDOWN_S * TICK_HZ)));
    expect(combos.slice(0, 4)).toEqual([0, 1, 2, 0]);
  });

  it("a mugger (three strikes) can be beaten at top speed by striking as soon as he's in reach", () => {
    const run = clear(200); // 20 m/s
    const m = put(run, "mugger", 1, 30, { stepped: true });
    const ev = go(run, 3 * TICK_HZ, { strike: true });
    expect(m.state).toBe("defeated");
    expect(ev.some((e) => e.type === "reached")).toBe(false);
    expect(run.hearts).toBe(HEARTS);
  });
});

describe("enemies reaching the runner", () => {
  it("costs a heart and resets the multiplier", () => {
    const run = clear();
    run.multiplier = 3;
    run.defeatStreak = 4;
    put(run, "thug", 1, 3);
    const ev = go(run, 30);
    expect(ev.some((e) => e.type === "reached")).toBe(true);
    expect(run.hearts).toBe(HEARTS - 1);
    expect(run.multiplier).toBe(1);
    expect(run.runner.stumbleT).toBeGreaterThan(0);
  });

  it("jumping a rat dodges it (it's low); thugs are too tall to jump", () => {
    const a = clear();
    put(a, "rat", 1, 4);
    go(a, 60, { first: INPUT.JUMP });
    expect(a.hearts).toBe(HEARTS);
    const b = clear();
    put(b, "thug", 1, 4);
    go(b, 60, { first: INPUT.JUMP });
    expect(b.hearts).toBe(HEARTS - 1);
  });

  it("a mugger takes 20% of this run's caps", () => {
    const run = clear();
    run.caps = 50;
    put(run, "mugger", 1, 2, { stepped: true });
    const ev = go(run, 30);
    expect(ev).toContainEqual(expect.objectContaining({ type: "reached", capsLost: 10 }));
    expect(run.caps).toBe(40);
  });

  it("changing lane dodges a thug", () => {
    const run = clear();
    put(run, "thug", 1, 8);
    go(run, 60, { first: INPUT.LEFT });
    expect(run.hearts).toBe(HEARTS);
  });
});

describe("enemy behaviour", () => {
  it("a mugger steps into the runner's lane at the last moment", () => {
    const run = clear();
    const m = put(run, "mugger", 0, 20);
    go(run, 60);
    expect(m.lane).toBe(1);
    expect(m.stepped).toBe(true);
  });

  it("a crossing rat switches lane as the runner nears", () => {
    const run = clear();
    const r = put(run, "rat", 0, 25, { crossTo: 1 });
    go(run, 50);
    expect(r.lane).toBe(1);
  });

  it("rats from the start, thugs from 300 m, muggers from 800 m", () => {
    const run = newRun(5);
    const seen: { kind: EnemyKind; z: number }[] = [];
    while (run.z < 2500) {
      for (const e of run.track.enemies)
        if (!seen.some((s) => s.z === e.z && s.kind === e.kind))
          seen.push({ kind: e.kind, z: e.z });
      // Invulnerable runner: just scanning the track.
      run.runner.invulnerableT = 10;
      step(run, 0);
    }
    for (const s of seen) expect(s.z, s.kind).toBeGreaterThanOrEqual(ENEMIES[s.kind].from);
    expect(new Set(seen.map((s) => s.kind)).size).toBe(3);
  });
});

describe("the multiplier and score", () => {
  it("defeats without a hit build the multiplier to ×5; points count at the multiplier", () => {
    const run = clear();
    const mults: number[] = [];
    for (let i = 0; i < 10; i++) {
      put(run, "rat", 1, 3);
      for (const e of go(run, 10, { strike: true }))
        if (e.type === "defeat") mults.push(e.multiplier);
    }
    expect(mults).toEqual([1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
    expect(run.multiplier).toBe(MULTIPLIER_MAX);
  });

  it("score = meters + enemy points (+ caps), each times the multiplier at the time", () => {
    const run = clear();
    go(run, TICK_HZ); // about 10 m at ×1
    const s1 = run.score;
    expect(s1).toBeCloseTo(run.z, 6);
    run.multiplier = 2;
    const z = run.z;
    go(run, TICK_HZ);
    expect(run.score - s1).toBeCloseTo((run.z - z) * 2, 6);
  });
});
