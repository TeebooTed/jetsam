// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { MechState, SimEvent, WorldState } from "@steelmerc/shared";
import { settings } from "../settings";

const MARK_LIFE = 0.22; // s
const KILL_LIFE = 1.6;
const ARC_LIFE = 1.1;
const ZONE_NAME = (z: string) => z.replace("_", " ");

/**
 * Combat feedback: a marker on the reticle when a shot lands (gold when it breaks a part, red for
 * a kill), a line naming what happened, arcs showing where incoming fire came from, a red edge
 * when hit, and camera shake. Presentation only.
 */
export class Feedback {
  private mark = document.createElement("div");
  private callout = document.createElement("div");
  private edge = document.createElement("div");
  private arcs: { el: HTMLDivElement; from: string; life: number }[] = [];
  private markLife = 0;
  private callLife = 0;
  private hurt = 0;
  private shake = 0;

  constructor(private root: HTMLElement) {
    this.mark.className = "hitmark";
    this.mark.innerHTML = `<svg width="44" height="44" viewBox="0 0 44 44" stroke="currentColor" stroke-width="3" fill="none"><path d="M8 8l8 8M36 8l-8 8M8 36l8-8M36 36l-8-8"/></svg>`;
    this.callout.className = "callout";
    this.edge.className = "hurt-edge";
    root.append(this.edge, this.mark, this.callout);
  }

  private show(kind: "" | "part" | "kill", life: number): void {
    this.mark.className = `hitmark ${kind}`;
    this.markLife = life;
  }

  onEvents(events: readonly SimEvent[], world: WorldState, meId: string): void {
    const name = (id: string) => world.mechs.find((m) => m.id === id)?.name ?? "";
    for (const e of events) {
      if (e.type === "hit" && e.by === meId && e.mechId !== meId) {
        if (this.markLife < MARK_LIFE) this.show("", MARK_LIFE);
      } else if (e.type === "hit" && e.mechId === meId) {
        this.hurt = Math.min(1, this.hurt + 0.25 + e.damage * 0.03);
        this.shake = Math.min(1, this.shake + e.damage * 0.05);
        if (e.by && e.by !== meId) this.arc(e.by);
      } else if (e.type === "mech_destroyed") {
        if (e.killerId === meId && e.mechId !== meId) {
          this.show("kill", 0.5);
          this.say(`DESTROYED ${name(e.mechId)}`, "kill");
        } else if (e.mechId === meId) this.shake = 1;
      }
    }
    // Damage events come before their hit event, so check broken parts against the whole batch.
    for (const e of events)
      if (
        e.type === "zone_destroyed" &&
        events.some(
          (x) => x.type === "hit" && x.by === meId && x.mechId === e.mechId && x.zone === e.zone,
        ) &&
        e.mechId !== meId &&
        !events.some((x) => x.type === "mech_destroyed" && x.mechId === e.mechId)
      ) {
        this.show("part", 0.4);
        this.say(`${ZONE_NAME(e.zone)} destroyed`, "part");
      }
  }

  private say(text: string, cls: string): void {
    this.callout.className = `callout ${cls}`;
    this.callout.textContent = text;
    this.callLife = KILL_LIFE;
  }

  private arc(from: string): void {
    const old = this.arcs.find((a) => a.from === from);
    if (old) {
      old.life = ARC_LIFE;
      return;
    }
    const el = document.createElement("div");
    el.className = "hit-arc";
    this.root.appendChild(el);
    this.arcs.push({ el, from, life: ARC_LIFE });
  }

  /** `yaw` is where the camera looks. Returns this frame's camera shake, in radians. */
  update(
    world: WorldState,
    me: MechState,
    yaw: number,
    dt: number,
  ): { yaw: number; pitch: number } {
    this.markLife -= dt;
    this.callLife -= dt;
    this.hurt = Math.max(0, this.hurt - dt * 1.8);
    this.shake = Math.max(0, this.shake - dt * 2.5);
    this.mark.style.opacity = this.markLife > 0 ? "1" : "0";
    this.callout.style.opacity = `${Math.max(0, Math.min(1, this.callLife * 2))}`;
    this.edge.style.opacity = `${this.hurt * 0.85}`;
    this.arcs = this.arcs.filter((a) => {
      a.life -= dt;
      const m = world.mechs.find((x) => x.id === a.from);
      if (a.life <= 0 || !m) {
        a.el.remove();
        return false;
      }
      // Bearing from straight ahead, clockwise as seen from above.
      const bearing = yaw - Math.atan2(-(m.pos.x - me.pos.x), -(m.pos.z - me.pos.z));
      a.el.style.transform = `translate(-50%, -50%) rotate(${bearing}rad)`;
      a.el.style.opacity = `${Math.min(1, a.life)}`;
      return true;
    });
    if (settings.reducedMotion || this.shake === 0) return { yaw: 0, pitch: 0 };
    const k = this.shake * this.shake * 0.02;
    return { yaw: (Math.random() - 0.5) * k, pitch: (Math.random() - 0.5) * k };
  }
}
