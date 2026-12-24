// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";

/**
 * Cartoon effects (docs/game-plan.md › Setting, tone and animations): comic star bursts where
 * strikes land, dizzy stars, bursts of bottle caps, a trash can for a beaten thug, a drain for a
 * beaten rat, and the pile of garbage bags a runner trips into at the end. All slapstick: no blood,
 * nobody seriously hurt. Visual only.
 */

function canvasTex(size: number, draw: (c: CanvasRenderingContext2D) => void): THREE.CanvasTexture {
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A comic impact star: a jagged yellow burst with a white heart and an inked outline. */
const burstTex = canvasTex(128, (c) => {
  const pts = 12;
  c.beginPath();
  for (let i = 0; i <= pts * 2; i++) {
    const a = (i / (pts * 2)) * Math.PI * 2;
    const r = i % 2 ? 30 : 60 - (i % 4) * 4;
    c.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
  }
  c.closePath();
  c.fillStyle = "#ffd23d";
  c.fill();
  c.lineWidth = 5;
  c.strokeStyle = "#2a1606";
  c.stroke();
  c.beginPath();
  c.arc(64, 64, 18, 0, Math.PI * 2);
  c.fillStyle = "#fff8d8";
  c.fill();
});

const starTex = canvasTex(64, (c) => {
  c.beginPath();
  for (let i = 0; i <= 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const r = i % 2 ? 12 : 28;
    c.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r);
  }
  c.closePath();
  c.fillStyle = "#ffe066";
  c.fill();
  c.lineWidth = 3;
  c.strokeStyle = "#5a3a06";
  c.stroke();
});

/** A bottle cap: a crimped gold disc. */
const capTex = canvasTex(64, (c) => {
  c.beginPath();
  for (let i = 0; i <= 42; i++) {
    const a = (i / 42) * Math.PI * 2;
    const r = i % 2 ? 26 : 30;
    c.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r);
  }
  c.closePath();
  c.fillStyle = "#e2b33c";
  c.fill();
  c.beginPath();
  c.arc(32, 32, 18, 0, Math.PI * 2);
  c.fillStyle = "#f6d571";
  c.fill();
  c.lineWidth = 2;
  c.strokeStyle = "#8a6512";
  c.stroke();
});

/** A soft puff of street dust. */
const puffTex = canvasTex(64, (c) => {
  const g = c.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, "rgba(190,186,200,0.9)");
  g.addColorStop(0.6, "rgba(170,168,186,0.45)");
  g.addColorStop(1, "rgba(160,160,180,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 64, 64);
});

interface Live {
  obj: THREE.Object3D;
  t: number;
  life: number;
  tick: (o: THREE.Object3D, k: number, dt: number) => void;
}

export class Fx {
  private live: Live[] = [];
  constructor(private scene: THREE.Scene) {}

  private add(obj: THREE.Object3D, life: number, tick: Live["tick"]): void {
    this.scene.add(obj);
    this.live.push({ obj, t: 0, life, tick });
  }

