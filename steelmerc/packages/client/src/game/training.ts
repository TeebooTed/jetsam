// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { WEAPONS, getMechDef, type MechState, type SimEvent } from "@steelmerc/shared";
import { setSetting } from "../settings";

interface Step {
  title: string;
  keys: string;
  touch: string;
  /** Only teach what the suit has. */
  needs?: (m: MechState) => boolean;
  /** Progress 0–1 this frame (added up over time when `hold` is set, in seconds). */
  test: (m: MechState, events: readonly SimEvent[], start: MechState) => boolean;
  hold?: number;
}

const angle = (a: number, b: number) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));

const STEPS: Step[] = [
  {
    title: "Walk forward",
    keys: "Hold <b>W</b> to throttle up. The throttle stays where you leave it.",
    touch: "Push the left stick up.",
    test: (m) => m.speed > getMechDef(m.defId).topSpeed * 0.5,
  },
  {
    title: "Turn your legs",
    keys: "<b>A</b> and <b>D</b> steer. <b>X</b> stops you.",
    touch: "Push the left stick sideways to steer. Let go to stop.",
    test: (m, _e, s) => angle(m.legYaw, s.legYaw) > 0.5,
  },
  {
    title: "Put your sights on a target",
    keys: "The mouse twists your torso, apart from your legs. Look at one of the target suits.",
    touch: "Drag on the right side of the screen to aim. Look at one of the target suits.",
    test: (m) => m.targetId !== null,
    hold: 0.4,
  },
  {
    title: "Fire group 1",
    keys: "<b>Left click</b> fires group 1. Hit the target three times.",
    touch: "Hold <b>1</b> to fire. Hit the target three times.",
    needs: (m) => m.weapons.some((w) => w.group === 0),
    test: (m, e) => e.some((x) => x.type === "hit" && x.by === m.id),
    hold: 3,
  },
  {
    title: "Lock missiles",
    keys: "Keep your sights on a target until <b>MISSILE LOCK</b>, then <b>middle click</b> to fire group 3.",
    touch: "Keep your sights on a target until <b>MISSILE LOCK</b>, then press <b>3</b>.",
    needs: (m) => m.weapons.some((w) => WEAPONS[w.weapon].type === "missile"),
    test: (m, e) =>
      m.lock.locked &&
      e.some((x) => x.type === "shot" && x.mechId === m.id && x.weapon === "missile_rack"),
  },
  {
    title: "Use your jump jets",
    keys: "Hold <b>Space</b> to jump. Jets refill on the ground.",
    touch: "Hold <b>JUMP</b>. Jets refill on the ground.",
    needs: (m) => getMechDef(m.defId).jumpJets,
    test: (m) => m.jetting,
    hold: 0.6,
  },
  {
    title: "Destroy a suit",
    keys: "Break the center torso, the head or both legs. Watch your heat: past 100% you shut down. Standing in water cools you faster.",
    touch:
      "Break the center torso, the head or both legs. Watch your heat: past 100% you shut down. Standing in water cools you faster.",
    test: (m, e) => e.some((x) => x.type === "mech_destroyed" && x.killerId === m.id),
  },
];

/** Training on the target range: one thing at a time, each finished by doing it. */
export class Training {
  private el = document.createElement("div");
  private steps: Step[] | null = null;
  private at = 0;
  private held = 0;
  private start: MechState | null = null;
  done = false;

  constructor(
    root: HTMLElement,
    private touch: boolean,
  ) {
    this.el.className = "training panel";
    root.appendChild(this.el);
  }

  get step(): number {
    return this.at;
  }

  update(m: MechState, events: readonly SimEvent[], dt: number): void {
    if (this.done) return;
    if (!this.steps) {
      this.steps = STEPS.filter((s) => !s.needs || s.needs(m));
      this.start = structuredClone(m);
      this.render();
    }
    const s = this.steps[this.at]!;
    if (!s.test(m, events, this.start!)) return;
    // `hold` counts hits for the firing step and seconds for the others.
    this.held += s.hold === 3 ? 1 : dt;
    if (s.hold && this.held < s.hold) return;
    this.held = 0;
    this.at++;
    this.start = structuredClone(m);
    if (this.at >= this.steps.length) this.finish();
    else this.render();
  }

  private render(): void {
    const s = this.steps![this.at]!;
    this.el.innerHTML = `<div class="label">Training ${this.at + 1} / ${this.steps!.length}</div><h2>${s.title}</h2><p>${this.touch ? s.touch : s.keys}</p>`;
  }

  private finish(): void {
    this.done = true;
    setSetting("trained", true);
    void document.exitPointerLock?.();
    this.el.className = "training panel finished";
    this.el.innerHTML = `<div class="label">Training complete</div><h2>You're ready</h2><p>Your first match is one button away.</p><button>Back to the menu</button>`;
    this.el.querySelector("button")!.addEventListener("click", () => {
      location.href = location.pathname;
    });
  }
}
