// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { DECK_THICKNESS, PLANK_LENGTH, STEP_UP } from "./constants";
import type { Platform } from "./track";

/**
 * Heights along the track (docs/game-plan.md › Elevation and ramps): the street, dumpster and
 * trash-can tops, scaffolding decks, and the planks between them. Pure queries on the laid
 * platforms; the run uses them to carry the runner up planks, drop them off edges and refuse a
 * lane change into the side of a dumpster.
 */

/** In the air: how far below a top the feet may be and still land on it (on foot: STEP_UP). */
export const AIR_STEP = 0.05;

/** Surface heights at (lane, z): the street, any top over z, and any plank at z. */
function surfaces(platforms: readonly Platform[], lane: number, z: number): number[] {
  const out = [0];
  for (const p of platforms) {
    if (p.lane !== lane) continue;
    if (z >= p.z0 && z <= p.z1) out.push(p.h);
    if (p.plankIn && z >= p.z0 - PLANK_LENGTH && z < p.z0)
      out.push(p.plankFrom + ((p.h - p.plankFrom) * (z - (p.z0 - PLANK_LENGTH))) / PLANK_LENGTH);
    if (p.plankDown && z > p.z1 && z <= p.z1 + PLANK_LENGTH)
      out.push(p.h + ((p.plankTo - p.h) * (z - p.z1)) / PLANK_LENGTH);
  }
  return out;
}

/**
 * What the runner stands on at (lane, z) with feet at y: the highest surface no more than `step`
 * above (a step up a plank on foot; in the air only a hair, so landing on a top means clearing it).
 */
export function supportAt(
  platforms: readonly Platform[],
  lane: number,
  z: number,
  y: number,
  step = STEP_UP,
): number {
  let best = 0;
  for (const h of surfaces(platforms, lane, z)) if (h <= y + step && h > best) best = h;
  return best;
}

/** The top of a raised path at (lane, z), or 0 (the street). */
export function levelAt(platforms: readonly Platform[], lane: number, z: number): number {
  let h = 0;
  for (const p of platforms) if (p.lane === lane && z >= p.z0 && z <= p.z1) h = Math.max(h, p.h);
  return h;
}

/**
 * Can an enemy at this level stand at (lane, z)? On the street anywhere but inside a dumpster or
 * can row (under scaffolding is fine); up high only on a top at its height.
 */
export function canStand(
  platforms: readonly Platform[],
  lane: number,
  z: number,
  base: number,
): boolean {
  if (base === 0)
    return !platforms.some(
      (p) => p.lane === lane && p.kind !== "scaffold" && z >= p.z0 - 0.5 && z <= p.z1 + 0.5,
    );
  return platforms.some((p) => p.lane === lane && z >= p.z0 && z <= p.z1 && p.h === base);
}

/**
 * Would a body (feet at y, `height` tall) moving into (lane, z) hit the side of something? A
 * dumpster or can row taller than `step`, or a scaffold deck at body height.
 */
export function blockedAt(
  platforms: readonly Platform[],
  lane: number,
  z: number,
  y: number,
  height: number,
  step = STEP_UP,
): boolean {
  for (const p of platforms) {
    if (p.lane !== lane || z < p.z0 || z > p.z1 || p.h <= y + step) continue;
    if (p.kind !== "scaffold") return true;
    if (p.h - DECK_THICKNESS < y + height) return true;
  }
  return false;
}

/** The lowest deck underside above feet at y in (lane, z) (a jump bumps its head on it), or Infinity. */
export function ceilingAt(
  platforms: readonly Platform[],
  lane: number,
  z: number,
  y: number,
): number {
  let c = Infinity;
  for (const p of platforms) {
    if (p.lane !== lane || p.kind !== "scaffold" || z < p.z0 || z > p.z1) continue;
    const under = p.h - DECK_THICKNESS;
    if (under > y + STEP_UP && under < c) c = under;
  }
  return c;
}