  /** A comic star burst at the point of contact (or a soft fade with reduced motion). */
  burst(pos: THREE.Vector3, reduced: boolean): void {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: burstTex, transparent: true, depthTest: false }),
    );
    s.position.copy(pos);
    s.renderOrder = 10;
    this.add(s, reduced ? 0.3 : 0.28, (o, k) => {
      const m = (o as THREE.Sprite).material;
      if (reduced) {
        o.scale.setScalar(0.9);
        m.opacity = 1 - k;
      } else {
        o.scale.setScalar(0.4 + 1.1 * Math.min(1, k * 3));
        m.rotation = k * 0.6;
        m.opacity = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
      }
    });
  }

  /**
   * Dust kicked up from the ground: `n` puffs thrown outward at `speed`, carried `drift` m/s along
   * the alley, slowing as they spread.
   */
  puff(pos: THREE.Vector3, n: number, speed: number, drift = 0): void {
    for (let i = 0; i < n; i++) {
      const mat = new THREE.SpriteMaterial({
        map: puffTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.4,
      });
      const s = new THREE.Sprite(mat);
      s.position.copy(pos);
      const a = ((i + Math.random()) / n) * Math.PI * 2;
      const v = new THREE.Vector3(
        Math.cos(a) * speed,
        0.4 + Math.random() * 0.4,
        Math.sin(a) * speed + drift,
      );
      const size = 0.25 + Math.random() * 0.15;
      this.add(s, 0.4, (o, k, dt) => {
        v.multiplyScalar(Math.exp(-dt * 5));
        o.position.addScaledVector(v, dt);
        o.scale.setScalar(size * (1 + k * 1.8));
        mat.opacity = 0.4 * (1 - k);
        if (k >= 1) mat.dispose();
      });
    }
  }

  /** Dizzy stars circling a point that moves (a rat's head). */
  dizzy(follow: () => THREE.Vector3 | null, life: number): void {
    const g = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTex, transparent: true }));
      s.scale.setScalar(0.22);
      g.add(s);
    }
    this.add(g, life, (o, k) => {
      const p = follow();
      if (!p) return;
      o.position.copy(p);
      o.children.forEach((c, i) => {
        const a = k * 18 + (i / 3) * Math.PI * 2;
        c.position.set(Math.cos(a) * 0.3, 0.1 + Math.sin(a * 2) * 0.03, Math.sin(a) * 0.3);
      });
    });
  }

  /** Bottle caps bursting from a point (the mugger's loot sack). */
  caps(pos: THREE.Vector3, n = 14): void {
    for (let i = 0; i < n; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: capTex, transparent: true }));
      s.scale.setScalar(0.22);
      s.position.copy(pos);
      const v = new THREE.Vector3(
        (Math.random() - 0.5) * 4,
        3 + Math.random() * 3,
        (Math.random() - 0.5) * 4,
      );
      this.add(s, 1, (o, k, dt) => {
        v.y -= 12 * dt;
        o.position.addScaledVector(v, dt);
        if (o.position.y < pos.y - 1.3) {
          o.position.y = pos.y - 1.3;
          v.multiplyScalar(0.4);
          v.y = Math.abs(v.y);
        }
        (o as THREE.Sprite).material.rotation += dt * 8;
        (o as THREE.Sprite).material.opacity = k < 0.8 ? 1 : 1 - (k - 0.8) / 0.2;
      });
    }
  }

  /** A dented trash can a beaten thug tumbles into (it stays a while). */
  trashCan(pos: THREE.Vector3): void {
    const g = new THREE.Group();
    const can = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.42, 1.0, 10, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0x8a9098,
        metalness: 0.6,
        roughness: 0.5,
        side: THREE.DoubleSide,
        flatShading: true,
      }),
    );
    can.position.y = 0.5;
    g.add(can);
    const bottom = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 10),
      new THREE.MeshStandardMaterial({ color: 0x2a2c30 }),
    );
    bottom.rotation.x = -Math.PI / 2;
    bottom.position.y = 0.02;
    g.add(bottom);
    const lid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.06, 10),
      new THREE.MeshStandardMaterial({ color: 0x6c727a, metalness: 0.6 }),
    );
    lid.position.set(0.7, 0.04, 0.2);
    lid.rotation.z = 0.2;
    g.add(lid);
    g.position.copy(pos);
    this.add(g, 2.5, (o, k) => {
      o.scale.setScalar(k < 0.08 ? k / 0.08 : 1);
    });
  }

  /** A drain grate a beaten rat dives into. */
  drain(pos: THREE.Vector3): void {
    const g = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.04, 0.6),
      new THREE.MeshStandardMaterial({ color: 0x202226, metalness: 0.7, roughness: 0.4 }),
    );
    g.position.copy(pos);
    this.add(g, 2, () => undefined);
  }

  /** The pile of garbage bags a runner trips into at the end of a run. */
  bags(pos: THREE.Vector3): void {
    const g = new THREE.Group();
    const m = new THREE.MeshStandardMaterial({
      color: 0x141518,
      roughness: 0.25,
      metalness: 0.1,
      flatShading: true,
    });
    for (let i = 0; i < 7; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.45, 7, 6), m);
      b.scale.set(1, 0.7 + Math.random() * 0.2, 0.9);
      b.position.set(
        (Math.random() - 0.5) * 1.6,
        0.3 + (i > 4 ? 0.4 : 0),
        (Math.random() - 0.5) * 1.2,
      );
      g.add(b);
    }
    g.position.copy(pos);
    this.add(g, 30, () => undefined);
  }

  update(dt: number): void {
    for (const l of [...this.live]) {
      l.t += dt;
      const k = Math.min(1, l.t / l.life);
      l.tick(l.obj, k, dt);
      if (k >= 1) {
        this.scene.remove(l.obj);
        this.live.splice(this.live.indexOf(l), 1);
      }
    }
  }

  clear(): void {
    for (const l of this.live) this.scene.remove(l.obj);
    this.live = [];
  }
}
