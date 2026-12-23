// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

export interface Rock {
  x: number;
  z: number;
  radius: number;
  height: number;
}

/**
 * An oriented box obstacle: ship hulls, container stacks, cliffs, ramps, tunnel roofs.
 * Local frame: +x across (width w), +z along (depth d), rotated by `yaw` like a mech.
 */
export interface Block {
  x: number;
  z: number;
  w: number;
  d: number;
  yaw: number;
  /** Top height at the local +z end (the whole top, unless it's a ramp). */
  h: number;
  /** Ramps: top height at the local −z end. Omit for a flat top. */
  h0?: number;
  /** Bottom height; above 0 makes an overhang mechs can walk under (tunnel roofs). */
  y0?: number;
  /** Walked onto rather than climbed over (ramp landings): uses the ramp step tolerance. */
  walkable?: boolean;
  /** Render hint only: container, hull, basalt, ramp, roof, wall, crane, wreck (drawn by the wreck model). */
  style: string;
}

export interface WaterPatch {
  x: number;
  z: number;
  radius: number;
}

export interface MapDef {
  id: string;
  name: string;
  /** Square map, side length in meters, centered on the origin. */
  size: number;
  water: readonly WaterPatch[];
  rocks: readonly Rock[];
  blocks: readonly Block[];
  playerSpawn: { x: number; z: number; yaw: number };
  dummySpawns: readonly { x: number; z: number; yaw: number }[];
  /** Match spawn points (free-for-all), each facing the map center. */
  spawns: readonly { x: number; z: number; yaw: number }[];
  /** Team battle spawns: team 0 then team 1, six each. */
  teamSpawns: readonly [
    readonly { x: number; z: number; yaw: number }[],
    readonly { x: number; z: number; yaw: number }[],
  ];
  /** Team battle capture points. */
  objectives: readonly { name: string; x: number; z: number }[];
  /** A crashed ship near the middle of the map. Its colliders are in `blocks` (style "wreck"). */
  wreck?: Wreck;
}

export type WreckKind = "dreadnought" | "saucer" | "arrowhead";

/** Where a wreck lies. Local frame like a block: +z is the ship's nose, rotated by `yaw`. */
export interface Wreck {
  kind: WreckKind;
  x: number;
  z: number;
  yaw: number;
}

type WreckPart = { x: number; z: number; w: number; d: number; h: number; yaw?: number };

/**
 * Wreck colliders in the wreck's local frame (meters), matched to the models in
 * `client/src/render/env/wrecks.ts`. Boxes, so a few hug the hull loosely.
 */
export const WRECK_PARTS: Record<WreckKind, readonly WreckPart[]> = {
  // A 140 m wedge battleship broken in two: the stern sits upright, the nose section drops
  // and swings 4° at the break.
  dreadnought: [
    { x: 0, z: -46, w: 34, d: 52, h: 18 },
    { x: 0, z: -5, w: 25, d: 30, h: 14 },
    { x: 0.8, z: 28, w: 15, d: 36, h: 9, yaw: 0.07 },
    { x: 2.6, z: 58, w: 7, d: 24, h: 5, yaw: 0.07 },
  ],
  // A 72 m saucer, tilted, one edge buried: an octagon of two squares, and the dome.
  saucer: [
    { x: 0, z: 0, w: 66, d: 66, h: 10 },
    { x: 0, z: 0, w: 66, d: 66, h: 10, yaw: Math.PI / 4 },
    { x: 0, z: 2, w: 22, d: 22, h: 17 },
  ],
  // A swept-wing ship nose-first in the ground: fuselage, right wing; the left wing lies apart.
  arrowhead: [
    { x: 0, z: 0, w: 12, d: 56, h: 12 },
    { x: 18, z: -10, w: 24, d: 22, h: 5, yaw: -0.35 },
    { x: -40, z: -18, w: 16, d: 28, h: 3.5, yaw: 1.1 },
  ],
};

/** Wrecks are built at this multiple of the sizes in WRECK_PARTS (the owner asked for double). */
export const WRECK_SCALE = 2;

