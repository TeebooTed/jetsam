// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  DT,
  GRAVITY,
  HEARTS,
  INPUT,
  JUMP_HEIGHT,
  LANE_CHANGE_S,
  LANES,
  OBSTACLES,
  RUNNER_HEIGHT,
  SECTIONS,
  SECTION_LENGTH,
  PLANK_LENGTH,
  sectionLength,
  SLIDE_HEIGHT,
  SLIDE_S,
  SPEED_MAX,
  SPEED_START,
  STRIKE_REACH,
  TICK_HZ,
  fsin,
  laneX,
  newRun,
  replay,
  speedAt,
  step,
  type InputRecord,
  type Obstacle,
  type Run,
} from "../src";

const ticks = (s: number) => Math.round(s * TICK_HZ);
/** A run with nothing on the track (so a rule can be tested on its own). */
function clear(): Run {
  const run = newRun(1);
  run.track.obstacles = [];
  run.track.enemies = [];
  run.track.pickups = [];
  run.track.platforms = [];
  run.track.nextZ = 1e9;
  return run;
}
function put(run: Run, kind: Obstacle["kind"], lane: number, z: number): Obstacle {
  const o: Obstacle = { id: 999, kind, lane, z, hit: false };
  run.track.obstacles.push(o);
  run.track.obstacles.sort((a, b) => a.z - b.z);
  return o;
}
function runFor(run: Run, seconds: number, input = 0): void {
  step(run, input);
  for (let i = 1; i < ticks(seconds); i++) step(run, 0);
}

describe("fixed math", () => {
  it("fsin matches known values without Math.sin", () => {
    expect(fsin(0)).toBe(0);
    expect(fsin(3.141592653589793 / 6)).toBeCloseTo(0.5, 6);
    expect(fsin(3.141592653589793 / 2)).toBeCloseTo(1, 6);
    expect(fsin(1)).toBeCloseTo(0.8414709848078965, 6);
    expect(fsin(-4)).toBeCloseTo(0.7568024953079282, 6);
    expect(fsin(100)).toBeCloseTo(-0.5063656411097588, 5);
  });
});

describe("speed", () => {
  it("10 m/s rising smoothly to 20 m/s over 3 minutes, then held", () => {
    expect(speedAt(0)).toBe(SPEED_START);
    expect(speedAt(90)).toBeCloseTo(15, 9);
    expect(speedAt(180)).toBe(SPEED_MAX);
    expect(speedAt(600)).toBe(SPEED_MAX);
    let last = 0;
    for (let s = 0; s <= 180; s += 1) {
      expect(speedAt(s)).toBeGreaterThanOrEqual(last);
      last = speedAt(s);
    }
    // Smooth: barely rising at the very start and very end.
    expect(speedAt(1) - speedAt(0)).toBeLessThan(0.01);
  });

  it("the runner covers about the right distance", () => {
    const run = clear();
    runFor(run, 10);
    expect(run.z).toBeGreaterThan(100);
    expect(run.z).toBeLessThan(102);
  });
});

describe("lanes", () => {
  it("one press moves one lane over in LANE_CHANGE_S; the edges hold", () => {
    const run = clear();
    step(run, INPUT.LEFT);
    expect(run.runner.lane).toBe(0);
    for (let i = 0; i < ticks(LANE_CHANGE_S); i++) step(run, 0);
    expect(run.runner.x).toBe(laneX(0));
    step(run, INPUT.LEFT);
    expect(run.runner.lane).toBe(0);
    step(run, INPUT.RIGHT);
    step(run, INPUT.RIGHT);
    expect(run.runner.lane).toBe(2);
  });
});

