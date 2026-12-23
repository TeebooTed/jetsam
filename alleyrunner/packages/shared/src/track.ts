// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  HIGH_TOP,
  LANES,
  LOW_TOP,
  PLANK_LENGTH,
  RUN_UP,
  SECTION_LENGTH,
  TRACK_AHEAD,
  TRACK_BEHIND,
} from "./constants";
import { nextRandom } from "./rng";
import { spawnEnemies, type Enemy } from "./enemies";
import { spawnPickups, type Pickup } from "./pickups";

/**
 * The track (docs/game-plan.md › Core run): hand-designed 30 m sections stitched together in an
 * order set by the run's seed. Every section is checked for fairness by the tests, inside each
 * section and across every possible join:
 * - at every row at least one lane is passable;
 * - forced lane changes have room to react at top speed;
 * - jumps in one lane are at least 15 m apart (land, then jump again). Authoring rule that keeps
 *   joins fair: crates and fences only between 7 m and 22 m into a section.
 */

export type ObstacleKind = "crate" | "fence" | "sign" | "pipe" | "car" | "wall";

/** How each kind is passed: jump over, slide under, or change lane around it. */
export const OBSTACLES: Record<
  ObstacleKind,
  { pass: "jump" | "slide" | "block"; yMin: number; yMax: number; depth: number }
> = {
  crate: { pass: "jump", yMin: 0, yMax: 0.9, depth: 1.0 },
  fence: { pass: "jump", yMin: 0, yMax: 1.0, depth: 0.3 },
  sign: { pass: "slide", yMin: 1.0, yMax: 2.6, depth: 0.4 },
  pipe: { pass: "slide", yMin: 0.95, yMax: 1.45, depth: 0.5 },
  car: { pass: "block", yMin: 0, yMax: 1.6, depth: 4.4 },
  wall: { pass: "block", yMin: 0, yMax: 3.2, depth: 0.8 },
};

const CODE: Record<string, ObstacleKind> = {
  c: "crate",
  f: "fence",
  s: "sign",
  p: "pipe",
  C: "car",
  W: "wall",
};

export type PlatformKind = "dumpster" | "cans" | "scaffold";

/**
 * A raised path in one lane (game-plan › Elevation): dumpsters and trash-can rows are solid to the
 * ground at LOW_TOP; scaffolding is a deck at HIGH_TOP that the street runs underneath. Every
 * platform has a plank in front of it in its lane (running into it carries the runner up), and
 * either a plank back down at its end or an edge to drop from.
 */
export interface Platform {
  id: number;
  kind: PlatformKind;
  lane: number;
  /** Where the top surface starts and ends, m along the track. */
  z0: number;
  z1: number;
  /** Top surface height, m. */
  h: number;
  /** A plank in front (false only for a scaffold across a gap: jump it, or drop). */
  plankIn: boolean;
  /** The height the front plank starts from (the level below). */
  plankFrom: number;
  /** A plank down at the end (otherwise an edge), and the height it leads down to. */
  plankDown: boolean;
  plankTo: number;
}

export interface SectionDef {
  id: string;
  /** Only used once the runner has gone this far (m). */
  from: number;
  /** Length, m (a multiple of SECTION_LENGTH; default SECTION_LENGTH). */
  length?: number;
  /** Raised paths: [lane, z start of the top, z end, kind, plank down at the end, across a gap (no front plank)]. */
  platforms?: [number, number, number, PlatformKind, boolean, boolean?][];
  /** Rows: [z within the section, one character per lane: . empty, c crate, f fence, s sign, p pipe, C car, W wall]. */
  rows: [number, string][];
}

// prettier-ignore
export const SECTIONS: readonly SectionDef[] = [
  // From the start: one idea at a time.
  { id: "crates",     from: 0,   rows: [[7, ".c."], [14, "c.c"], [22, ".c."]] },
  { id: "signs",      from: 0,   rows: [[8, "s.."], [18, ".s."], [27, "..s"]] },
  { id: "parked",     from: 0,   rows: [[4, "C.."], [19, ".C."]] },
  { id: "fence-line", from: 0,   rows: [[10, "fff"], [22, ".p."]] },
  { id: "pipe-row",   from: 0,   rows: [[8, "ppp"], [22, "c.c"]] },
  { id: "mixed",      from: 0,   rows: [[7, "c.s"], [17, "W.W"]] },
  // From 300 m: two ideas at once.
  { id: "car-lanes",  from: 300, rows: [[5, "CC."], [19, "C.C"]] },
  { id: "zigzag",     from: 300, rows: [[7, "W.c"], [17, "cW."], [25, ".pW"]] },
  { id: "over-under", from: 300, rows: [[6, "sss"], [15, "fff"], [25, "ppp"]] },
  // From 800 m: the hardest.
  { id: "gauntlet",   from: 800, rows: [[3, "C.W"], [17, ".WC"], [24, "s.W"]] },
  { id: "double",     from: 800, rows: [[7, "ccc"], [17, "sss"], [21, "C.C"]] },
  { id: "wall-run",   from: 800, rows: [[3, "W.W"], [12, "WcW"], [21, "WsW"]] },
  // Elevation (step 3). Street obstacles keep out of platform lanes, so the raised route is clear.
  { id: "dumpster-hop", from: 0, rows: [[14, "c.c"]],
    platforms: [[1, 6, 24, "dumpster", true]] },
  { id: "trash-row",  from: 0,   rows: [[15, ".s."]],
    platforms: [[0, 6, 26, "cans", false], [2, 9, 22, "dumpster", true]] },
  { id: "scaffold-climb", from: 300, length: 60, rows: [[8, "C.."], [44, "c.."]],
    platforms: [[1, 6, 20, "dumpster", false], [1, 24, 40, "scaffold", false], [1, 44, 54, "scaffold", true, true], [2, 24, 54, "scaffold", true]] },
  { id: "rooftop-run", from: 300, length: 60, rows: [[10, "..c"], [40, "..s"]],
    platforms: [[0, 5, 22, "cans", false], [0, 26, 52, "scaffold", true], [1, 26, 40, "scaffold", false]] },
  { id: "high-road",  from: 800, length: 60, rows: [[12, "..C"], [30, "..W"], [48, "..p"]],
    platforms: [[0, 6, 18, "dumpster", false], [0, 22, 36, "scaffold", false], [0, 40, 54, "scaffold", true], [1, 22, 54, "scaffold", true]] },
];

