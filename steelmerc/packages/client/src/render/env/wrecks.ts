// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { WRECK_SCALE, type Wreck } from "@steelmerc/shared";
import { rng, shipHullTexture, shipLightsTexture, stainTexture } from "./textures";

/**
 * Crashed starships, one per map (`MapDef.wreck`), modeled on the owner's ship drawings: dark
 * panelled gunmetal hulls with glowing engines and light strips. Built from primitives in the
 * wreck's local frame (+z is the nose, meters, ground at y = 0) so they line up with the
 * colliders in `shared/src/constants/maps.ts` › WRECK_PARTS. Render-only.
 */

type Mat = "hull" | "dark" | "glow" | "glass" | "ember";

/** Collects pieces per material, then merges them into one mesh each (few draw calls). */
class Kit {
  private parts = new Map<Mat, THREE.BufferGeometry[]>();
  add(mat: Mat, geo: THREE.BufferGeometry, m: THREE.Matrix4): void {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes))
      if (k !== "position" && k !== "normal" && k !== "uv") g.deleteAttribute(k);
    if (!g.getAttribute("uv"))
      g.setAttribute(
        "uv",
        new THREE.BufferAttribute(new Float32Array(g.getAttribute("position").count * 2), 2),
      );
    g.applyMatrix4(m);
    g.clearGroups();
    g.computeVertexNormals();
    let list = this.parts.get(mat);
    if (!list) this.parts.set(mat, (list = []));
    list.push(g);
  }
  build(materials: Record<Mat, THREE.Material>, tile: number): THREE.Mesh[] {
    const out: THREE.Mesh[] = [];
    for (const [mat, list] of this.parts) {
      const geo = mergeGeometries(list)!;
      if (mat === "hull" || mat === "dark") boxUV(geo, tile);
      const mesh = new THREE.Mesh(geo, materials[mat]);
      mesh.castShadow = mat !== "glow" && mat !== "ember";
      mesh.receiveShadow = mat === "hull" || mat === "dark";
      out.push(mesh);
    }
    return out;
  }
}

/** World-scale UVs projected from the dominant normal axis (panels keep their size everywhere). */
function boxUV(geo: THREE.BufferGeometry, tile: number): void {
  const p = geo.getAttribute("position");
  const n = geo.getAttribute("normal");
  const uv = geo.getAttribute("uv");
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i));
    const ay = Math.abs(n.getY(i));
    const az = Math.abs(n.getZ(i));
    if (ay >= ax && ay >= az) uv.setXY(i, p.getX(i) / tile, p.getZ(i) / tile);
    else if (ax >= az) uv.setXY(i, p.getZ(i) / tile, p.getY(i) / tile);
    else uv.setXY(i, p.getX(i) / tile, p.getY(i) / tile);
  }
  uv.needsUpdate = true;
}

const M = () => new THREE.Matrix4();
const at = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, s = 1, sy = s, sz = s) =>
  M().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(s, sy, sz),
  );

/** A flat slab from an outline in the XZ plane (x, z points), between heights y0 and y1. */
function slab(
  outline: [number, number][],
  y0: number,
  y1: number,
  bevel = 0.5,
): THREE.BufferGeometry {
  const shape = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, z)));
  const depth = Math.max(0.1, y1 - y0 - bevel * 2);
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 1,
  });
  // Shape (x, y) extruded along +z  →  x, height, z.
  g.rotateX(Math.PI / 2);
  g.translate(0, y1 - bevel, 0);
  return g;
}

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

export interface WreckView {
  group: THREE.Group;
  update(time: number): void;
}