describe("jump and slide", () => {
  it("a jump peaks at JUMP_HEIGHT and lands after the expected air time", () => {
    const run = clear();
    step(run, INPUT.JUMP);
    let peak = 0;
    let t = 1;
    while (!run.runner.grounded) {
      step(run, 0);
      peak = Math.max(peak, run.runner.y);
      t++;
    }
    expect(peak).toBeGreaterThan(JUMP_HEIGHT - 0.05);
    expect(peak).toBeLessThanOrEqual(JUMP_HEIGHT + 0.01);
    const air = (2 * Math.sqrt(2 * GRAVITY * JUMP_HEIGHT)) / GRAVITY;
    expect(t * DT).toBeCloseTo(air, 1);
  });

  it("a jump pressed just before landing happens on landing", () => {
    const run = clear();
    step(run, INPUT.JUMP);
    while (run.runner.vy > -5) step(run, 0);
    while (run.runner.y > 0.3) step(run, 0);
    step(run, INPUT.JUMP);
    for (let i = 0; i < 6 && run.runner.grounded === false; i++) step(run, 0);
    for (let i = 0; i < 3; i++) step(run, 0);
    expect(run.runner.grounded).toBe(false);
  });

  it("slide lowers the runner for SLIDE_S; swiping down in the air drops fast and slides", () => {
    const run = clear();
    step(run, INPUT.SLIDE);
    expect(run.runner.slideT).toBeGreaterThan(0);
    for (let i = 0; i < ticks(SLIDE_S); i++) step(run, 0);
    expect(run.runner.slideT).toBe(0);
    step(run, INPUT.JUMP);
    step(run, 0);
    step(run, INPUT.SLIDE);
    let n = 0;
    while (!run.runner.grounded) {
      step(run, 0);
      n++;
    }
    expect(n).toBeLessThan(10);
    expect(run.runner.slideT).toBeGreaterThan(0);
  });

  it("obstacle sizes match how they're passed", () => {
    for (const [k, d] of Object.entries(OBSTACLES)) {
      if (d.pass === "jump") expect(d.yMax, k).toBeLessThan(JUMP_HEIGHT - 0.2);
      if (d.pass === "slide") {
        expect(d.yMin, k).toBeGreaterThan(SLIDE_HEIGHT);
        expect(d.yMin, k).toBeLessThan(RUNNER_HEIGHT);
      }
      if (d.pass === "block") expect(d.yMax, k).toBeGreaterThan(JUMP_HEIGHT);
    }
  });
});

describe("collisions and hearts", () => {
  it("running into a crate costs a heart; jumping it doesn't", () => {
    const a = clear();
    put(a, "crate", 1, 5);
    runFor(a, 1);
    expect(a.hearts).toBe(HEARTS - 1);
    const b = clear();
    put(b, "crate", 1, 5);
    runFor(b, 0.25);
    step(b, INPUT.JUMP);
    runFor(b, 1);
    expect(b.hearts).toBe(HEARTS);
  });

  it("a sign hits a standing runner; sliding under it is safe", () => {
    const a = clear();
    put(a, "sign", 1, 5);
    runFor(a, 1);
    expect(a.hearts).toBe(HEARTS - 1);
    const b = clear();
    put(b, "sign", 1, 5);
    runFor(b, 0.2);
    step(b, INPUT.SLIDE);
    runFor(b, 1);
    expect(b.hearts).toBe(HEARTS);
  });

  it("a parked car can't be jumped: change lane", () => {
    const a = clear();
    put(a, "car", 1, 6);
    runFor(a, 0.3);
    step(a, INPUT.JUMP);
    runFor(a, 1.5);
    expect(a.hearts).toBe(HEARTS - 1);
    const b = clear();
    put(b, "car", 1, 6);
    step(b, INPUT.LEFT);
    runFor(b, 1.5);
    expect(b.hearts).toBe(HEARTS);
  });

  it("a hit gives a moment of safety; three hits end the run", () => {
    const run = clear();
    put(run, "crate", 1, 5);
    put(run, "crate", 1, 8); // within the safe moment
    put(run, "crate", 1, 40);
    put(run, "crate", 1, 80);
    runFor(run, 1.2);
    expect(run.hearts).toBe(2);
    runFor(run, 10);
    expect(run.hearts).toBe(0);
    expect(run.over).toBe(true);
    const z = run.z;
    step(run, 0);
    expect(run.z).toBe(z);
  });
});

