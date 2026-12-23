// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { PING_LIFE, type Vec3, type WorldState } from "@steelmerc/shared";

export interface Ping {
  from: string;
  pos: Vec3;
  targetId: string | null;
}

/** Ping markers: an arrow over a spot or a suit, with who sent it and how far away it is. */
export class Pings {
  private live = new Map<string, { ping: Ping; el: HTMLDivElement; life: number }>();
  private v = new THREE.Vector3();

  constructor(private root: HTMLElement) {}

  get count(): number {
    return this.live.size;
  }

  /** One ping per pilot: a new one replaces the old. */
  add(ping: Ping): void {
    this.live.get(ping.from)?.el.remove();
    const el = document.createElement("div");
    el.className = `ping ${ping.targetId ? "enemy" : ""}`;
    this.root.appendChild(el);
    this.live.set(ping.from, { ping, el, life: PING_LIFE });
  }

  update(world: WorldState, camera: THREE.Camera, dt: number): void {
    for (const [from, p] of this.live) {
      p.life -= dt;
      const target = world.mechs.find((m) => m.id === p.ping.targetId);
      if (p.life <= 0 || target?.destroyed) {
        p.el.remove();
        this.live.delete(from);
        continue;
      }
      const at = target ? { ...target.pos, y: target.pos.y + 11 } : p.ping.pos;
      this.v.set(at.x, at.y + 1, at.z);
      const d = this.v.distanceTo(camera.position);
      this.v.project(camera);
      // Keep markers on screen: ones behind the camera sit at the edge they're nearest to.
      const back = this.v.z > 1;
      const x = Math.max(-0.92, Math.min(0.92, back ? (this.v.x > 0 ? -0.92 : 0.92) : this.v.x));
      const y = Math.max(-0.8, Math.min(0.85, back ? 0 : this.v.y));
      p.el.style.left = `${((x + 1) / 2) * 100}%`;
      p.el.style.top = `${((1 - y) / 2) * 100}%`;
      p.el.style.opacity = `${Math.min(1, p.life)}`;
      const name = world.mechs.find((m) => m.id === from)?.name ?? "";
      const text = `${name} · ${Math.round(d)} m`;
      if (p.el.textContent !== text) p.el.textContent = text;
    }
  }
}