export function buildWreck(w: Wreck, groundColor: string): WreckView {
  const kit = new Kit();
  const rand = rng(w.kind.length * 977 + Math.round(w.x));
  const glowColor = { dreadnought: "#3d7dff", saucer: "#35d6ff", arrowhead: "#ff8a2a" }[w.kind];
  const glows: { mat: THREE.MeshBasicMaterial; base: number; flicker: number; phase: number }[] =
    [];
  const smokeAt: THREE.Vector3[] = [];
  const mounds: [number, number, number][] = []; // dirt or rubble heaped by the impact (x, z, size)

  const hullMat = new THREE.MeshStandardMaterial({
    map: shipHullTexture(),
    emissiveMap: shipLightsTexture(),
    emissive: new THREE.Color(glowColor),
    emissiveIntensity: 0.35,
    metalness: 0.25,
    roughness: 0.5,
  });
  const materials: Record<Mat, THREE.Material> = {
    hull: hullMat,
    dark: new THREE.MeshStandardMaterial({
      color: "#4a4c52",
      map: shipHullTexture(),
      metalness: 0.3,
      roughness: 0.9,
    }),
    glow: new THREE.MeshBasicMaterial({ color: glowColor, toneMapped: false }),
    glass: new THREE.MeshStandardMaterial({
      color: "#0e1822",
      metalness: 0.9,
      roughness: 0.08,
      side: THREE.DoubleSide,
    }),
    ember: new THREE.MeshBasicMaterial({ color: "#ff6a1a", toneMapped: false }),
  };
  glows.push(
    { mat: materials.glow as THREE.MeshBasicMaterial, base: 0.75, flicker: 0.25, phase: 0 },
    { mat: materials.ember as THREE.MeshBasicMaterial, base: 0.7, flicker: 0.3, phase: 2 },
  );

  /** Little boxes on a surface: vents, turrets, conduits. */
  const greebles = (
    n: number,
    x0: number,
    x1: number,
    z0: number,
    z1: number,
    y: number,
    m: THREE.Matrix4,
  ) => {
    for (let i = 0; i < n; i++) {
      const sx = 0.8 + rand() * 2.5;
      const sz = 0.8 + rand() * 3;
      const sy = 0.4 + rand() * 1.4;
      kit.add(
        "hull",
        box(sx, sy, sz),
        m.clone().multiply(at(x0 + rand() * (x1 - x0), y + sy / 2, z0 + rand() * (z1 - z0))),
      );
    }
  };

  if (w.kind === "dreadnought") {
    // The wedge battleship (drawing 1): layered armor tapering to a point, three big engine
    // nacelles at the stern, a long ram under the nose. Broken in two at z = 8.
    const hw = (z: number) => (17 * (70 - z)) / 130;
    const stern = M();
    // Stepped armor layers, each narrower than the one below and ending where it runs out of
    // width: a pyramid-like wedge in cross-section, highest at the stern.
    const LAYERS: [number, number, number][] = [
      [0, -2, 5],
      [2.5, 5, 9],
      [5, 9, 12.5],
      [8, 12.5, 16],
      [11, 16, 18.5],
    ];
    const layer = (
      inset: number,
      z0: number,
      zEnd: number,
      y0: number,
      y1: number,
      m: THREE.Matrix4,
      dz = 0,
    ) => {
      // The layer stops where it would get narrower than 1.5 m (hw is in stern coordinates).
      const z1 = Math.min(zEnd, 70 - (130 * (inset + 1.5)) / 17 - dz);
      if (z1 - z0 < 3) return;
      const h = (z: number) => Math.max(0.5, hw(z + dz) - inset);
      kit.add(
        "hull",
        slab(
          [
            [-h(z0), z0],
            [h(z0), z0],
            [h(z1), z1],
            [-h(z1), z1],
          ],
          y0,
          y1,
          0.5,
        ),
        m,
      );
    };
    for (const [i, [inset, y0, y1]] of LAYERS.entries())
      layer(inset, -60 + i * 2.5, 7, y0, y1, stern);
    // Segmented armor plates across the top layers, like the drawing's stepped ridges.
    for (let z = -50; z < 2; z += 7) {
      const top = z < -20 ? 18.5 : z < 0 ? 16 : 12.5;
      const half = Math.max(1.5, hw(z + 3) - (z < -20 ? 11 : z < 0 ? 8 : 5)) + 0.6;
      kit.add("hull", box(half * 2, 1.1, 5.6), at(0, top + 0.5, z + 3));
    }
    for (const side of [-1, 1])
      for (let z = -56; z < 4; z += 7)
        for (const [inset, y] of [
          [2.5, 9],
          [5, 12.5],
          [8, 16],
        ] as const) {
          const x = side * (hw(z + 3) - inset + 0.6);
          if (Math.abs(x) > 1.5 + 0.6)
            kit.add("hull", box(1.3, 1.2, 5.4), at(x, y + 0.2, z + 3, 0, side * 0.13, 0));
        }
    greebles(40, -5, 5, -54, -22, 18.5, stern);
    greebles(30, -8, 8, -20, 4, 12.5, stern);
    // Side armor bands with light strips (some dark: broken).
    for (const side of [-1, 1]) {
      for (let z = -56; z < 4; z += 10) {
        const x = side * (hw(z + 5) + 0.3);
        kit.add("hull", box(1.2, 3, 9), at(x, 3.5, z + 5, 0, side * 0.13, 0));
        if (rand() > 0.35)
          kit.add("glow", box(0.3, 0.35, 7), at(x + side * 0.65, 5.5, z + 5, 0, side * 0.13, 0));
      }
    }
    // Engines: three nacelles and nozzles; the left one is dead.
    for (const [i, x] of [-11, 0, 11].entries()) {
      kit.add(
        "hull",
        slab(
          [
            [-4.5, -74],
            [4.5, -74],
            [4.5, -56],
            [-4.5, -56],
          ],
          0,
          9,
          0.8,
        ),
        at(x, 0, 0),
      );
      kit.add(
        "dark",
        new THREE.CylinderGeometry(3.7, 4.2, 2.5, 20, 1, true),
        at(x, 4.5, -75, Math.PI / 2),
      );
      kit.add("dark", new THREE.TorusGeometry(3.7, 0.5, 8, 24), at(x, 4.5, -76.2));
      if (i !== 0) {
        kit.add("glow", new THREE.CircleGeometry(3.1, 24), at(x, 4.5, -75.6, 0, Math.PI));
        kit.add("glow", new THREE.TorusGeometry(2.0, 0.25, 6, 24), at(x, 4.5, -75.8));
      } else kit.add("dark", new THREE.CircleGeometry(3.2, 24), at(x, 4.5, -75.4, 0, Math.PI));
    }
    // Small side thrusters.
    for (const x of [-16, 16]) {
      kit.add("hull", box(3, 3, 8), at(x, 2.5, -62));
      kit.add("glow", new THREE.CircleGeometry(1.1, 16), at(x, 2.5, -66.1, 0, Math.PI));
    }

    // The nose section, dropped and swung at the break (matches the collider parts' 0.07 yaw).
    const nose = at(0.8, -0.8, 10, 0.05, 0.07, 0.04);
    const noseOutline = (inset: number, z0: number, z1: number): [number, number][] => [
      [-(hw(z0 + 10) - inset), z0],
      [hw(z0 + 10) - inset, z0],
      [Math.max(0.4, hw(z1 + 10) - inset), z1],
      [-Math.max(0.4, hw(z1 + 10) - inset), z1],
    ];
    for (const [i, [inset, y0, y1]] of LAYERS.slice(0, 3).entries())
      layer(inset, i * 2, 60, y0 - 1, y1 - 1 - i * 0.6, nose, 10);
    kit.add("hull", slab(noseOutline(0, 0, 60), -2, 2), nose);
    greebles(16, -3, 3, 2, 22, 10.3, nose);
    // The ram under the nose, running out into the pool.
    kit.add("hull", new THREE.ConeGeometry(2.4, 34, 8), at(0, 0.2, 66, Math.PI / 2 - 0.02));
    kit.add("hull", box(3.5, 3, 20), at(0, 0.8, 48, 0.02));

    // The break: dark torn bulkheads, bent ribs, embers.
    kit.add("dark", box(2 * hw(8) - 1, 8, 0.6), at(0, 3, 7.4));
    kit.add("dark", box(2 * hw(10) - 1, 7, 0.6), nose.clone().multiply(at(0, 2.2, 0.4)));
    for (let i = 0; i < 9; i++) {
      const x = -8 + i * 2;
      kit.add(
        "dark",
        box(0.5, 0.5, 4 + rand() * 3),
        at(x, 1 + rand() * 7, 8.5, rand() - 0.5, rand() - 0.5, 0),
      );
    }
    for (let i = 0; i < 5; i++)
      kit.add(
        "ember",
        box(0.25, 0.25, 1.5 + rand() * 2),
        at(-7 + rand() * 14, 0.5 + rand() * 6, 7.0, 0, 0, rand()),
      );
    // Torn-off plates hanging at the break and blown out of the top.
    for (let i = 0; i < 6; i++)
      kit.add(
        "hull",
        box(4 + rand() * 4, 0.4, 3 + rand() * 3),
        at(-8 + rand() * 16, 9 + rand() * 4, 2 + rand() * 6, rand() - 0.5, rand(), rand() - 0.5),
      );
    kit.add("dark", box(9, 2, 7), at(-3, 18, -36)); // a hole blown in the top
    kit.add("ember", box(6, 0.3, 4), at(-3, 18.9, -36));
    smokeAt.push(new THREE.Vector3(0, 12, 8), new THREE.Vector3(-3, 19, -36));
    // Sand drifted against the hull sides.
    for (let i = 0; i < 16; i++) {
      const z = -55 + rand() * 60;
      const side = rand() > 0.5 ? 1 : -1;
      mounds.push([side * (hw(z) + 1.5 + rand() * 2), z, 2.5 + rand() * 2.5]);
    }
  } else if (w.kind === "saucer") {
    // The saucer (drawing 2): a wide disc, a raised ring, a glass dome, cyan light bands.
    // Tilted 10° with its +z edge plowed into the ground after skidding in from −z.
    const tilt = at(0, 1.2, 0, 0.17, 0, 0.05);
    const prof = (pts: [number, number][]) => pts.map(([r, y]) => new THREE.Vector2(r, y));
    kit.add(
      "hull",
      new THREE.LatheGeometry(
        prof([
          [0.01, -2],
          [22, -2],
          [31, 0.4],
          [35.4, 2.6],
          [36, 3.4],
          [35.4, 4.4],
          [30, 5.8],
          [21, 7.4],
          [14, 8.2],
          [0.01, 8.3],
        ]),
        72,
      ),
      tilt,
    );
    // Raised ring and its inner step.
    kit.add(
      "hull",
      new THREE.TorusGeometry(25, 1.2, 8, 72),
      tilt.clone().multiply(at(0, 7.0, 0, Math.PI / 2)),
    );
    kit.add(
      "hull",
      new THREE.CylinderGeometry(15.5, 17, 1.6, 48),
      tilt.clone().multiply(at(0, 8.9, 0)),
    );
    // Glow bands at the rim and underneath, broken into arcs (dead sections).
    for (let i = 0; i < 7; i++) {
      const a0 = (i / 7) * Math.PI * 2 + rand() * 0.2;
      const arc = 0.45 + rand() * 0.35;
      kit.add(
        "glow",
        new THREE.TorusGeometry(35.9, 0.35, 6, 24, arc),
        tilt.clone().multiply(at(0, 3.4, 0, Math.PI / 2, 0, a0)),
      );
      if (rand() > 0.3)
        kit.add(
          "glow",
          new THREE.TorusGeometry(29, 0.3, 6, 20, arc * 0.8),
          tilt.clone().multiply(at(0, -0.2, 0, Math.PI / 2, 0, a0 + 0.3)),
        );
    }
    // The dome, cracked open on one side, with frame ribs.
    const domeAt = tilt.clone().multiply(at(0, 9.6, 0, 0, 0, 0, 1, 0.75, 1));
    kit.add(
      "glass",
      new THREE.SphereGeometry(12, 32, 12, 0.9, Math.PI * 2 - 0.9, 0, Math.PI / 2),
      domeAt,
    );
    kit.add("dark", new THREE.SphereGeometry(11.4, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), domeAt);
    for (let i = 0; i < 8; i++)
      kit.add(
        "hull",
        new THREE.TorusGeometry(12.05, 0.25, 4, 24, Math.PI / 2),
        domeAt.clone().multiply(at(0, 0, 0, 0, (i / 8) * Math.PI * 2 + 0.1, Math.PI / 2)),
      );
    kit.add(
      "hull",
      new THREE.TorusGeometry(12.1, 0.3, 4, 48),
      domeAt.clone().multiply(at(0, 5, 0, Math.PI / 2, 0, 0, 0.88, 0.88, 1)),
    );
    // Deck structures around the dome.
    for (let i = 0; i < 10; i++) {
      const a = rand() * Math.PI * 2;
      const r = 17 + rand() * 6;
      kit.add(
        "hull",
        box(2 + rand() * 4, 1 + rand() * 1.5, 2 + rand() * 3),
        tilt.clone().multiply(at(Math.cos(a) * r, 8 + rand(), Math.sin(a) * r, 0, -a)),
      );
    }
    // A torn gash in the deck toward the buried edge, with embers and bent plates.
    const gash = tilt.clone().multiply(at(8, 6.6, 22, 0, 0.5));
    kit.add("dark", box(6, 1.5, 12), gash);
    kit.add("ember", box(4, 0.2, 9), gash.clone().multiply(at(0, 0.8, 0)));
    for (let i = 0; i < 5; i++)
      kit.add(
        "hull",
        box(3 + rand() * 3, 0.35, 2 + rand() * 3),
        gash
          .clone()
          .multiply(
            at(
              -3 + rand() * 6,
              1.5 + rand(),
              -5 + rand() * 10,
              rand() - 0.5,
              rand(),
              (rand() - 0.5) * 1.4,
            ),
          ),
      );
    smokeAt.push(new THREE.Vector3(8, 9, 22), new THREE.Vector3(-4, 11, 2));
    // Ground pushed up in front of the buried edge, and a furrow behind.
    for (let i = 0; i < 16; i++)
      mounds.push([-26 + rand() * 52, 36 + rand() * 7, 2 + rand() * 3.5]);
  } else {
    // The arrowhead (drawing 3): a cigar fuselage with a glowing orange engine, swept delta
    // wings and forward spikes. Nose-first into the ridge, tail up; the left wing lies apart.
    const body = at(0, 7, 0, 0.28);
    const prof: [number, number][] = [
      [0.01, -29],
      [4.4, -28.6],
      [5.6, -25],
      [6.4, -16],
      [6.4, -4],
      [5.4, 8],
      [3.6, 18],
      [1.4, 27],
      [0.01, 31],
    ];
    const lathe = new THREE.LatheGeometry(
      prof.map(([r, z]) => new THREE.Vector2(r, z)),
      16,
    );
    lathe.rotateX(Math.PI / 2); // lathe runs along y; turn it to run along z
    kit.add("hull", lathe, body);
    // Armor ribs around the fuselage.
    for (let z = -22; z < 14; z += 6)
      kit.add(
        "hull",
        new THREE.TorusGeometry(6.2 - Math.max(0, z - 4) * 0.08, 0.45, 6, 16),
        body.clone().multiply(at(0, 0, z)),
      );
    // Engine: dark nozzle ring with an orange core and rings.
    kit.add(
      "dark",
      new THREE.TorusGeometry(4.3, 0.9, 8, 24),
      body.clone().multiply(at(0, 0, -28.8)),
    );
    kit.add(
      "glow",
      new THREE.CircleGeometry(3.6, 24),
      body.clone().multiply(at(0, 0, -29.1, 0, Math.PI)),
    );
    kit.add(
      "dark",
      new THREE.TorusGeometry(2.4, 0.18, 6, 24),
      body.clone().multiply(at(0, 0, -29.25)),
    );
    kit.add(
      "dark",
      new THREE.TorusGeometry(1.2, 0.18, 6, 20),
      body.clone().multiply(at(0, 0, -29.3)),
    );
    // Right wing: a swept delta. Left: a jagged stub; the wing itself lies on the ground.
    const wing: [number, number][] = [
      [5, 12],
      [34, -24],
      [27, -27],
      [5, -16],
    ];
    kit.add("hull", slab(wing, -0.8, 0.8, 0.3), body.clone().multiply(at(0, -1, 0, 0, 0, -0.12)));
    kit.add("glow", box(0.3, 0.3, 14), body.clone().multiply(at(18, -0.1, -6, 0, -0.6, -0.12)));
    kit.add(
      "hull",
      slab(
        [
          [-5, 10],
          [-10, 2],
          [-8, -1],
          [-12, -6],
          [-5, -14],
        ],
        -0.8,
        0.8,
        0.3,
      ),
      body.clone().multiply(at(0, -1, 0)),
    );
    kit.add("ember", box(0.4, 0.4, 10), body.clone().multiply(at(-10, -1, 0, 0, 0.3)));
    const fallen = at(-40, 1.1, -18, 0.06, 1.1 + Math.PI, 0.1);
    kit.add(
      "hull",
      slab(wing.map(([x, z]) => [x - 18, z + 6]) as [number, number][], -0.8, 0.8, 0.3),
      fallen,
    );
    // Forward spikes and tail blades (the drawing's forward-swept points).
    for (const [x, y, len] of [
      [3.5, 3, 20],
      [-3.5, 3, 18],
      [0, -4, 16],
    ] as const)
      kit.add(
        "hull",
        new THREE.ConeGeometry(1.1, len, 6),
        body.clone().multiply(at(x, y, 10 + len / 2, Math.PI / 2 - 0.05)),
      );
    const fin: [number, number][] = [
      [-0.6, -27],
      [0.6, -27],
      [0.6, -8],
      [-0.6, -16],
    ];
    kit.add("hull", slab(fin, 5, 16, 0.2), body.clone().multiply(at(0, 0, 0, 0, 0, 0, 1, 1, 1)));
    for (const s of [-1, 1])
      kit.add("hull", slab(fin, 5, 12, 0.2), body.clone().multiply(at(0, 0, 0, 0, 0, s * 2.1)));
    greebles(18, -3, 3, -20, 10, 6, body);
    smokeAt.push(new THREE.Vector3(0, 4, 28), new THREE.Vector3(-8, 6, 2));
    // Basalt rubble heaped around the buried nose.
    for (let i = 0; i < 18; i++)
      mounds.push([-14 + rand() * 28, 24 + rand() * 12, 1.5 + rand() * 3.5]);
  }

  const group = new THREE.Group();
  for (const m of kit.build(materials, 18)) group.add(m);

  // Debris: hull shards scattered around, and dirt or rubble mounds from the impact.
  const shardGeo = box(1, 1, 1);
  const shards = new THREE.InstancedMesh(shardGeo, materials.dark, 45);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < 45; i++) {
    const a = rand() * Math.PI * 2;
    const r = 30 + rand() * 45;
    m4.copy(
      at(
        Math.cos(a) * r,
        0.2,
        Math.sin(a) * r * 1.4,
        rand() - 0.5,
        rand() * 6,
        rand() - 0.5,
        1,
        1,
        1,
      ),
    );
    m4.multiply(M().makeScale(0.8 + rand() * 2.5, 0.2 + rand() * 0.3, 0.6 + rand() * 1.8));
    shards.setMatrixAt(i, m4);
  }
  shards.castShadow = shards.receiveShadow = true;
  group.add(shards);
  const moundGeo = new THREE.IcosahedronGeometry(1, 0);
  const moundMat = new THREE.MeshStandardMaterial({
    color: groundColor,
    roughness: 1,
    flatShading: true,
  });
  const heaps = new THREE.InstancedMesh(moundGeo, moundMat, mounds.length);
  mounds.forEach(([x, z, s], i) =>
    heaps.setMatrixAt(
      i,
      at(x, 0, z, rand() * 0.3, rand() * 6, rand() * 0.3, s * 1.5, s * 0.45, s * 1.1),
    ),
  );
  heaps.castShadow = heaps.receiveShadow = true;
  group.add(heaps);

  // Scorch marks under and around the hull; for the saucer, the furrow it plowed.
  const scorchMat = new THREE.MeshBasicMaterial({
    map: stainTexture(7),
    color: "#141210",
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
  });
  const scorch = (x: number, z: number, sx: number, sz: number) => {
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), scorchMat);
    d.position.set(x, 0.06, z);
    d.scale.set(sx, 1, sz);
    d.renderOrder = 1;
    group.add(d);
  };
  if (w.kind === "dreadnought") scorch(0, -10, 70, 160);
  if (w.kind === "saucer") {
    scorch(0, 0, 100, 100);
    scorch(0, -110, 34, 150); // the furrow behind it
  }
  if (w.kind === "arrowhead") scorch(0, 10, 70, 90);

  // Smoke: soft puffs rising from the damage, looping.
  const smokeMat = new THREE.SpriteMaterial({
    map: stainTexture(8),
    color: "#3a3a3c",
    transparent: true,
    depthWrite: false,
    opacity: 0.5,
  });
  const puffs: { s: THREE.Sprite; from: THREE.Vector3; t0: number; drift: number }[] = [];
  for (const [k, from] of smokeAt.entries())
    for (let i = 0; i < 9; i++) {
      const s = new THREE.Sprite(smokeMat.clone());
      group.add(s);
      puffs.push({ s, from, t0: i / 9 + k * 0.37, drift: rand() * Math.PI * 2 });
    }

  group.position.set(w.x, 0, w.z);
  group.scale.setScalar(WRECK_SCALE);
  group.rotation.y = w.yaw;

  return {
    group,
    update(time: number) {
      for (const g of glows) {
        const f =
          g.base +
          g.flicker *
            Math.max(0, Math.sin(time * 7 + g.phase) * Math.sin(time * 2.3 + g.phase * 3));
        g.mat.color.set(g.mat === materials.ember ? "#ff6a1a" : glowColor).multiplyScalar(f);
      }
      hullMat.emissiveIntensity = 0.3 + 0.08 * Math.sin(time * 1.7);
      const LIFE = 9;
      for (const p of puffs) {
        const t = (time / LIFE + p.t0) % 1;
        p.s.position.set(
          p.from.x + Math.cos(p.drift) * t * 6 + t * 10,
          p.from.y + t * 38,
          p.from.z + Math.sin(p.drift) * t * 6,
        );
        const size = 4 + t * 22;
        p.s.scale.set(size, size, 1);
        (p.s.material as THREE.SpriteMaterial).opacity =
          0.55 * Math.sin(Math.PI * t) * (1 - t * 0.4);
      }
    },
  };
}
