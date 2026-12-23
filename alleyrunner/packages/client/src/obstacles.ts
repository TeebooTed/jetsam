// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import {
  OBSTACLES,
  OBSTACLE_HALF_WIDTH,
  laneX,
  type Obstacle,
  type ObstacleKind,
} from "@alleyrunner/shared";
import { Kit, at, ball, box, cyl, rbox, tileUv, toonTex } from "./toon";

/**
 * Obstacle models, sized to their simulation boxes (track.ts OBSTACLES) so what the player sees
 * is what they hit: crates and low fences to jump, hanging shop signs and steam pipes to slide
 * under, parked cars and brick walls to go around. Pooled by kind.
 */

const W = OBSTACLE_HALF_WIDTH * 2;

function tex(
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D) => void,
): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const woodTex = tex(128, 128, (c) => {
  c.fillStyle = "#8a6238";
  c.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 32) {
    c.fillStyle = "rgba(0,0,0,.35)";
    c.fillRect(0, y, 128, 3);
    for (let i = 0; i < 30; i++) {
      c.fillStyle = `rgba(60,35,15,${0.15 + Math.random() * 0.2})`;
      c.fillRect(Math.random() * 128, y + 4 + Math.random() * 26, 20 + Math.random() * 40, 1);
    }
  }
  c.strokeStyle = "#5a3d20";
  c.lineWidth = 8;
  c.strokeRect(4, 4, 120, 120);
  c.beginPath();
  c.moveTo(8, 8);
  c.lineTo(120, 120);
  c.stroke();
});

