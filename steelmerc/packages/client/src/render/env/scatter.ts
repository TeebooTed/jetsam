// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import type { MapDef } from "@steelmerc/shared";
import { rng, stainTexture } from "./textures";

/**
 * Small set dressing scattered over a map: pebbles, driftwood, weed, barrels, tires, scrap,
 * rubble, scrub and ground stains. Render-only and below knee height, so it never needs a
 * collider; it stays out of water (unless it belongs at the shore), rocks and blocks.
 */

type Spot = "open" | "shore" | "nearRock" | "nearBlock";

interface Prop {
  geo: () => THREE.BufferGeometry;
  colors: string[];
  count: number;
  /** Uniform scale range, then per-axis stretch. */
  scale: [number, number];
  stretch?: [number, number, number];
  spot: Spot;
  /** Lay it on its side, tilt randomly, sink into the ground (fraction of height). */
  lie?: boolean;
  tilt?: number;
  sink?: number;
  /** Ground decal (flat, transparent stain) instead of a solid prop. */
  decal?: { seed: number; opacity: number };
  flat?: boolean;
  roughness?: number;
  metalness?: number;
  castShadow?: boolean;
}

const lump = (detail: number, seed: number) => () => {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const r = rng(seed);
  const p = g.getAttribute("position");
  const seen = new Map<string, number>();
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
    let k = seen.get(key);
    if (k === undefined) seen.set(key, (k = 0.75 + r() * 0.4));
    p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
};
const decal = () => new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