/** A wreck's colliders as world-space blocks. */
export function wreckBlocks(w: Wreck): Block[] {
  const c = Math.cos(w.yaw);
  const s = Math.sin(w.yaw);
  const k = WRECK_SCALE;
  return WRECK_PARTS[w.kind].map((p) => ({
    x: w.x + (p.x * c + p.z * s) * k,
    z: w.z + (-p.x * s + p.z * c) * k,
    w: p.w * k,
    d: p.d * k,
    yaw: w.yaw + (p.yaw ?? 0),
    h: p.h * k,
    style: "wreck",
  }));
}

/** Rocks that a wreck lands on are cleared away. */
function clearOf(rocks: Rock[], blocks: Block[], margin: number): Rock[] {
  return rocks.filter((r) => isClear({ rocks: [], blocks }, r.x, r.z, r.radius + margin));
}

/** The battleship beached west of the middle, its nose in the pool. */
const TIDE_FLATS_WRECK: Wreck = { kind: "dreadnought", x: -95, z: 45, yaw: 2.75 };

/** Tide Flats placeholder for M1: flat sand, shallow water, rocks for cover. */
export const TIDE_FLATS: MapDef = {
  id: "tide_flats",
  name: "Tide Flats",
  size: 1000,
  water: [
    { x: -60, z: -40, radius: 45 },
    { x: 180, z: -220, radius: 70 },
    { x: -250, z: 160, radius: 90 },
    { x: 310, z: 260, radius: 55 },
    { x: -330, z: -300, radius: 65 },
  ],
  blocks: wreckBlocks(TIDE_FLATS_WRECK),
  wreck: TIDE_FLATS_WRECK,
  rocks: [
    { x: 30, z: -90, radius: 6, height: 9 },
    { x: -45, z: -150, radius: 9, height: 12 },
    { x: 70, z: -170, radius: 5, height: 6 },
    { x: -110, z: -60, radius: 7, height: 14 },
    { x: 120, z: -40, radius: 10, height: 8 },
    { x: -20, z: 80, radius: 8, height: 11 },
    { x: 220, z: 60, radius: 12, height: 15 },
    { x: -180, z: -200, radius: 6, height: 7 },
    { x: 260, z: -330, radius: 9, height: 13 },
    { x: -300, z: 20, radius: 11, height: 10 },
    { x: 90, z: 260, radius: 7, height: 9 },
    { x: -120, z: 320, radius: 14, height: 18 },
    { x: 380, z: -80, radius: 8, height: 12 },
    { x: -400, z: -120, radius: 10, height: 9 },
    { x: 0, z: -330, radius: 12, height: 16 },
    { x: 150, z: -420, radius: 6, height: 8 },
    { x: -230, z: -420, radius: 9, height: 11 },
    { x: 420, z: 400, radius: 10, height: 10 },
  ],
  playerSpawn: { x: 0, z: 0, yaw: 0 },
  dummySpawns: [
    { x: 0, z: -120, yaw: 0 },
    { x: -60, z: -200, yaw: 0.6 },
    { x: 70, z: -230, yaw: -0.8 },
    { x: -150, z: -110, yaw: 1.4 },
    { x: 160, z: -330, yaw: 3.1 },
  ],
  spawns: ringSpawns(),
  // Team 0 starts in the south facing north (yaw 0 looks down −z); team 1 in the north facing south.
  teamSpawns: [
    [-150, -90, -30, 30, 90, 150].map((x, i) => ({ x, z: 420 - (i % 2) * 30, yaw: 0 })),
    [-150, -90, -30, 30, 90, 150].map((x, i) => ({ x, z: -420 + (i % 2) * 30, yaw: Math.PI })),
  ],
  objectives: [
    { name: "West shoal", x: -260, z: 40 },
    { name: "Midden", x: 40, z: 0 },
    { name: "East bar", x: 300, z: -30 },
  ],
};

/** Twelve points on two rings, facing the center (yaw 0 looks down −z). */
function ringSpawns(): { x: number; z: number; yaw: number }[] {
  const out: { x: number; z: number; yaw: number }[] = [];
  for (let i = 0; i < 12; i++) {
    const r = i % 2 === 0 ? 400 : 290;
    const a = (i / 12) * Math.PI * 2 + 0.13;
    const x = Math.round(Math.sin(a) * r);
    const z = Math.round(Math.cos(a) * r);
    out.push({ x, z, yaw: Math.atan2(x, z) });
  }
  return out;
}