describe("the track", () => {
  it("the same seed lays the same sections; different seeds differ", () => {
    const a = newRun(42);
    const b = newRun(42);
    expect(a.track.obstacles).toEqual(b.track.obstacles);
    const others = new Set(
      Array.from({ length: 10 }, (_, i) =>
        newRun(i)
          .track.laid.map((l) => l.id)
          .join(),
      ),
    );
    expect(others.size).toBeGreaterThan(5);
  });

  it("harder sections only appear further along", () => {
    const run = clear();
    const fresh = newRun(7);
    for (const l of fresh.track.laid)
      expect(SECTIONS.find((s) => s.id === l.id)!.from).toBeLessThanOrEqual(l.z);
    void run;
  });

  /** Lanes a row leaves open (anything but a parked car or wall), with the row's far edge. */
  const open = (row: string) =>
    [...row].map((c, i) => (c !== "C" && c !== "W" ? i : -1)).filter((i) => i >= 0);
  const depth = (row: string) =>
    Math.max(
      0,
      ...[...row].map((c) =>
        c === "C" ? OBSTACLES.car.depth : c === "W" ? OBSTACLES.wall.depth : 0,
      ),
    );

  it("every section is fair: a passable lane at every row, and room to change lanes at top speed", () => {
    for (const s of SECTIONS) {
      for (const [z, row] of s.rows) {
        expect(row, s.id).toHaveLength(LANES);
        expect(open(row).length, `${s.id} at ${z}`).toBeGreaterThan(0);
        expect(z, s.id).toBeGreaterThanOrEqual(0);
        expect(z + depth(row), s.id).toBeLessThanOrEqual(sectionLength(s));
      }
    }
    // Consecutive rows, inside a section and across every pair of sections.
    const pairs: { a: [number, string]; b: [number, string]; where: string }[] = [];
    for (const s of SECTIONS)
      for (let i = 1; i < s.rows.length; i++)
        pairs.push({ a: s.rows[i - 1]!, b: s.rows[i]!, where: s.id });
    // A section never follows itself (nor the one before that), so those pairs can't occur.
    for (const s of SECTIONS)
      for (const t of SECTIONS.filter((x) => x !== s)) {
        const last = s.rows[s.rows.length - 1]!;
        pairs.push({
          a: last,
          b: [t.rows[0]![0] + sectionLength(s), t.rows[0]![1]],
          where: `${s.id}→${t.id}`,
        });
      }
    const bad: string[] = [];
    for (const { a, b, where } of pairs) {
      const oa = open(a[1]);
      const ob = open(b[1]);
      // Lanes to move: from the nearest lane open at row a to the nearest open at row b.
      let move = LANES;
      for (const x of oa) for (const y of ob) move = Math.min(move, Math.abs(x - y));
      const gap = b[0] - (a[0] + depth(a[1]));
      // Reaction (0.3 s) plus the lane changes, at top speed.
      const needed = (0.3 + move * LANE_CHANGE_S) * SPEED_MAX;
      if ((move > 0 && gap < needed) || gap <= 0)
        bad.push(`${where}: ${gap.toFixed(1)} m for ${move} lane(s), needs ${needed.toFixed(1)}`);
    }
    expect(bad).toEqual([]);
  });

  it("raised paths are clear and reachable: planks in front, gaps only between scaffolds, no street obstacles in their lanes", () => {
    const bad: string[] = [];
    for (const s of SECTIONS) {
      const plats = s.platforms ?? [];
      for (const [lane, z0, z1, kind, , gap] of plats) {
        if (z1 > sectionLength(s) || z0 - PLANK_LENGTH < 0)
          bad.push(`${s.id}: lane ${lane} ${z0}–${z1} outside the section`);
        if (gap) {
          if (kind !== "scaffold") bad.push(`${s.id}: only scaffolding can sit across a gap`);
          const before = plats.find(
            (p) => p[0] === lane && p[3] === kind && p[2] < z0 && z0 - p[2] <= 6,
          );
          if (!before)
            bad.push(`${s.id}: the gap at ${z0} isn't a jump from a deck at the same height`);
        }
        // No street obstacle in the lane under a dumpster or can row or on its planks, or where a
        // runner on top would meet it (anything up to sign height).
        for (const [z, row] of s.rows) {
          const c = row[lane];
          if (!c || c === ".") continue;
          const solid = kind !== "scaffold";
          if (
            z >= z0 - PLANK_LENGTH - 2 &&
            z <= z1 + PLANK_LENGTH + 2 &&
            (solid || c === "s" || c === "W")
          )
            bad.push(`${s.id}: ${c} at ${z} in lane ${lane} meets the raised path ${z0}–${z1}`);
        }
      }
      expect(sectionLength(s) % SECTION_LENGTH, s.id).toBe(0);
    }
    expect(bad).toEqual([]);
  });

  it("jumps in one lane are far enough apart to land and jump again at top speed", () => {
    // A jump covers about 12 m at 20 m/s and must start about 2.5 m before the obstacle; with a
    // moment to react, two jump obstacles in one lane need 15 m between them.
    const MIN = 15;
    const jumpsIn = (rows: [number, string][], shift = 0) =>
      rows
        .flatMap(([z, row]) =>
          [...row].map((c, lane) => (c === "c" || c === "f" ? { z: z + shift, lane } : null)),
        )
        .filter(Boolean) as { z: number; lane: number }[];
    const bad: string[] = [];
    const checkPair = (list: { z: number; lane: number }[], where: string) => {
      for (const a of list)
        for (const b of list)
          if (a.lane === b.lane && b.z > a.z && b.z - a.z < MIN)
            bad.push(`${where}: lane ${a.lane} at ${a.z} and ${b.z}`);
    };
    for (const s of SECTIONS) checkPair(jumpsIn(s.rows), s.id);
    for (const s of SECTIONS)
      for (const t of SECTIONS.filter((x) => x !== s))
        checkPair([...jumpsIn(s.rows), ...jumpsIn(t.rows, sectionLength(s))], `${s.id}→${t.id}`);
    expect([...new Set(bad)]).toEqual([]);
  });
});