const PROPS: Record<string, Prop[]> = {
  tide_flats: [
    {
      geo: lump(0, 1),
      colors: ["#77706a", "#6a645d", "#857c70", "#5c5852"],
      count: 1600,
      scale: [0.25, 0.9],
      stretch: [1, 0.55, 1],
      spot: "open",
      sink: 0.3,
      flat: true,
    },
    {
      geo: lump(1, 2),
      colors: ["#6d655c", "#5e5850", "#7a7166"],
      count: 220,
      scale: [0.9, 1.9],
      stretch: [1.2, 0.7, 1],
      spot: "nearRock",
      sink: 0.35,
      flat: true,
      castShadow: true,
    },
    {
      geo: () => new THREE.CylinderGeometry(0.22, 0.3, 1, 7, 1),
      colors: ["#a39582", "#8f816e", "#b3a691"],
      count: 140,
      scale: [1, 1],
      stretch: [1, 4, 1],
      spot: "open",
      lie: true,
      sink: 0.3,
      flat: true,
      castShadow: true,
    },
    {
      geo: lump(1, 3),
      colors: ["#4a5434", "#56583a", "#44482e", "#5e5634"],
      count: 1400,
      scale: [0.25, 0.8],
      stretch: [1.8, 0.15, 0.8],
      spot: "shore",
      sink: 0.4,
    },
    {
      geo: decal,
      colors: ["#7c6a48"],
      count: 260,
      scale: [5, 16],
      spot: "open",
      decal: { seed: 1, opacity: 0.35 },
    },
    {
      geo: decal,
      colors: ["#5a5a3a"],
      count: 160,
      scale: [6, 14],
      spot: "shore",
      decal: { seed: 2, opacity: 0.45 },
    },
  ],
  wreck_yard: [
    {
      geo: () => new THREE.CylinderGeometry(0.6, 0.6, 1.8, 12, 1),
      colors: ["#2f5f8a", "#a8432f", "#3f6b45", "#c48a2a", "#5a5a5a", "#7a3a22"],
      count: 320,
      scale: [1, 1],
      spot: "nearBlock",
      sink: 0,
      tilt: 0.06,
      metalness: 0.4,
      roughness: 0.6,
      castShadow: true,
    },
    {
      geo: () => new THREE.CylinderGeometry(0.6, 0.6, 1.8, 12, 1),
      colors: ["#7a3a22", "#5a5a5a", "#2f5f8a"],
      count: 90,
      scale: [1, 1],
      spot: "open",
      lie: true,
      sink: 0,
      metalness: 0.4,
      roughness: 0.6,
      castShadow: true,
    },
    {
      geo: () => new THREE.TorusGeometry(0.8, 0.32, 8, 16).rotateX(Math.PI / 2),
      colors: ["#1e1e1f", "#262626"],
      count: 160,
      scale: [0.9, 1.3],
      spot: "nearBlock",
      sink: 0,
      tilt: 0.15,
      roughness: 0.95,
      castShadow: true,
    },
    {
      geo: () => new THREE.BoxGeometry(1, 1, 1),
      colors: ["#6b3b26", "#7d4a2e", "#5a5048", "#4a5458"],
      count: 360,
      scale: [1, 1],
      stretch: [3.2, 0.12, 2.2],
      spot: "open",
      tilt: 0.35,
      sink: 0.2,
      metalness: 0.5,
      roughness: 0.7,
      flat: true,
      castShadow: true,
    },
    {
      geo: () => new THREE.CylinderGeometry(0.55, 0.55, 1, 12, 1, true),
      colors: ["#5d4636", "#4e4a46", "#6b3b26"],
      count: 70,
      scale: [1, 1],
      stretch: [1, 9, 1],
      spot: "open",
      lie: true,
      sink: 0.2,
      metalness: 0.5,
      castShadow: true,
    },
    {
      geo: lump(0, 4),
      colors: ["#7a766c", "#8c877b", "#5f5b54", "#6e5340"],
      count: 1400,
      scale: [0.2, 0.7],
      stretch: [1, 0.5, 1],
      spot: "open",
      sink: 0.3,
      flat: true,
    },
    {
      geo: decal,
      colors: ["#1d1b19"],
      count: 260,
      scale: [3, 12],
      spot: "open",
      decal: { seed: 3, opacity: 0.55 },
    },
    {
      geo: decal,
      colors: ["#7a4a2a"],
      count: 180,
      scale: [3, 9],
      spot: "nearBlock",
      decal: { seed: 4, opacity: 0.45 },
    },
  ],
  basalt_ridge: [
    {
      geo: lump(0, 5),
      colors: ["#36353a", "#2e2d31", "#45403d", "#3b3433"],
      count: 1500,
      scale: [0.6, 1.8],
      stretch: [1, 0.7, 1],
      spot: "nearBlock",
      sink: 0.3,
      flat: true,
      castShadow: true,
    },
    {
      geo: lump(0, 6),
      colors: ["#36353a", "#45403d", "#2e2d31"],
      count: 1300,
      scale: [0.3, 1.1],
      stretch: [1, 0.6, 1],
      spot: "open",
      sink: 0.3,
      flat: true,
    },
    {
      geo: () => new THREE.ConeGeometry(0.7, 1.3, 6, 1),
      colors: ["#6a6a3c", "#7a6a44", "#5a5a36", "#8a7a52"],
      count: 700,
      scale: [0.6, 1.4],
      stretch: [1, 0.8, 1],
      spot: "open",
      sink: 0.1,
      tilt: 0.2,
      flat: true,
    },
    {
      geo: decal,
      colors: ["#9a948a"],
      count: 260,
      scale: [6, 18],
      spot: "open",
      decal: { seed: 5, opacity: 0.4 },
    },
    {
      geo: decal,
      colors: ["#3a2a26"],
      count: 140,
      scale: [5, 12],
      spot: "nearBlock",
      decal: { seed: 6, opacity: 0.5 },
    },
  ],
};

/** Is (x, z) clear of water, rocks and blocks by `margin` meters? */
function clear(map: MapDef, x: number, z: number, margin: number): boolean {
  for (const w of map.water) if (Math.hypot(x - w.x, z - w.z) < w.radius + margin) return false;
  for (const r of map.rocks) if (Math.hypot(x - r.x, z - r.z) < r.radius + margin) return false;
  for (const b of map.blocks) {
    const dx = x - b.x;
    const dz = z - b.z;
    const c = Math.cos(b.yaw);
    const s = Math.sin(b.yaw);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    if (Math.abs(lx) < b.w / 2 + margin && Math.abs(lz) < b.d / 2 + margin) return false;
  }
  return true;
}