type Spot = { x: number; z: number; yaw: number };

/** Is a point clear of every rock and block by `margin` meters? */
export function isClear(
  map: Pick<MapDef, "rocks" | "blocks">,
  x: number,
  z: number,
  margin: number,
): boolean {
  for (const r of map.rocks) if (Math.hypot(x - r.x, z - r.z) < r.radius + margin) return false;
  for (const b of map.blocks) {
    if ((b.y0 ?? 0) > 14) continue; // high overhangs don't block standing room
    const dx = x - b.x;
    const dz = z - b.z;
    const c = Math.cos(-b.yaw);
    const s = Math.sin(-b.yaw);
    const lx = dx * c + dz * s;
    const lz = -dx * s + dz * c;
    if (Math.abs(lx) < b.w / 2 + margin && Math.abs(lz) < b.d / 2 + margin) return false;
  }
  return true;
}

/** Twelve clear spawn points on rings around the center, facing it. */
function clearRingSpawns(map: Pick<MapDef, "rocks" | "blocks">): Spot[] {
  const out: Spot[] = [];
  for (const r of [400, 300, 440, 220]) {
    for (let i = 0; i < 24 && out.length < 12; i++) {
      const a = (i / 24) * Math.PI * 2 + r / 100;
      const x = Math.round(Math.sin(a) * r);
      const z = Math.round(Math.cos(a) * r);
      if (!isClear(map, x, z, 12)) continue;
      if (out.some((o) => Math.hypot(o.x - x, o.z - z) < 90)) continue;
      out.push({ x, z, yaw: Math.atan2(x, z) });
    }
  }
  return out;
}

/** Six clear spots along a line at depth z (team spawns), facing `yaw`. */
function teamLine(map: Pick<MapDef, "rocks" | "blocks">, z: number, yaw: number): Spot[] {
  const out: Spot[] = [];
  for (let x = -40; out.length < 6 && x <= 440; x += 20) {
    for (const sx of x === -40 ? [0] : [x, -x]) {
      if (out.length < 6 && isClear(map, sx, z, 12) && !out.some((o) => Math.abs(o.x - sx) < 40))
        out.push({ x: sx, z, yaw });
    }
  }
  return out;
}

/** Deterministic pseudo-random for map layout. */
function layoutRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function wreckYardBlocks(): Block[] {
  const blocks: Block[] = [
    // Stranded hulls with their superstructures.
    { x: -170, z: -40, w: 30, d: 160, yaw: 0.35, h: 18, style: "hull" },
    { x: -164, z: -20, w: 20, d: 30, yaw: 0.35, y0: 18, h: 30, style: "hull_top" },
    { x: 210, z: 130, w: 28, d: 140, yaw: -0.55, h: 16, style: "hull" },
    { x: 202, z: 150, w: 18, d: 26, yaw: -0.55, y0: 16, h: 27, style: "hull_top" },
    { x: 40, z: -320, w: 32, d: 180, yaw: 1.45, h: 20, style: "hull" },
    { x: 70, z: -322, w: 22, d: 30, yaw: 1.45, y0: 20, h: 33, style: "hull_top" },
    // Gantry cranes: two legs and a span you can walk under.
    { x: -60, z: 210, w: 6, d: 6, yaw: 0, h: 44, style: "crane" },
    { x: 20, z: 210, w: 6, d: 6, yaw: 0, h: 44, style: "crane" },
    { x: -20, z: 210, w: 86, d: 8, yaw: 0, y0: 36, h: 42, style: "crane_span" },
    { x: 330, z: -40, w: 6, d: 6, yaw: 0.2, h: 40, style: "crane" },
    { x: 346, z: -118, w: 6, d: 6, yaw: 0.2, h: 40, style: "crane" },
    { x: 338, z: -79, w: 8, d: 86, yaw: 0.2, y0: 33, h: 38, style: "crane_span" },
  ];
  // Two container yards: stacks one to three high with alleys between them.
  const rand = layoutRand(7);
  const plaza = { x: -260, z: 310, r: 52 }; // open ground around the yard's capture point
  const yard = (x0: number, z0: number, cols: number, rows: number) => {
    for (let c = 0; c < cols; c++)
      for (let r = 0; r < rows; r++) {
        if (rand() < 0.22) continue; // gaps make alleys
        if (Math.hypot(x0 + c * 22 - plaza.x, z0 + r * 34 - plaza.z) < plaza.r) continue;
        const levels = 1 + Math.floor(rand() * 3);
        blocks.push({
          x: x0 + c * 22,
          z: z0 + r * 34,
          w: 9,
          d: 24,
          yaw: 0,
          h: levels * 6.5,
          style: "container",
        });
      }
  };
  yard(-390, 150, 7, 7);
  yard(150, -400, 7, 5);
  yard(-70, -120, 4, 2);
  return blocks;
}