const brickTex = tex(128, 128, (c) => {
  c.fillStyle = "#6e3b2e";
  c.fillRect(0, 0, 128, 128);
  c.fillStyle = "#3b2520";
  for (let y = 0; y < 128; y += 12) {
    c.fillRect(0, y, 128, 2);
    for (let x = (y / 12) % 2 ? 0 : 12; x < 128; x += 24) c.fillRect(x, y, 2, 12);
  }
  // Original street art: abstract shapes and a harbor gull, no words or real tags.
  c.globalAlpha = 0.8;
  c.fillStyle = "#3df2ff";
  c.beginPath();
  c.arc(40, 70, 18, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#ff3d7f";
  c.fillRect(64, 50, 40, 14);
  c.strokeStyle = "#ffd23d";
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(70, 95);
  c.quadraticCurveTo(82, 82, 94, 95);
  c.quadraticCurveTo(106, 82, 118, 95);
  c.stroke();
});

const SIGN_WORDS = ["NOODLES", "BAIT SHOP", "LOW BRIDGE", "WATCH YOUR HEAD", "DUCK!", "HARBOR TEA"];
const signTex = (word: string) =>
  tex(256, 128, (c) => {
    c.fillStyle = "#1c2230";
    c.fillRect(0, 0, 256, 128);
    c.strokeStyle = "#ffd23d";
    c.lineWidth = 8;
    c.strokeRect(6, 6, 244, 116);
    c.fillStyle = "#ffe9a8";
    c.font = "bold 40px ui-rounded, system-ui, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(word, 128, 66, 230);
  });
const signTexes = SIGN_WORDS.map(signTex);

const CAR_COLORS = [0xb83a3a, 0x3a6ab8, 0xd8b03a, 0x3a9a6a, 0x8a8a96, 0xe07a2a];

const woodMat = toonTex(woodTex);
const brickMat = toonTex(brickTex);
/** Yellow and black hazard stripes. */
const hazardTex = tex(64, 16, (c) => {
  c.fillStyle = "#ffd23d";
  c.fillRect(0, 0, 64, 16);
  c.fillStyle = "#1a1a1a";
  for (let x = -16; x < 64; x += 16) {
    c.beginPath();
    c.moveTo(x, 16);
    c.lineTo(x + 8, 16);
    c.lineTo(x + 16, 0);
    c.lineTo(x + 8, 0);
    c.fill();
  }
});
hazardTex.wrapS = hazardTex.wrapT = THREE.RepeatWrapping;
const hazardMat = toonTex(hazardTex);
const signFaces = signTexes.map((t) => new THREE.MeshBasicMaterial({ map: t }));

/** Cel-shaded and outlined, like the characters (toon.ts), so everything you can hit pops. */
export function build(kind: ObstacleKind, variant: number): THREE.Group {
  const g = new THREE.Group();
  const kit = new Kit();
  const d = OBSTACLES[kind];
  const depth = d.depth;
  switch (kind) {
    case "crate": {
      // Two wooden crates side by side, one a little askew, with a crowbar-dented lid.
      for (const s of [-1, 1])
        kit.addTex(
          g,
          at(
            box(W / 2 - 0.06, d.yMax, depth),
            [(s * W) / 4, d.yMax / 2, depth / 2],
            [0, s * 0.05, 0],
          ),
          woodMat,
          0xffffff,
          true,
        );
      break;
    }
    case "fence": {
      // A low wooden barrier: posts with feet, a plain rail and a hazard-striped top rail.
      for (const x of [-W / 2 + 0.08, W / 2 - 0.08]) {
        kit.add(g, at(box(0.12, d.yMax, 0.12), [x, d.yMax / 2, depth / 2]), 0x8a6a3a);
        kit.add(g, at(box(0.16, 0.08, depth + 0.3), [x, 0.04, depth / 2]), 0x6a4a2a);
      }
      kit.add(g, at(box(W, 0.14, 0.07), [0, 0.38, depth / 2]), 0x9a7a4a);
      kit.addTex(
        g,
        tileUv(at(box(W, 0.24, 0.08), [0, d.yMax - 0.14, depth / 2]), W, 1, 0.5),
        hazardMat,
        0xffffff,
        true,
      );
      break;
    }
    case "sign": {
      // A shop sign hanging on chains across the lane, its face lit, looking back at the runner.
      const h = d.yMax - d.yMin;
      kit.add(g, at(box(W, h, depth * 0.5), [0, (d.yMin + d.yMax) / 2, depth / 2]), 0x1c2230);
      kit.add(g, at(box(W + 0.08, 0.08, depth * 0.55), [0, d.yMax, depth / 2]), 0x8a8f98);
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(W - 0.12, h - 0.12),
        signFaces[variant % signFaces.length]!,
      );
      face.position.set(0, (d.yMin + d.yMax) / 2, depth / 2 - depth * 0.25 - 0.006);
      face.rotation.y = Math.PI;
      g.add(face);
      for (const x of [-W / 2 + 0.2, W / 2 - 0.2])
        kit.add(
          g,
          at(cyl(0.025, 0.025, 4.5 - d.yMax, 5), [x, d.yMax + (4.5 - d.yMax) / 2, depth / 2]),
          0x8a8f98,
          false,
        );
      kit.add(g, at(box(W + 0.6, 0.12, 0.12), [0, 4.5, depth / 2]), 0x3a3d44);
      break;
    }
    case "pipe": {
      // A rusty steam pipe across the lane on two brackets, with flanges and a red valve wheel.
      const r = (d.yMax - d.yMin) / 2;
      const y = (d.yMin + d.yMax) / 2;
      kit.add(g, at(cyl(r, r, W + 0.4, 14), [0, y, depth / 2], [0, 0, Math.PI / 2]), 0x9a6a4a);
      for (const x of [-W / 4, W / 4])
        kit.add(
          g,
          at(cyl(r + 0.04, r + 0.04, 0.1, 14), [x, y, depth / 2], [0, 0, Math.PI / 2]),
          0x6a4a34,
        );
      for (const x of [-W / 2 - 0.1, W / 2 + 0.1])
        kit.add(g, at(box(0.14, d.yMax, 0.14), [x, d.yMax / 2, depth / 2]), 0x3a3d44);
      kit.add(g, at(cyl(0.04, 0.04, 0.16, 6), [0.4, d.yMax + 0.05, depth / 2]), 0x3a3d44);
      kit.add(
        g,
        at(
          new THREE.TorusGeometry(0.16, 0.035, 6, 14),
          [0.4, d.yMax + 0.13, depth / 2],
          [Math.PI / 2, 0, 0],
        ),
        0xd8342a,
      );
      break;
    }
    case "car": {
      // A chunky cartoon car parked facing the runner: headlights on low, chrome bumpers.
      const paint = CAR_COLORS[variant % CAR_COLORS.length]!;
      kit.add(g, at(rbox(W - 0.1, 0.72, depth, 0.16), [0, 0.6, depth / 2]), paint);
      kit.add(g, at(rbox(W - 0.4, 0.62, depth * 0.52, 0.14), [0, 1.22, depth * 0.53]), paint);
      kit.add(
        g,
        at(box(W - 0.5, 0.5, 0.02), [0, 1.22, depth * 0.27 - 0.01], [-0.35, 0, 0]),
        0x22324a,
        false,
      );
      kit.add(
        g,
        at(box(0.08, 0.42, 0.03), [-0.3, 1.25, depth * 0.27 - 0.03], [-0.35, 0, 0.3]),
        0x8fb0d8,
        false,
      );
      for (const s of [-1, 1]) {
        kit.add(
          g,
          at(box(0.02, 0.42, depth * 0.4), [s * ((W - 0.4) / 2 + 0.01), 1.22, depth * 0.53]),
          0x22324a,
          false,
        );
        kit.add(g, at(rbox(0.1, 0.08, 0.14, 0.03), [s * (W / 2), 1.0, depth * 0.3]), paint);
      }
      for (const z of [-0.02, depth + 0.02])
        kit.add(g, at(rbox(W, 0.16, 0.12, 0.05), [0, 0.3, z]), 0xc0c4cc);
      for (const x of [-W / 2 + 0.12, W / 2 - 0.12])
        for (const z of [0.85, depth - 0.85]) {
          kit.add(g, at(cyl(0.34, 0.34, 0.24, 14), [x, 0.34, z], [0, 0, Math.PI / 2]), 0x18181c);
          kit.add(
            g,
            at(cyl(0.15, 0.15, 0.25, 10), [x, 0.34, z], [0, 0, Math.PI / 2]),
            0x9a9ea8,
            false,
          );
        }
      for (const x of [-0.62, 0.62]) {
        kit.glow(g, at(ball(0.13, 10, 8), [x, 0.68, 0.0], [0, 0, 0], [1.1, 0.8, 0.5]), 0xfff0c0);
        kit.glow(g, at(ball(0.1, 8, 6), [x, 0.68, depth], [0, 0, 0], [1.3, 0.7, 0.5]), 0xd83030);
      }
      kit.add(g, at(box(0.5, 0.16, 0.02), [0, 0.42, -0.06]), 0xe8e4d0, false);
      break;
    }
    case "wall": {
      // A brick wall with street art (original shapes, no words), and a concrete cap.
      kit.addTex(
        g,
        at(box(W, d.yMax, depth), [0, d.yMax / 2, depth / 2]),
        brickMat,
        0xffffff,
        true,
      );
      kit.add(g, at(box(W + 0.14, 0.14, depth + 0.14), [0, d.yMax + 0.07, depth / 2]), 0x6a6d75);
      break;
    }
  }
  kit.build();
  return g;
}