function pickSpot(
  map: MapDef,
  spot: Spot,
  r: () => number,
  margin: number,
): [number, number] | null {
  const half = map.size / 2 + 120;
  for (let tries = 0; tries < 12; tries++) {
    let x: number;
    let z: number;
    if (spot === "shore" && map.water.length) {
      const w = map.water[Math.floor(r() * map.water.length)]!;
      const a = r() * Math.PI * 2;
      const d = w.radius + r() * r() * 7;
      x = w.x + Math.cos(a) * d;
      z = w.z + Math.sin(a) * d;
    } else if (spot === "nearRock" && map.rocks.length) {
      const k = map.rocks[Math.floor(r() * map.rocks.length)]!;
      const a = r() * Math.PI * 2;
      const d = k.radius + 1 + r() * r() * 12;
      x = k.x + Math.cos(a) * d;
      z = k.z + Math.sin(a) * d;
    } else if (spot === "nearBlock" && map.blocks.length) {
      const b = map.blocks[Math.floor(r() * map.blocks.length)]!;
      if (b.y0) continue; // tunnel roofs and spans: nothing to lean on
      // A point just outside one of the block's sides.
      const side = Math.floor(r() * 4);
      const t = r() - 0.5;
      const out = 1 + r() * r() * 8;
      const lx = side < 2 ? (side ? 1 : -1) * (b.w / 2 + out) : t * b.w;
      const lz = side >= 2 ? (side === 3 ? 1 : -1) * (b.d / 2 + out) : t * b.d;
      const c = Math.cos(b.yaw);
      const s = Math.sin(b.yaw);
      x = b.x + lx * c + lz * s;
      z = b.z - lx * s + lz * c;
    } else {
      x = (r() * 2 - 1) * half;
      z = (r() * 2 - 1) * half;
    }
    if (clear(map, x, z, margin)) return [x, z];
  }
  return null;
}

export function buildScatter(map: MapDef, castShadows: boolean): THREE.Group {
  const group = new THREE.Group();
  const props = PROPS[map.id] ?? PROPS.tide_flats!;
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const sv = new THREE.Vector3();
  const pv = new THREE.Vector3();
  const color = new THREE.Color();
  props.forEach((p, pi) => {
    const r = rng(1000 + pi * 97 + map.id.length * 13);
    const geo = p.geo();
    geo.computeBoundingBox();
    const height = geo.boundingBox!.max.y - geo.boundingBox!.min.y;
    const material: THREE.Material = p.decal
      ? new THREE.MeshLambertMaterial({
          map: stainTexture(p.decal.seed),
          transparent: true,
          opacity: p.decal.opacity,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        })
      : new THREE.MeshStandardMaterial({
          flatShading: p.flat ?? false,
          roughness: p.roughness ?? 0.9,
          metalness: p.metalness ?? 0.05,
        });
    const mesh = new THREE.InstancedMesh(geo, material, p.count);
    let n = 0;
    for (let i = 0; i < p.count; i++) {
      const s = p.scale[0] + r() * (p.scale[1] - p.scale[0]);
      const spot = pickSpot(map, p.spot, r, p.decal ? 0.5 : s * 1.2);
      if (!spot) continue;
      const [sx, sy, sz] = p.stretch ?? [1, 1, 1];
      sv.set(s * sx, s * sy, s * sz);
      const tilt = p.tilt ?? 0;
      e.set((r() - 0.5) * tilt * 2, r() * Math.PI * 2, (r() - 0.5) * tilt * 2);
      if (p.lie) e.set(Math.PI / 2 + (r() - 0.5) * 0.2, r() * Math.PI * 2, 0, "YXZ");
      q.setFromEuler(e);
      // Full vertical extent once placed: a lying prop rests on its side (its x radius).
      const h = p.lie ? geo.boundingBox!.max.x * 2 * sv.x : sv.y * height;
      const y = p.decal ? 0.04 + (i % 7) * 0.004 : h * (0.5 - (p.sink ?? 0));
      pv.set(spot[0], y, spot[1]);
      mesh.setMatrixAt(n, m4.compose(pv, q, sv));
      color.set(p.colors[Math.floor(r() * p.colors.length)]!);
      if (!p.decal) color.offsetHSL(0, 0, (r() - 0.5) * 0.06);
      mesh.setColorAt(n, color);
      n++;
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.castShadow = castShadows && !!p.castShadow;
    mesh.receiveShadow = !p.decal;
    if (p.decal) mesh.renderOrder = 1;
    mesh.computeBoundingSphere();
    group.add(mesh);
  });
  return group;
}
