// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import {
  DECK_THICKNESS,
  LANE_WIDTH,
  PLANK_LENGTH,
  laneX,
  type Platform,
} from "@alleyrunner/shared";
import { Kit, at, box, cyl, toonTex } from "./toon";

/**
 * Raised paths (docs/game-plan.md › Elevation): dumpsters and rows of trash cans (low tops),
 * construction scaffolding (high tops), and the wooden planks leaned against them as ramps.
 * Sized to the simulation's platforms so what the player sees is what they run on.
 */

const W = LANE_WIDTH - 0.3;
const DUMPSTER = [0x2f7a4a, 0x2a5a9a, 0x9a4a2a];
const METAL = 0x8a929e;

function plankTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#c89a62";
  ctx.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(90,55,25,${0.1 + Math.random() * 0.25})`;
    ctx.fillRect(
      Math.random() * 64,
      Math.random() * 256,
      1 + Math.random() * 2,
      30 + Math.random() * 80,
    );
  }
  ctx.fillStyle = "rgba(40,25,10,.6)";
  for (const y of [20, 236]) ctx.fillRect(8, y, 48, 6);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const plankMat = toonTex(plankTexture());

/** A plank from (z0, h0) to (z1, h1), leaned in the lane (its own group, so it can bend). */
function plank(z0: number, h0: number, z1: number, h1: number): THREE.Group {
  const len = Math.hypot(z1 - z0, h1 - h0);
  const g = new THREE.Group();
  g.position.set(0, (h0 + h1) / 2 - 0.04, (z0 + z1) / 2);
  g.rotation.x = -Math.atan2(h1 - h0, z1 - z0);
  const kit = new Kit();
  kit.addTex(g, box(W * 0.8, 0.08, len), plankMat, 0xffffff, true);
  for (const k of [-0.3, 0, 0.3])
    kit.add(g, at(box(W * 0.8, 0.04, 0.08), [0, 0.06, k * len]), 0x7a5430, false);
  kit.build();
  return g;
}

/** Cel-shaded and outlined, like the characters (toon.ts). */
export function build(p: Platform): THREE.Group {
  const g = new THREE.Group();
  const kit = new Kit();
  const len = p.z1 - p.z0;
  if (p.kind === "dumpster") {
    // A row of dumpsters end to end: lids shut, a rim, side handles, little wheels.
    const n = Math.max(1, Math.round(len / 3));
    const seg = len / n;
    for (let i = 0; i < n; i++) {
      const color = DUMPSTER[(p.id + i) % DUMPSTER.length]!;
      const zc = p.z0 + seg * i + seg / 2;
      kit.add(g, at(box(W, p.h - 0.25, seg - 0.14), [0, (p.h - 0.25) / 2 + 0.17, zc]), color);
      kit.add(g, at(box(W + 0.12, 0.1, seg - 0.06), [0, p.h - 0.05, zc]), 0x1d2a22);
      kit.add(g, at(box(W + 0.14, 0.12, seg - 0.1), [0, p.h - 0.3, zc]), 0x5a6068);
      for (const s of [-1, 1]) {
        kit.add(g, at(box(0.06, 0.08, seg * 0.5), [s * (W / 2 + 0.06), p.h - 0.55, zc]), 0x3a3d44);
        for (const z of [-1, 1])
          kit.add(
            g,
            at(
              cyl(0.09, 0.09, 0.08, 10),
              [s * (W / 2 - 0.2), 0.09, zc + z * (seg / 2 - 0.3)],
              [0, 0, Math.PI / 2],
            ),
            0x18181c,
          );
      }
      // A stencilled stripe on the front.
      kit.add(
        g,
        at(box(W * 0.6, 0.12, 0.02), [0, p.h * 0.55, p.z0 + seg * i + 0.06]),
        0xe8e4d0,
        false,
      );
    }
  } else if (p.kind === "cans") {
    // Rows of dented metal trash cans with ridges and lids, tops level.
    const n = Math.max(1, Math.round(len / 0.9));
    const seg = len / n;
    for (let i = 0; i < n; i++)
      for (const x of [-W / 4, W / 4]) {
        const z = p.z0 + seg * i + seg / 2;
        kit.add(
          g,
          at(cyl(0.42, 0.37, p.h - 0.08, 14), [x, (p.h - 0.08) / 2, z], [0, i + x, 0]),
          METAL,
        );
        for (const y of [0.3, 0.75])
          kit.add(g, at(cyl(0.43, 0.43, 0.04, 14), [x, y * (p.h - 0.08), z]), 0x6a7280, false);
        kit.add(g, at(cyl(0.46, 0.46, 0.08, 14), [x, p.h - 0.04, z]), 0x6c727a);
        kit.add(g, at(box(0.2, 0.06, 0.05), [x, p.h + 0.03, z]), 0x4a4e56, false);
      }
  } else {
    // Scaffolding: a plank deck on a frame of poles and cross-braces, open underneath.
    kit.add(
      g,
      at(box(W + 0.2, DECK_THICKNESS, len), [0, p.h - DECK_THICKNESS / 2, p.z0 + len / 2]),
      0x7a5a38,
    );
    for (let z = p.z0; z <= p.z1 + 0.01; z += 1.2)
      kit.add(
        g,
        at(box(W + 0.2, 0.03, 1.05), [0, p.h + 0.01, Math.min(z + 0.6, p.z1 - 0.5)]),
        0xb08a58,
        false,
      );
    const nPoles = Math.max(2, Math.round(len / 3) + 1);
    for (let i = 0; i < nPoles; i++) {
      const z = p.z0 + (len * i) / (nPoles - 1);
      for (const x of [-W / 2 - 0.1, W / 2 + 0.1])
        kit.add(g, at(cyl(0.055, 0.055, p.h + 1, 8), [x, (p.h + 1) / 2, z]), METAL);
      if (i < nPoles - 1) {
        const x = (i % 2 ? -1 : 1) * (W / 2 + 0.1);
        kit.add(
          g,
          at(
            cyl(0.03, 0.03, Math.hypot(len / (nPoles - 1), p.h - 0.4), 5),
            [x, p.h / 2, z + len / (nPoles - 1) / 2],
            [Math.atan2(len / (nPoles - 1), p.h - 0.4) * (i % 2 ? 1 : -1), 0, 0],
          ),
          METAL,
          false,
        );
      }
    }
    // Guard rail and a toe board (orange, so the edge reads) on the outer side.
    kit.add(g, at(box(0.06, 0.06, len), [-W / 2 - 0.1, p.h + 1, p.z0 + len / 2]), METAL);
    kit.add(g, at(box(0.04, 0.18, len), [-W / 2 - 0.1, p.h + 0.1, p.z0 + len / 2]), 0xe07a2a);
  }
  kit.build();
  if (p.plankIn) {
    const m = plank(p.z0 - PLANK_LENGTH, p.plankFrom, p.z0, p.h);
    m.userData.plank = "in";
    g.add(m);
  }
  if (p.plankDown) {
    const m = plank(p.z1, p.h, p.z1 + PLANK_LENGTH, p.plankTo);
    m.userData.plank = "down";
    g.add(m);
  }
  return g;
}

export class PlatformViews {
  private live = new Map<number, THREE.Group>();
  private platforms: readonly Platform[] = [];
  /** Planks bending under the runner: the mesh, its rest height and time left. */
  private bending: { mesh: THREE.Object3D; y: number; t: number }[] = [];
  constructor(private parent: THREE.Object3D) {}

  /** The plank the runner just ran onto (lane, z) bends slightly under their weight. */
  bend(lane: number, z: number): void {
    for (const p of this.platforms) {
      if (p.lane !== lane) continue;
      const onIn = p.plankIn && z >= p.z0 - PLANK_LENGTH - 0.5 && z <= p.z0 + 0.5;
      const onDown = p.plankDown && z >= p.z1 - 0.5 && z <= p.z1 + PLANK_LENGTH + 0.5;
      if (!onIn && !onDown) continue;
      const g = this.live.get(p.id);
      const plankMesh = g?.children.find((c) => c.userData.plank === (onIn ? "in" : "down"));
      if (plankMesh && !this.bending.some((b) => b.mesh === plankMesh))
        this.bending.push({ mesh: plankMesh, y: plankMesh.position.y, t: 0.35 });
    }
  }

  update(dt: number): void {
    for (const b of [...this.bending]) {
      b.t -= dt;
      const k = Math.max(0, b.t / 0.35);
      b.mesh.position.y = b.y - Math.sin(k * Math.PI) * 0.08;
      if (b.t <= 0) {
        b.mesh.position.y = b.y;
        this.bending.splice(this.bending.indexOf(b), 1);
      }
    }
  }

  reset(): void {
    for (const g of this.live.values()) this.parent.remove(g);
    this.live.clear();
    this.bending = [];
  }

  sync(platforms: readonly Platform[], worldX: (simX: number) => number): void {
    this.platforms = platforms;
    const seen = new Set<number>();
    for (const p of platforms) {
      seen.add(p.id);
      let g = this.live.get(p.id);
      if (!g) {
        g = build(p);
        g.position.x = worldX(laneX(p.lane));
        this.parent.add(g);
        this.live.set(p.id, g);
      }
    }
    for (const [id, g] of this.live)
      if (!seen.has(id)) {
        this.parent.remove(g);
        this.live.delete(id);
      }
  }
}