/** The saucer, crash-landed between the container yard, the western hull and the crane row. */
const WRECK_YARD_WRECK: Wreck = { kind: "saucer", x: -95, z: 125, yaw: 0.4 };
const WRECK_YARD_BASE = {
  rocks: [] as Rock[],
  blocks: [...wreckYardBlocks(), ...wreckBlocks(WRECK_YARD_WRECK)],
  wreck: WRECK_YARD_WRECK,
};

/** Wreck Yard: stranded ships and cargo stacks; rewards close-range ambushes and flanking. */
export const WRECK_YARD: MapDef = {
  id: "wreck_yard",
  name: "Wreck Yard",
  size: 1000,
  water: [
    { x: -40, z: 420, radius: 90 },
    { x: 420, z: 300, radius: 70 },
    { x: -430, z: -330, radius: 80 },
  ],
  ...WRECK_YARD_BASE,
  playerSpawn: { x: 0, z: 0, yaw: 0 },
  dummySpawns: [
    { x: 0, z: -120, yaw: 0 },
    { x: -60, z: -200, yaw: 0.6 },
    { x: 70, z: -230, yaw: -0.8 },
    { x: -150, z: -110, yaw: 1.4 },
    { x: 160, z: -330, yaw: 3.1 },
  ],
  spawns: clearRingSpawns(WRECK_YARD_BASE),
  teamSpawns: [teamLine(WRECK_YARD_BASE, 455, 0), teamLine(WRECK_YARD_BASE, -455, Math.PI)],
  objectives: [
    { name: "Container yard", x: -260, z: 310 },
    { name: "Dry dock", x: 30, z: 70 },
    { name: "Crane row", x: 300, z: -200 },
  ],
};

/**
 * A ramp up to a cliff edge: a flat landing at full height that overlaps the cliff (so a mech
 * standing at the edge is fully supported), then a slope down and away. `face` is the middle of
 * the cliff edge and `outYaw` points away from the cliff (yaw convention: local +z = (sin, cos)).
 */
function rampUp(
  face: { x: number; z: number },
  outYaw: number,
  width: number,
  length: number,
  height: number,
): Block[] {
  const ox = Math.sin(outYaw);
  const oz = Math.cos(outYaw);
  const landing = 14; // 6 m over the cliff, 8 m out
  return [
    {
      x: face.x + ox * 1,
      z: face.z + oz * 1,
      w: width,
      d: landing,
      yaw: outYaw,
      h: height,
      walkable: true,
      style: "ramp",
    },
    {
      x: face.x + ox * (8 + length / 2),
      z: face.z + oz * (8 + length / 2),
      w: width,
      d: length,
      yaw: outYaw,
      h0: height,
      h: 0,
      style: "ramp",
    },
  ];
}

/** The middle of a block's local +z or −z edge. */
function edge(
  b: { x: number; z: number; d: number; yaw: number },
  side: 1 | -1,
): { x: number; z: number } {
  return {
    x: b.x + Math.sin(b.yaw) * (b.d / 2) * side,
    z: b.z + Math.cos(b.yaw) * (b.d / 2) * side,
  };
}