/** Obstacle meshes kept in step with the simulation's obstacles (by id), pooled by kind. */
export class ObstacleViews {
  private live = new Map<number, THREE.Group>();
  private pool = new Map<ObstacleKind, THREE.Group[]>();

  constructor(private parent: THREE.Object3D) {}

  sync(obstacles: readonly Obstacle[], worldX: (simX: number) => number): void {
    const seen = new Set<number>();
    for (const o of obstacles) {
      seen.add(o.id);
      let v = this.live.get(o.id);
      // Never show a model of the wrong kind (ids restart with every run).
      if (v && v.userData.kind !== o.kind) {
        this.release(o.id, v);
        v = undefined;
      }
      if (!v) {
        v = this.pool.get(o.kind)?.pop() ?? build(o.kind, o.id);
        v.userData.kind = o.kind;
        v.visible = true;
        this.parent.add(v);
        this.live.set(o.id, v);
      }
      v.position.set(worldX(laneX(o.lane)), 0, o.z);
      // A hit obstacle stays, knocked slightly askew.
      v.rotation.z = o.hit ? 0.12 : 0;
    }
    for (const [id, v] of this.live) if (!seen.has(id)) this.release(id, v);
  }

  /** A new run: every model goes back to the pool. */
  reset(): void {
    for (const [id, v] of this.live) this.release(id, v);
  }

  private release(id: number, v: THREE.Group): void {
    this.live.delete(id);
    v.visible = false;
    const k = v.userData.kind as ObstacleKind;
    if (!this.pool.has(k)) this.pool.set(k, []);
    this.pool.get(k)!.push(v);
  }
}
