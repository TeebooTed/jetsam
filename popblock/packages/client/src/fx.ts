// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { Container, Graphics, Sprite, type Renderer, type Texture } from "pixi.js";

/**
 * Pooled particles for shards, confetti and sparks: plain sprites from one small white texture,
 * tinted per particle, so a full board-clear burst stays cheap on a mid-range phone.
 * Purely visual: Math.random is fine here (never used by the rules).
 */

interface P {
  s: Sprite;
  vx: number;
  vy: number;
  vr: number;
  g: number;
  drag: number;
  life: number;
  max: number;
  size: number;
  /** Confetti flutters: its width swings as it spins. */
  flutter: number;
  live: boolean;
}

export interface Burst {
  x: number;
  y: number;
  color: number;
  count: number;
  /** Starting speed, px/s. */
  speed: number;
  size: number;
  life: number;
  gravity?: number;
  /** Bias the spray: a direction (radians) and spread (radians, 2π for all round). */
  dir?: number;
  spread?: number;
  flutter?: boolean;
  shape?: "square" | "spark";
}

const MAX = 600;

export class Particles {
  readonly view = new Container();
  private pool: P[] = [];
  private square: Texture;
  private spark: Texture;

  constructor(renderer: Renderer) {
    this.square = renderer.generateTexture(
      new Graphics().roundRect(0, 0, 16, 16, 3).fill(0xffffff),
    );
    this.spark = renderer.generateTexture(new Graphics().circle(8, 8, 8).fill(0xffffff));
  }

  burst(b: Burst): void {
    for (let i = 0; i < b.count; i++) {
      const p = this.get();
      if (!p) return;
      const a = (b.dir ?? 0) + (Math.random() - 0.5) * (b.spread ?? Math.PI * 2);
      const v = b.speed * (0.45 + Math.random() * 0.75);
      p.s.texture = b.shape === "spark" ? this.spark : this.square;
      p.s.tint = b.color;
      p.s.position.set(b.x + (Math.random() - 0.5) * 6, b.y + (Math.random() - 0.5) * 6);
      p.s.rotation = Math.random() * Math.PI;
      p.s.alpha = 1;
      p.vx = Math.cos(a) * v;
      p.vy = Math.sin(a) * v;
      p.vr = (Math.random() - 0.5) * 14;
      p.g = b.gravity ?? 900;
      p.drag = b.flutter ? 2.2 : 0.8;
      p.max = b.life * (0.7 + Math.random() * 0.4);
      p.life = 0;
      p.size = b.size * (0.6 + Math.random() * 0.6);
      p.flutter = b.flutter ? 6 + Math.random() * 8 : 0;
      p.s.visible = true;
      p.live = true;
    }
  }

  private get(): P | null {
    const free = this.pool.find((p) => !p.live);
    if (free) return free;
    if (this.pool.length >= MAX) return null;
    const s = new Sprite(this.square);
    s.anchor.set(0.5);
    this.view.addChild(s);
    const p: P = {
      s,
      vx: 0,
      vy: 0,
      vr: 0,
      g: 0,
      drag: 0,
      life: 0,
      max: 1,
      size: 1,
      flutter: 0,
      live: false,
    };
    this.pool.push(p);
    return p;
  }

  update(dt: number): void {
    for (const p of this.pool) {
      if (!p.live) continue;
      p.life += dt;
      const k = p.life / p.max;
      if (k >= 1) {
        p.live = false;
        p.s.visible = false;
        continue;
      }
      const d = Math.exp(-p.drag * dt);
      p.vx *= d;
      p.vy = p.vy * d + p.g * dt;
      p.s.x += p.vx * dt;
      p.s.y += p.vy * dt;
      p.s.rotation += p.vr * dt;
      const sc = (p.size / 16) * (1 - k * 0.5);
      p.s.scale.set(p.flutter ? sc * Math.cos(p.life * p.flutter) : sc, sc);
      p.s.alpha = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
    }
  }

  get active(): number {
    return this.pool.filter((p) => p.live).length;
  }
}