function basaltBlocks(): Block[] {
  const westMesa = { x: -300, z: 300, w: 120, d: 90, yaw: 0.15, h: 14, style: "basalt" };
  const southMesa = { x: 300, z: 320, w: 80, d: 80, yaw: 0.4, h: 12, style: "basalt" };
  return [
    // The ridge, east and west of a pass, with a roofed tunnel through the middle.
    { x: -240, z: 0, w: 400, d: 50, yaw: 0, h: 22, style: "basalt" },
    { x: 240, z: 0, w: 400, d: 50, yaw: 0, h: 22, style: "basalt" },
    { x: 0, z: 0, w: 80, d: 50, yaw: 0, y0: 15, h: 24, style: "roof" },
    // Ramps onto the ridge: one from the south, one from the north.
    ...rampUp({ x: -260, z: 25 }, 0, 30, 80, 22),
    ...rampUp({ x: 260, z: -25 }, Math.PI, 30, 80, 22),
    // Mesas: high ground. The east one is jump-jets only.
    westMesa,
    ...rampUp(edge(westMesa, 1), westMesa.yaw, 30, 60, 14),
    { x: 320, z: -290, w: 100, d: 110, yaw: -0.2, h: 15, style: "basalt" },
    southMesa,
    ...rampUp(edge(southMesa, 1), southMesa.yaw, 26, 50, 12),
  ];
}

function basaltRocks(): Rock[] {
  const rand = layoutRand(31);
  const rocks: Rock[] = [];
  while (rocks.length < 26) {
    const x = Math.round((rand() * 2 - 1) * 460);
    const z = Math.round((rand() * 2 - 1) * 460);
    const r = { x, z, radius: 3 + Math.round(rand() * 5), height: 8 + Math.round(rand() * 22) };
    if (isClear({ rocks, blocks: basaltBlocks() }, x, z, r.radius + 25)) rocks.push(r);
  }
  return rocks;
}

/** The arrowhead, nose-first into the ridge's north face, west of the tunnel. */
const BASALT_WRECK: Wreck = { kind: "arrowhead", x: -110, z: -85, yaw: 0 };
const BASALT_WRECK_BLOCKS = wreckBlocks(BASALT_WRECK);
const BASALT_BASE = {
  rocks: clearOf(basaltRocks(), BASALT_WRECK_BLOCKS, 6),
  blocks: [...basaltBlocks(), ...BASALT_WRECK_BLOCKS],
  wreck: BASALT_WRECK,
};

/** Basalt Ridge: cliffs, a tunnel and high ground; rewards jump jets and sightlines. */
export const BASALT_RIDGE: MapDef = {
  id: "basalt_ridge",
  name: "Basalt Ridge",
  size: 1000,
  water: [{ x: 60, z: 260, radius: 40 }],
  ...BASALT_BASE,
  playerSpawn: { x: 0, z: 200, yaw: 0 },
  dummySpawns: [
    { x: 0, z: 100, yaw: 0 },
    { x: -60, z: 120, yaw: 0.6 },
    { x: 70, z: 130, yaw: -0.8 },
    { x: -150, z: 140, yaw: 1.4 },
    { x: 160, z: 150, yaw: 3.1 },
  ],
  spawns: clearRingSpawns(BASALT_BASE),
  teamSpawns: [teamLine(BASALT_BASE, 450, 0), teamLine(BASALT_BASE, -450, Math.PI)],
  objectives: [
    { name: "West mesa", x: -300, z: 300 },
    { name: "Tunnel", x: 0, z: 0 },
    { name: "East flats", x: 330, z: -130 },
  ],
};

/** Map ids in launch order (game-design.md › Maps). */
export const MAP_IDS = ["tide_flats", "wreck_yard", "basalt_ridge"] as const;
export type MapId = (typeof MAP_IDS)[number];

export const MAPS: Record<string, MapDef> = {
  tide_flats: TIDE_FLATS,
  wreck_yard: WRECK_YARD,
  basalt_ridge: BASALT_RIDGE,
};

export function getMapDef(id: string): MapDef {
  const def = MAPS[id];
  if (!def) throw new Error(`Unknown map: ${id}`);
  return def;
}
