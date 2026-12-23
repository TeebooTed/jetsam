// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  DT,
  LOW_TOP,
  PLANK_LENGTH,
  ENEMIES,
  ENEMIES_PER_SECTION,
  LANES,
  LANE_WIDTH,
  MUGGER_STEP_RANGE,
  MUGGER_STEP_S,
  RAT_CROSS_S,
  SECTION_LENGTH,
  type EnemyKind,
} from "./constants";
import { nextRandom } from "./rng";
import { canStand, levelAt } from "./elevation";
import { OBSTACLES, type Obstacle, type Track } from "./track";

/**
 * Enemies (docs/game-plan.md › Enemies and combat): giant sewer rats from the start, thugs after
 * 300 m, muggers after 800 m. Placed by the run's seed as each section is laid, only where the
 * lane is clear around them (so fighting or dodging is always possible), and moved each tick.
 */

export interface Enemy {
  id: number;
  kind: EnemyKind;
  lane: number;
  /** Sideways position, m (moves when a rat crosses or a mugger steps in). */
  x: number;
  /** Front edge, m along the track. */
  z: number;
  /** The level it stands on, m (street 0, low tops, scaffolding). Enemies keep to their level. */
  base: number;
  /** Strikes still needed. */
  hp: number;
  /** Scattered: a rat sent running by the whistle (no points, no harm). */
  state: "active" | "defeated" | "passed" | "scattered";
  /** Rats: the lane it will scurry across to (or null). */
  crossTo: number | null;
  /** Muggers: already stepped into the runner's lane. */
  stepped: boolean;
  /** The tick it was defeated or last struck (for animation). */
  struckTick: number;
}

export const laneCentre = (lane: number) => (lane - (LANES - 1) / 2) * LANE_WIDTH;

const draw = (t: Track): number => {
  const [v, s] = nextRandom(t.rng);
  t.rng = s;
  return v;
};

/**
 * Which level an enemy could stand on at (lane, z): the top of a raised path that runs well past
 * it both ways, or the street if no raised path or plank is near. null if neither (a plank or a
 * platform edge is too close).
 */
function standAt(t: Track, lane: number, z: number): number | null {
  const top = levelAt(t.platforms, lane, z);
  const near = t.platforms.filter(
    (p) => p.lane === lane && z > p.z0 - PLANK_LENGTH - 8 && z < p.z1 + PLANK_LENGTH + 4,
  );
  if (top > 0) return near.some((p) => p.h === top && z - p.z0 >= 6 && p.z1 - z >= 3) ? top : null;
  // On the street: no dumpster beside or ahead, and no plank leading up in front.
  return near.some((p) => p.kind !== "scaffold" || (p.plankIn && p.plankFrom === 0)) ? null : 0;
}

/** Is the lane clear of obstacles around z (room to approach, fight and pass)? */
function laneClear(obstacles: readonly Obstacle[], lane: number, z: number): boolean {
  for (const o of obstacles) {
    if (o.lane !== lane) continue;
    const d = OBSTACLES[o.kind];
    const lo = d.pass === "block" ? z - 10 : z - 5;
    const hi = d.pass === "block" ? z + 4 : z + 4;
    if (o.z + d.depth > lo && o.z < hi) return false;
  }
  return true;
}

/** Roll the enemies for a section just laid at `start`. Mutates the track. */
export function spawnEnemies(t: Track, start: number): void {
  const kinds = (Object.keys(ENEMIES) as EnemyKind[]).filter((k) => ENEMIES[k].from <= start);
  // Weights: rats most often, muggers least.
  const weight: Record<EnemyKind, number> = { rat: 3, thug: 2, mugger: 1 };
  const total = kinds.reduce((a, k) => a + weight[k], 0);
  const count = Math.floor(draw(t) * (ENEMIES_PER_SECTION + 1));
  for (let n = 0; n < count; n++) {
    let pick = draw(t) * total;
    let kind: EnemyKind = kinds[0]!;
    for (const k of kinds) {
      pick -= weight[k];
      if (pick < 0) {
        kind = k;
        break;
      }
    }
    // A few tries for a clear spot.
    for (let tries = 0; tries < 4; tries++) {
      const lane = Math.floor(draw(t) * LANES);
      const z = start + 4 + Math.floor(draw(t) * (SECTION_LENGTH - 8));
      const crossRoll = draw(t);
      if (!laneClear(t.obstacles, lane, z)) continue;
      // Rats stay on the street (they can't climb); thugs reach the dumpster tops; muggers go anywhere.
      const base = standAt(t, lane, z);
      if (base === null) continue;
      if (kind === "rat" && base !== 0) continue;
      if (kind === "thug" && base > LOW_TOP) continue;
      if (t.enemies.some((e) => Math.abs(e.z - z) < 6)) continue;
      let crossTo: number | null = null;
      if (kind === "rat" && crossRoll < 0.4) {
        const to = lane + (crossRoll < 0.2 ? -1 : 1);
        if (to >= 0 && to < LANES && laneClear(t.obstacles, to, z) && standAt(t, to, z) === 0)
          crossTo = to;
      }
      t.enemies.push({
        id: t.nextId++,
        kind,
        lane,
        x: laneCentre(lane),
        z,
        base,
        hp: ENEMIES[kind].strikes,
        state: "active",
        crossTo,
        stepped: false,
        struckTick: -1,
      });
      break;
    }
  }
}

/**
 * Move the enemies near the runner for one tick: rats scurry toward the runner (some cross a lane),
 * thugs walk toward the runner, a mugger steps into the runner's lane at the last moment.
 */
export function moveEnemies(t: Track, runZ: number, runnerLane: number): void {
  for (const e of t.enemies) {
    if (e.state !== "active") continue;
    const dz = e.z - runZ;
    if (dz > 45) continue;
    const def = ENEMIES[e.kind];
    // Walk toward the runner, but never off their level (a thug stops at the dumpster's edge).
    const nz = e.z - def.speed * DT;
    if (def.speed > 0 && canStand(t.platforms, e.lane, nz, e.base)) e.z = nz;
    if (e.kind === "rat" && e.crossTo !== null && dz < 15) {
      // Only across into a lane it can stand in here (not into a dumpster row).
      if (
        canStand(t.platforms, e.crossTo, e.z, e.base) &&
        canStand(t.platforms, e.crossTo, e.z - 3, e.base)
      )
        e.lane = e.crossTo;
      e.crossTo = null;
    }
    if (
      e.kind === "mugger" &&
      !e.stepped &&
      dz < MUGGER_STEP_RANGE &&
      dz > 3 &&
      e.lane !== runnerLane
    ) {
      e.stepped = true;
      // Only onto the same level (the street, or a top at his height).
      if (laneClear(t.obstacles, runnerLane, e.z) && canStand(t.platforms, runnerLane, e.z, e.base))
        e.lane = runnerLane;
    }
    // Slide sideways toward the lane.
    const target = laneCentre(e.lane);
    const rate = (e.kind === "rat" ? LANE_WIDTH / RAT_CROSS_S : LANE_WIDTH / MUGGER_STEP_S) * DT;
    const d = target - e.x;
    e.x = Math.abs(d) <= rate ? target : e.x + (d > 0 ? rate : -rate);
  }
}
