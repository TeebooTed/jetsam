// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { clamp, getMechDef, type InputFrame, type MechState } from "@steelmerc/shared";

/** Mouse sensitivity, rad per pixel. Client setting, not a balance number. */
const MOUSE_SENSITIVITY = 0.0022;
/** Larger single-event mouse deltas than this are treated as glitches, px. */
const MAX_MOUSE_DELTA = 120;

/**
 * Keyboard and mouse state → InputFrame (game-design.md › Controls).
 * Edge actions (chain toggles, camera) are queued and consumed once.
 */
export class Input {
  private keys = new Set<string>();
  private mouse = [false, false, false]; // DOM buttons: 0 left, 1 middle, 2 right
  private chainQueue: [boolean, boolean, boolean] = [false, false, false];
  /** X is a tap action: queued so a quick press is never missed between ticks. */
  private zeroQueued = false;
  aimYaw = 0;
  aimPitch = 0;
  cameraToggled = false;
  locked = false;
  scoreboard = false;

  constructor(private canvas: HTMLCanvasElement) {
    document.addEventListener("keydown", (e) => this.onKey(e, true));
    document.addEventListener("keyup", (e) => this.onKey(e, false));
    canvas.addEventListener("mousedown", (e) => {
      if (!this.locked) {
        void canvas.requestPointerLock();
        return;
      }
      if (e.button <= 2) this.mouse[e.button] = true;
      e.preventDefault();
    });
    document.addEventListener("mouseup", (e) => {
      if (e.button <= 2) this.mouse[e.button] = false;
    });
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    canvas.addEventListener("auxclick", (e) => e.preventDefault());
    document.addEventListener("pointerlockchange", () => {
      this.locked = document.pointerLockElement === canvas;
      if (!this.locked) this.releaseAll();
    });
    document.addEventListener("mousemove", (e) => {
      if (!this.locked) return;
      // Browsers sometimes report a bogus jump when the pointer is (re)centered; drop it.
      if (Math.abs(e.movementX) > MAX_MOUSE_DELTA || Math.abs(e.movementY) > MAX_MOUSE_DELTA)
        return;
      this.aimYaw -= e.movementX * MOUSE_SENSITIVITY;
      this.aimPitch -= e.movementY * MOUSE_SENSITIVITY;
    });
    window.addEventListener("blur", () => this.releaseAll());
  }

  private releaseAll(): void {
    this.keys.clear();
    this.mouse = [false, false, false];
    this.scoreboard = false;
  }

  private onKey(e: KeyboardEvent, down: boolean): void {
    const handled = [
      "KeyW",
      "KeyS",
      "KeyA",
      "KeyD",
      "Space",
      "KeyO",
      "KeyX",
      "Tab",
      "KeyV",
      "Digit1",
      "Digit2",
      "Digit3",
    ];
    if (!handled.includes(e.code)) return;
    e.preventDefault();
    if (down && !e.repeat) {
      if (e.code === "Digit1") this.chainQueue[0] = true;
      if (e.code === "Digit2") this.chainQueue[1] = true;
      if (e.code === "Digit3") this.chainQueue[2] = true;
      if (e.code === "KeyV") this.cameraToggled = true;
      if (e.code === "KeyX") this.zeroQueued = true;
    }
    if (e.code === "Tab") this.scoreboard = down;
    if (down) this.keys.add(e.code);
    else this.keys.delete(e.code);
  }

  /** Keep the aim inside the torso's twist and pitch range so the reticle never runs away. */
  clampAim(mech: MechState): void {
    const rel = this.aimYaw - mech.legYaw;
    const wrapped = Math.atan2(Math.sin(rel), Math.cos(rel));
    const def = getMechDef(mech.defId);
    const lim = def.torsoTwistLimit;
    this.aimYaw = mech.legYaw + clamp(wrapped, -lim, lim);
    this.aimPitch = clamp(this.aimPitch, -def.torsoPitchLimit, def.torsoPitchLimit);
  }

  /** Build this tick's InputFrame and consume queued edges. */
  frame(mech: MechState): InputFrame {
    this.clampAim(mech);
    const k = (c: string) => this.keys.has(c);
    const frame: InputFrame = {
      throttleAxis: (k("KeyW") ? 1 : 0) - (k("KeyS") ? 1 : 0),
      zeroThrottle: k("KeyX") || this.zeroQueued,
      legTurn: (k("KeyD") ? 1 : 0) - (k("KeyA") ? 1 : 0),
      aimYaw: this.aimYaw,
      aimPitch: this.aimPitch,
      // Left → group 1, right → group 2, middle → group 3.
      fire: [this.mouse[0]!, this.mouse[2]!, this.mouse[1]!],
      toggleChain: this.chainQueue,
      jump: k("Space"),
      override: k("KeyO"),
    };
    this.chainQueue = [false, false, false];
    this.zeroQueued = false;
    return frame;
  }

  takeCameraToggle(): boolean {
    const t = this.cameraToggled;
    this.cameraToggled = false;
    return t;
  }
}