/**
 * An autopilot that plays only with the player's inputs and looks ahead with the simulation
 * itself: when a hit is coming, it tries each input (and pairs of inputs a moment apart) and
 * takes one that gets through. If it can run 5 km, everything it met was passable.
 */
const LOOK = 40;
const CHOICES = [INPUT.JUMP, INPUT.SLIDE, INPUT.LEFT, INPUT.RIGHT, INPUT.STRIKE];
/** What the autopilot does when nothing threatens: strike anything in reach. */
function reflex(run: Run): number {
  const r = run.runner;
  const foe = run.track.enemies.find(
    (e) =>
      e.state === "active" &&
      Math.abs(e.x - r.x) < 1.2 &&
      e.z - run.z > -0.3 &&
      e.z - run.z <= STRIKE_REACH,
  );
  return foe && r.strikeCooldownT <= 1e-9 ? INPUT.STRIKE : 0;
}
/** Does this plan (inputs at tick offsets) get through the next LOOK ticks unhurt? */
function safe(run: Run, plan: [number, number][]): boolean {
  const sim = JSON.parse(JSON.stringify(run)) as Run;
  for (let t = 0; t < LOOK; t++) {
    let input = 0;
    for (const [at, i] of plan) if (at === t) input |= i;
    if (!input) input = reflex(sim);
    for (const e of step(sim, input)) if (e.type === "hit" || e.type === "reached") return false;
    if (sim.over) return false;
  }
  return true;
}
export function autopilot(run: Run): number {
  // Nothing within reach of trouble: no need to look ahead.
  const near = (z: number) => z - run.z > -1 && z - run.z < run.speed * 0.9 + 2;
  if (
    !run.track.obstacles.some((o) => !o.hit && near(o.z)) &&
    !run.track.enemies.some((e) => e.state === "active" && near(e.z))
  )
    return reflex(run);
  if (safe(run, [])) return reflex(run);
  for (const a of CHOICES) if (safe(run, [[0, a]])) return a;
  for (const a of CHOICES)
    for (const b of CHOICES)
      for (const d of [6, 10, 16, 24])
        if (
          safe(run, [
            [0, a],
            [d, b],
          ])
        )
          return a;
  return reflex(run);
}

describe("fair and replayable runs", () => {
  it("the autopilot runs 5 km on three seeds, mostly unhurt (every section can be passed)", () => {
    for (const seed of [1, 2, 3]) {
      const run = newRun(seed);
      let hits = 0;
      const log: string[] = [];
      while (!run.over && run.z < 5000) {
        const inp = autopilot(run);
        for (const e of step(run, inp)) {
          if (e.type === "reached") {
            hits++;
            log.push(`${e.enemy.kind} reached`);
          }
          if (e.type === "hit") {
            hits++;
            const sec = [...run.track.laid].reverse().find((l) => l.z <= e.obstacle.z);
            log.push(
              `${e.obstacle.kind} in ${sec?.id} lane${e.obstacle.lane} d${(e.obstacle.z - run.z).toFixed(2)} y${run.runner.y.toFixed(2)} g${run.runner.grounded} slide${run.runner.slideT.toFixed(2)} x${run.runner.x.toFixed(2)} lane${run.runner.lane} rel${(e.obstacle.z - (sec?.z ?? 0)).toFixed(0)} en${run.track.enemies
                .filter((q) => Math.abs(q.z - run.z) < 8)
                .map((q) => q.kind + q.state + q.lane + "@" + (q.z - run.z).toFixed(1))
                .join("/")}`,
            );
          }
        }
      }
      expect(run.over, `seed ${seed}: ${log.join(", ")} by ${Math.round(run.z)} m`).toBe(false);
      // The autopilot's timing isn't perfect: a stray hit or two over 5 km is its own fault.
      expect(hits, `seed ${seed}`).toBeLessThanOrEqual(2);
    }
  });

  it("a run replays exactly from its seed and inputs", () => {
    const run = newRun(20261127);
    const inputs: InputRecord[] = [];
    let rng = 12345;
    for (let i = 0; i < ticks(120) && !run.over; i++) {
      // The autopilot plus some random presses, recorded.
      rng = (rng * 1103515245 + 12345) >>> 0;
      const input =
        autopilot(run) | (rng % 90 === 0 ? INPUT.LEFT : 0) | (rng % 97 === 0 ? INPUT.JUMP : 0);
      if (input) inputs.push({ tick: run.tick, input });
      step(run, input);
    }
    const again = replay(20261127, inputs, run.tick);
    expect(again).toEqual(run);
  });
});
