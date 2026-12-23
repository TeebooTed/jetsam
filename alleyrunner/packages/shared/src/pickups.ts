// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  CAP_SPACING,
  LANES,
  PICKUP_HOVER,
  POWER_UPS,
  POWER_UP_CHANCE,
  type PickupKind,
} from "./constants";
import { nextRandom } from "./rng";
import { OBSTACLES, type Platform, type Track } from "./track";

/**
 * Bottle caps and power-ups (docs/game-plan.md › Rewards and power-ups), placed by the run's seed
 * as each section is laid: lines of caps in clear street lanes, more on the low tops, the most on
 * the scaffolding with gold caps; power-ups now and then, far likelier up high.
 */

export interface Pickup {
  id: number;
  kind: PickupKind;
  lane: number;
  z: number;
  /** Height of its centre, m. */
  y: number;
  taken: boolean;
}

const draw = (t: Track): number => {
  const [v, s] = nextRandom(t.rng);
  t.rng = s;
  return v;
};

/** Is the street lane free of obstacles and raised paths between z0 and z1? */
function streetClear(t: Track, lane: number, z0: number, z1: number): boolean {
  for (const o of t.obstacles)
    if (o.lane === lane && o.z + OBSTACLES[o.kind].depth > z0 - 1 && o.z < z1 + 1) return false;
  for (const p of t.platforms) if (p.lane === lane && p.z1 + 5 > z0 && p.z0 - 5 < z1) return false;
  return true;
}

function line(t: Track, kind: PickupKind, lane: number, z0: number, n: number, y: number): void {
  for (let i = 0; i < n; i++)
    t.pickups.push({ id: t.nextId++, kind, lane, z: z0 + i * CAP_SPACING, y, taken: false });
}

/** Place the caps and power-ups for a section laid at `start` (after its obstacles and platforms). */
export function spawnPickups(
  t: Track,
  start: number,
  length: number,
  platforms: readonly Platform[],
): void {
  // Street: one line of caps in a clear lane.
  const lane = Math.floor(draw(t) * LANES);
  const z0 = start + 3 + Math.floor(draw(t) * 8);
  const n = 5 + Math.floor(draw(t) * 4);
  if (streetClear(t, lane, z0, z0 + n * CAP_SPACING)) line(t, "cap", lane, z0, n, PICKUP_HOVER);
  // Raised paths: caps along the top; scaffolding adds gold caps.
  for (const p of platforms) {
    const len = p.z1 - p.z0 - 2;
    const count = Math.max(0, Math.floor(len / CAP_SPACING));
    const high = p.kind === "scaffold";
    for (let i = 0; i < count; i++) {
      const gold = high && i % 5 === 2;
      t.pickups.push({
        id: t.nextId++,
        kind: gold ? "gold" : "cap",
        lane: p.lane,
        z: p.z0 + 1 + i * CAP_SPACING,
        y: p.h + PICKUP_HOVER,
        taken: false,
      });
    }
  }
  // A power-up: likelier up high.
  const scaffold = platforms.find((p) => p.kind === "scaffold" && p.z1 - p.z0 > 10);
  const chance = scaffold ? POWER_UP_CHANCE.high : POWER_UP_CHANCE.street;
  const roll = draw(t);
  const which = POWER_UPS[Math.floor(draw(t) * POWER_UPS.length)]!;
  if (roll < chance) {
    if (scaffold) {
      const z = scaffold.z0 + (scaffold.z1 - scaffold.z0) / 2 + 0.5;
      // Replace the cap there, if any.
      t.pickups = t.pickups.filter(
        (q) => !(q.lane === scaffold.lane && Math.abs(q.z - z) < 1.2 && q.y > scaffold.h),
      );
      t.pickups.push({
        id: t.nextId++,
        kind: which,
        lane: scaffold.lane,
        z,
        y: scaffold.h + PICKUP_HOVER,
        taken: false,
      });
    } else {
      for (let tries = 0; tries < 3; tries++) {
        const l = Math.floor(draw(t) * LANES);
        const z = start + 4 + Math.floor(draw(t) * (length - 8));
        if (
          !streetClear(t, l, z - 2, z + 2) ||
          t.pickups.some((q) => q.lane === l && Math.abs(q.z - z) < 2)
        )
          continue;
        t.pickups.push({ id: t.nextId++, kind: which, lane: l, z, y: PICKUP_HOVER, taken: false });
        break;
      }
    }
  }
}
