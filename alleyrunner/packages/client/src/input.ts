// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { INPUT } from "@alleyrunner/shared";

/**
 * Controls (docs/game-plan.md › Core run): swipes and taps on phones, keys on computers.
 * Presses are collected between simulation ticks and handed over as one bit set per tick.
 */

const SWIPE_PX = 26;
const TAP_PX = 12;
const TAP_MS = 260;

export class Controls {
  private pending = 0;
  /** Called for any press (used to start a run from the title screen). */
  onAny: () => void = () => undefined;

  constructor(target: HTMLElement) {
    const keys: Record<string, number> = {
      KeyA: INPUT.LEFT,
      ArrowLeft: INPUT.LEFT,
      KeyD: INPUT.RIGHT,
      ArrowRight: INPUT.RIGHT,
      KeyW: INPUT.JUMP,
      ArrowUp: INPUT.JUMP,
      Space: INPUT.JUMP,
      KeyS: INPUT.SLIDE,
      ArrowDown: INPUT.SLIDE,
      KeyJ: INPUT.STRIKE,
    };
    window.addEventListener("keydown", (e) => {
      const k = keys[e.code];
      if (k === undefined || e.repeat) return;
      e.preventDefault();
      this.press(k);
    });
    target.addEventListener("mousedown", (e) => {
      if (e.button === 0) this.press(INPUT.STRIKE);
    });

    // Touch: one swipe per finger stroke, decided as soon as it travels far enough.
    const strokes = new Map<number, { x: number; y: number; t: number; done: boolean }>();
    target.addEventListener(
      "touchstart",
      (e) => {
        e.preventDefault();
        for (const t of Array.from(e.changedTouches))
          strokes.set(t.identifier, {
            x: t.clientX,
            y: t.clientY,
            t: performance.now(),
            done: false,
          });
      },
      { passive: false },
    );
    target.addEventListener(
      "touchmove",
      (e) => {
        e.preventDefault();
        for (const t of Array.from(e.changedTouches)) {
          const s = strokes.get(t.identifier);
          if (!s || s.done) continue;
          const dx = t.clientX - s.x;
          const dy = t.clientY - s.y;
          if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_PX) continue;
          s.done = true;
          if (Math.abs(dx) > Math.abs(dy)) this.press(dx < 0 ? INPUT.LEFT : INPUT.RIGHT);
          else this.press(dy < 0 ? INPUT.JUMP : INPUT.SLIDE);
        }
      },
      { passive: false },
    );
    target.addEventListener("touchend", (e) => {
      for (const t of Array.from(e.changedTouches)) {
        const s = strokes.get(t.identifier);
        strokes.delete(t.identifier);
        if (!s || s.done) continue;
        const moved = Math.hypot(t.clientX - s.x, t.clientY - s.y);
        if (moved < TAP_PX && performance.now() - s.t < TAP_MS) this.press(INPUT.STRIKE);
      }
    });
  }

  private press(bit: number): void {
    this.pending |= bit;
    this.onAny();
  }

  /** The presses since the last tick (then cleared). */
  take(): number {
    const p = this.pending;
    this.pending = 0;
    return p;
  }
}
