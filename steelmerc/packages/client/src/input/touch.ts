// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { isWeaponReady, type MechState } from "@steelmerc/shared";
import type { Input } from "./input";

/** True on phones and tablets (no mouse); ?touch=1 forces it for testing. */
export const TOUCH =
  new URLSearchParams(location.search).has("touch") ||
  (matchMedia("(pointer: coarse)").matches && !matchMedia("(any-pointer: fine)").matches);

/** Radians of aim per pixel dragged. Client setting, not a balance number. */
const DRAG_SENSITIVITY = 0.0052;
const STICK_RADIUS = 56; // px

/**
 * Touch controls: a stick on the left (up/down sets the throttle and letting go stops, sideways
 * steers), drag anywhere on the right to aim, and buttons for the weapon groups, jets and extras.
 * Each finger is tracked on its own, so driving, aiming and firing work together.
 */
export class TouchControls {
  private el = document.createElement("div");
  private groups: HTMLButtonElement[] = [];
  private stick: { id: number; x: number; y: number } | null = null;
  private aim: { id: number; x: number; y: number } | null = null;

  constructor(
    root: HTMLElement,
    private input: Input,
  ) {
    document.body.classList.add("touch");
    this.el.className = "touch-controls";
    this.el.innerHTML = `<div class="stick-zone"><div class="stick"><i></i></div></div><div class="aim-zone"></div>
      <button data-g="1" class="fire g2">2</button><button data-g="2" class="fire g3">3</button><button data-g="0" class="fire g1">1</button>
      <button data-hold="Space" class="jump-btn">JUMP</button><button data-hold="KeyO" class="small vent">HEAT<br>OVERRIDE</button>
      <button data-tap="ping" class="small ping-btn">PING</button><button data-tap="view" class="small view-btn">VIEW</button><button data-hold="Tab" class="small score-btn">SCORE</button>`;
    root.appendChild(this.el);
    this.groups = [0, 1, 2].map((g) => this.el.querySelector(`[data-g="${g}"]`)!);
    this.bindStick();
    this.bindAim();
    this.bindButtons();
  }

  private bindStick(): void {
    const zone = this.el.querySelector<HTMLElement>(".stick-zone")!;
    const base = this.el.querySelector<HTMLElement>(".stick")!;
    const knob = base.querySelector("i")!;
    zone.addEventListener("pointerdown", (e) => {
      if (this.stick) return;
      zone.setPointerCapture(e.pointerId);
      const r = zone.getBoundingClientRect();
      this.stick = { id: e.pointerId, x: e.clientX, y: e.clientY };
      base.style.left = `${e.clientX - r.left}px`;
      base.style.top = `${e.clientY - r.top}px`;
      this.input.stick = { x: 0, y: 0 };
    });
    zone.addEventListener("pointermove", (e) => {
      if (this.stick?.id !== e.pointerId) return;
      let dx = (e.clientX - this.stick.x) / STICK_RADIUS;
      let dy = (e.clientY - this.stick.y) / STICK_RADIUS;
      const len = Math.max(1, Math.hypot(dx, dy));
      dx /= len;
      dy /= len;
      knob.style.transform = `translate(${dx * STICK_RADIUS}px, ${dy * STICK_RADIUS}px)`;
      const dead = (v: number) => (Math.abs(v) < 0.18 ? 0 : v);
      this.input.stick = { x: dead(dx), y: dead(-dy) };
    });
    const end = (e: PointerEvent) => {
      if (this.stick?.id !== e.pointerId) return;
      this.stick = null;
      this.input.stick = { x: 0, y: 0 };
      knob.style.transform = "";
      base.style.left = base.style.top = "";
    };
    zone.addEventListener("pointerup", end);
    zone.addEventListener("pointercancel", end);
  }

  private bindAim(): void {
    const zone = this.el.querySelector<HTMLElement>(".aim-zone")!;
    zone.addEventListener("pointerdown", (e) => {
      if (this.aim) return;
      zone.setPointerCapture(e.pointerId);
      this.aim = { id: e.pointerId, x: e.clientX, y: e.clientY };
    });
    zone.addEventListener("pointermove", (e) => this.drag(e, this.aim));
    const end = (e: PointerEvent) => {
      if (this.aim?.id === e.pointerId) this.aim = null;
    };
    zone.addEventListener("pointerup", end);
    zone.addEventListener("pointercancel", end);
  }

  private drag(e: PointerEvent, from: { id: number; x: number; y: number } | null): void {
    if (from?.id !== e.pointerId) return;
    this.input.aimYaw -= (e.clientX - from.x) * DRAG_SENSITIVITY;
    this.input.aimPitch -= (e.clientY - from.y) * DRAG_SENSITIVITY;
    from.x = e.clientX;
    from.y = e.clientY;
  }

  private bindButtons(): void {
    for (const b of this.el.querySelectorAll("button")) {
      // A thumb holding a fire button can also slide to aim.
      let from: { id: number; x: number; y: number } | null = null;
      const set = (on: boolean) => {
        b.classList.toggle("on", on);
        if (b.dataset.g) this.input.setFire(Number(b.dataset.g), on);
        if (b.dataset.hold) this.input.setKey(b.dataset.hold, on);
        if (on && b.dataset.tap === "view") this.input.cameraToggled = true;
        if (on && b.dataset.tap === "ping") this.input.pingQueued = true;
      };
      b.addEventListener("pointerdown", (e) => {
        b.setPointerCapture(e.pointerId);
        from = { id: e.pointerId, x: e.clientX, y: e.clientY };
        set(true);
      });
      if (b.dataset.g) b.addEventListener("pointermove", (e) => this.drag(e, from));
      const end = () => {
        from = null;
        set(false);
      };
      b.addEventListener("pointerup", end);
      b.addEventListener("pointercancel", end);
      b.addEventListener("contextmenu", (e) => e.preventDefault());
    }
  }

  /** Fire buttons show what's ready and the ammo left; ones with no weapon are hidden. */
  update(me: MechState): void {
    this.groups.forEach((b, g) => {
      const mine = me.weapons.filter((w) => w.group === g && me.zones[w.zone].structure > 0);
      const ammo = mine.reduce((a, w) => a + (w.ammo ?? 0), 0);
      const text = mine.some((w) => w.ammo !== null)
        ? `${g + 1}<small>${ammo}</small>`
        : `${g + 1}`;
      if (b.innerHTML !== text) b.innerHTML = text;
      b.classList.toggle("hidden", mine.length === 0);
      b.classList.toggle(
        "ready",
        mine.some((w) => isWeaponReady(me, w)),
      );
    });
  }
}
