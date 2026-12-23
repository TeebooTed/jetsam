// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { laneX, type Pickup, type PickupKind } from "@alleyrunner/shared";
import { OUTLINE, TOON, at, cyl, mergeColored } from "./toon";

/**
 * Bottle caps and power-ups (docs/game-plan.md › Rewards and power-ups): spinning caps, bigger
 * glowing gold caps, and a little model for each power-up. Collected ones fly to the runner.
 */

const std = (color: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.4, flatShading: true, ...o });

/** A bottle cap: a crimped rim and a printed face (gold caps bigger and brighter). */
function capGeo(gold: boolean, line: boolean): THREE.BufferGeometry {
  const r = gold ? 0.32 : 0.2;
  const parts = [
    {
      geo: at(cyl(r, r, 0.07, 16), [0, 0, 0], [Math.PI / 2, 0, 0]),
      color: gold ? 0xffc928 : 0xd8dce4,
    },
  ];
  if (!line)
    for (const z of [-1, 1]) {
      parts.push({
        geo: at(cyl(r * 0.72, r * 0.72, 0.01, 16), [0, 0, z * 0.036], [Math.PI / 2, 0, 0]),
        color: gold ? 0xfff0a0 : 0xd8342a,
      });
      parts.push({
        geo: at(cyl(r * 0.3, r * 0.3, 0.012, 12), [0, 0, z * 0.038], [Math.PI / 2, 0, 0]),
        color: gold ? 0xffc928 : 0xf4f0e6,
      });
    }
  return mergeColored(parts);
}

/** All caps of one kind drawn at once (instanced), cel-shaded and outlined. */
class CapBatch {
  readonly mesh: THREE.InstancedMesh;
  readonly line: THREE.InstancedMesh;
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();
  private n = 0;
  constructor(parent: THREE.Object3D, gold: boolean) {
    this.mesh = new THREE.InstancedMesh(capGeo(gold, false), gold ? CAP_GOLD : TOON, 256);
    this.line = new THREE.InstancedMesh(capGeo(gold, true), OUTLINE, 256);
    for (const im of [this.mesh, this.line]) {
      im.frustumCulled = false;
      im.count = 0;
      parent.add(im);
    }
  }
  begin(): void {
    this.n = 0;
  }
  put(p: THREE.Vector3, spin: number, scale: number): void {
    if (this.n >= 256) return;
    this.m.compose(
      p,
      this.q.setFromEuler(this.e.set(0, spin, 0)),
      new THREE.Vector3(scale, scale, scale),
    );
    this.mesh.setMatrixAt(this.n, this.m);
    this.line.setMatrixAt(this.n, this.m);
    this.n++;
  }
  end(): void {
    for (const im of [this.mesh, this.line]) {
      im.count = this.n;
      im.instanceMatrix.needsUpdate = true;
    }
  }
}
/** Gold caps glow a little on their own (no light of their own: lights coming and going stall). */
const CAP_GOLD = TOON.clone();
CAP_GOLD.emissive = new THREE.Color(0x5a3a00);