export const sectionLength = (s: SectionDef) => s.length ?? SECTION_LENGTH;

export interface Obstacle {
  id: number;
  kind: ObstacleKind;
  lane: number;
  /** Front edge, m along the track. */
  z: number;
  /** The runner already ran into it (it can't hit twice). */
  hit: boolean;
}

export interface Track {
  /** Raised paths laid so far (near the runner). */
  platforms: Platform[];
  rng: number;
  /** Where the next section starts. */
  nextZ: number;
  /** Section ids laid so far, newest last (the last few, for variety). */
  recent: string[];
  obstacles: Obstacle[];
  /** Enemies placed so far (near the runner). */
  enemies: Enemy[];
  /** Caps and power-ups placed so far (near the runner). */
  pickups: Pickup[];
  nextId: number;
  /** Every section laid, in order (for the client to draw scenery and for debugging). */
  laid: { id: string; z: number }[];
}

export function newTrack(seed: number): Track {
  return {
    platforms: [],
    rng: seed >>> 0,
    nextZ: RUN_UP,
    recent: [],
    obstacles: [],
    enemies: [],
    pickups: [],
    nextId: 1,
    laid: [],
  };
}

/** Pick the next section: from those unlocked at this distance, not one of the last two. */
function pickSection(t: Track): SectionDef {
  const pool = SECTIONS.filter((s) => s.from <= t.nextZ && !t.recent.includes(s.id));
  const [v, s] = nextRandom(t.rng);
  t.rng = s;
  return pool[Math.floor(v * pool.length)]!;
}

/** Lay sections up to TRACK_AHEAD past z and drop obstacles left behind. Mutates the track. */
export function extendTrack(t: Track, z: number): void {
  while (t.nextZ < z + TRACK_AHEAD) {
    const sec = pickSection(t);
    for (const [dz, row] of sec.rows)
      for (let lane = 0; lane < LANES; lane++) {
        const kind = CODE[row[lane]!];
        if (kind) t.obstacles.push({ id: t.nextId++, kind, lane, z: t.nextZ + dz, hit: false });
      }
    // Raised paths first: enemies and pickups need to know where they are.
    const before = t.platforms.length;
    layPlatforms(t, sec, t.nextZ);
    spawnEnemies(t, t.nextZ);
    spawnPickups(t, t.nextZ, sectionLength(sec), t.platforms.slice(before));
    t.laid.push({ id: sec.id, z: t.nextZ });
    if (t.laid.length > 12) t.laid.shift();
    t.recent = [...t.recent, sec.id].slice(-2);
    t.nextZ += sectionLength(sec);
  }
  if (t.platforms.some((p) => p.z1 + PLANK_LENGTH < z - TRACK_BEHIND))
    t.platforms = t.platforms.filter((p) => p.z1 + PLANK_LENGTH >= z - TRACK_BEHIND);
  if (t.pickups.some((p) => p.z < z - TRACK_BEHIND))
    t.pickups = t.pickups.filter((p) => p.z >= z - TRACK_BEHIND);
  if (t.enemies.length && t.enemies.some((e) => e.z < z - TRACK_BEHIND))
    t.enemies = t.enemies.filter((e) => e.z >= z - TRACK_BEHIND);
  if (t.obstacles.length && t.obstacles[0]!.z + 6 < z - TRACK_BEHIND)
    t.obstacles = t.obstacles.filter((o) => o.z + OBSTACLES[o.kind].depth > z - TRACK_BEHIND);
}

const heightOf = (kind: PlatformKind) => (kind === "scaffold" ? HIGH_TOP : LOW_TOP);

/** The top of whatever raised path covers (lane, z) among these platforms, or 0 (the street). */
function topAt(platforms: readonly Platform[], lane: number, z: number): number {
  let h = 0;
  for (const p of platforms) if (p.lane === lane && z >= p.z0 && z <= p.z1) h = Math.max(h, p.h);
  return h;
}

/** Lay a section's raised paths, working out where each plank starts and ends. */
function layPlatforms(t: Track, sec: SectionDef, start: number): void {
  const list = sec.platforms ?? [];
  const laid: Platform[] = list.map(([lane, z0, z1, kind, down, gap]) => ({
    id: t.nextId++,
    kind,
    lane,
    z0: start + z0,
    z1: start + z1,
    h: heightOf(kind),
    plankIn: !gap,
    plankFrom: 0,
    plankDown: down,
    plankTo: 0,
  }));
  for (const p of laid) {
    p.plankFrom = topAt(laid, p.lane, p.z0 - PLANK_LENGTH);
    p.plankTo = p.plankDown ? topAt(laid, p.lane, p.z1 + PLANK_LENGTH) : 0;
  }
  t.platforms.push(...laid);
}