function powerMesh(kind: PickupKind): THREE.Group {
  const g = new THREE.Group();
  switch (kind) {
    case "spring": {
      // A sneaker on a coiled spring.
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.5), std(0xf3f3ef));
      shoe.position.y = 0.2;
      g.add(shoe);
      const coil = new THREE.Mesh(
        new THREE.TubeGeometry(
          new THREE.CatmullRomCurve3(
            Array.from(
              { length: 24 },
              (_, i) =>
                new THREE.Vector3(
                  Math.cos(i * 0.9) * 0.1,
                  -0.1 + i * 0.012,
                  Math.sin(i * 0.9) * 0.1,
                ),
            ),
          ),
          60,
          0.015,
          4,
        ),
        std(0x9aa3b0, { metalness: 0.8 }),
      );
      g.add(coil);
      break;
    }
    case "skate": {
      const deck = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.85), std(0xe0302a));
      g.add(deck);
      for (const z of [-0.28, 0.28])
        for (const x of [-0.12, 0.12]) {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 8), std(0xf3e9c8));
          w.rotation.z = Math.PI / 2;
          w.position.set(x, -0.06, z);
          g.add(w);
        }
      g.rotation.x = -0.5;
      break;
    }
    case "magnet": {
      const u = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.07, 6, 12, Math.PI), std(0xd8282a));
      u.rotation.z = Math.PI;
      g.add(u);
      for (const x of [-0.2, 0.2]) {
        const tip = new THREE.Mesh(
          new THREE.BoxGeometry(0.14, 0.12, 0.14),
          std(0xe8e8e8, { metalness: 0.7 }),
        );
        tip.position.set(x, 0.04, 0);
        g.add(tip);
      }
      break;
    }
    case "whistle": {
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 0.2, 10),
        std(0xd8dde4, { metalness: 0.9, roughness: 0.2 }),
      );
      body.rotation.x = Math.PI / 2;
      g.add(body);
      const mouth = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.06, 0.22),
        std(0xd8dde4, { metalness: 0.9 }),
      );
      mouth.position.set(0, 0.06, 0.18);
      g.add(mouth);
      break;
    }
    case "heart": {
      const shape = new THREE.Shape();
      shape.moveTo(0, -0.18);
      shape.bezierCurveTo(-0.32, 0.02, -0.18, 0.26, 0, 0.1);
      shape.bezierCurveTo(0.18, 0.26, 0.32, 0.02, 0, -0.18);
      const m = new THREE.Mesh(
        new THREE.ExtrudeGeometry(shape, {
          depth: 0.08,
          bevelEnabled: true,
          bevelSize: 0.02,
          bevelThickness: 0.02,
        }),
        std(0xff3a4a, { emissive: 0x400008 }),
      );
      m.position.z = -0.04;
      m.scale.setScalar(1.3);
      g.add(m);
      break;
    }
  }
  // A soft halo so power-ups stand out from the caps.
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.5, 20),
    new THREE.MeshBasicMaterial({
      color: 0x9cfff0,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    }),
  );
  halo.name = "halo";
  g.add(halo);
  return g;
}

export class PickupViews {
  /** Power-ups (models), and caps (positions only: drawn by the batches). */
  private live = new Map<
    number,
    { g: THREE.Group | null; pos: THREE.Vector3; taken: number; gold: boolean }
  >();
  private caps: CapBatch;
  private golds: CapBatch;
  constructor(private parent: THREE.Object3D) {
    this.caps = new CapBatch(parent, false);
    this.golds = new CapBatch(parent, true);
  }

  reset(): void {
    for (const v of this.live.values()) if (v.g) this.parent.remove(v.g);
    this.live.clear();
    this.caps.begin();
    this.caps.end();
    this.golds.begin();
    this.golds.end();
  }

  sync(
    pickups: readonly Pickup[],
    time: number,
    runner: THREE.Vector3,
    worldX: (x: number) => number,
    dt: number,
  ): void {
    const seen = new Set<number>();
    this.caps.begin();
    this.golds.begin();
    const target = new THREE.Vector3(runner.x, runner.y + 1.1, runner.z + 0.3);
    for (const p of pickups) {
      seen.add(p.id);
      let v = this.live.get(p.id);
      if (!v) {
        const isCap = p.kind === "cap" || p.kind === "gold";
        const g = isCap ? null : powerMesh(p.kind);
        const pos = new THREE.Vector3(worldX(laneX(p.lane)), p.y, p.z);
        if (g) {
          g.position.copy(pos);
          this.parent.add(g);
        }
        v = { g, pos, taken: 0, gold: p.kind === "gold" };
        this.live.set(p.id, v);
      }
      let scale = 1;
      if (p.taken) {
        // Collected: fly to the runner and shrink away.
        v.taken += dt;
        const k = Math.min(1, v.taken / 0.18);
        v.pos.lerp(target, Math.min(1, k * 0.6 + 0.2));
        scale = Math.max(0.01, 1 - k);
        if (k >= 1) {
          if (v.g) v.g.visible = false;
          continue;
        }
      } else v.pos.y = p.y + Math.sin(time * 3 + p.id) * 0.08;
      const spin = time * 3 + p.id;
      if (!v.g) {
        (v.gold ? this.golds : this.caps).put(v.pos, spin, scale);
        continue;
      }
      const g = v.g;
      g.position.copy(v.pos);
      g.scale.setScalar(scale);
      g.rotation.y = spin;
      const halo = g.getObjectByName("halo");
      if (halo) {
        halo.rotation.y = -g.rotation.y;
        halo.scale.setScalar(1 + Math.sin(time * 5) * 0.08);
      }
    }
    this.caps.end();
    this.golds.end();
    for (const [id, v] of this.live)
      if (!seen.has(id)) {
        if (v.g) this.parent.remove(v.g);
        this.live.delete(id);
      }
  }
}
