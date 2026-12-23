// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { settings } from "./settings";

/**
 * Every sound is synthesized with WebAudio at run time (no sound files): original, tiny, and
 * tuned to the feel table in docs/game-plan.md › Animations, sound and feel.
 * The audio context starts on the first touch (browsers require a gesture).
 */

let ctx: AudioContext | null = null;
let out: GainNode | null = null;

export function unlockAudio(): void {
  if (ctx) {
    if (ctx.state === "suspended") void ctx.resume();
    return;
  }
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 4;
  out = ctx.createGain();
  out.gain.value = 0.55;
  out.connect(comp).connect(ctx.destination);
}

function ready(): AudioContext | null {
  if (!settings.sound || !ctx || !out || ctx.state !== "running") return null;
  return ctx;
}

/** A pentatonic scale (C major pentatonic from C5): chimes climb it. */
const SCALE = [0, 2, 4, 7, 9];
const noteHz = (step: number, base = 523.25) =>
  base * 2 ** ((SCALE[step % 5]! + 12 * Math.floor(step / 5)) / 12);

interface ToneOpts {
  type?: OscillatorType;
  freq: number;
  to?: number;
  at?: number;
  dur: number;
  vol: number;
  attack?: number;
}
function tone(o: ToneOpts): void {
  const c = ready();
  if (!c) return;
  const t0 = c.currentTime + (o.at ?? 0);
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.freq, t0);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + o.dur);
  const a = o.attack ?? 0.004;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(o.vol, t0 + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
  osc.connect(g).connect(out!);
  osc.start(t0);
  osc.stop(t0 + o.dur + 0.02);
}

/** A bell: a sine with an inharmonic overtone, for chimes and dings. */
function bell(freq: number, at: number, vol: number, dur = 0.5): void {
  tone({ freq, at, dur, vol });
  tone({ freq: freq * 2.76, at, dur: dur * 0.45, vol: vol * 0.35 });
  tone({ freq: freq * 5.4, at, dur: dur * 0.2, vol: vol * 0.12 });
}

let noiseBuf: AudioBuffer | null = null;
function noise(at: number, dur: number, vol: number, freq: number, q = 1.2): void {
  const c = ready();
  if (!c) return;
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    // Sound noise only, never game logic: Math.random is fine here.
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t0 = c.currentTime + at;
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = freq;
  f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f).connect(g).connect(out!);
  src.start(t0);
  src.stop(t0 + dur + 0.02);
}

export const sfx = {
  /** Picking up a piece: a soft pop. */
  pickup(): void {
    tone({ freq: 420, to: 760, dur: 0.07, vol: 0.18 });
    noise(0, 0.03, 0.05, 2500, 2);
  },
  /** Placing: a solid click with a low thump under it. */
  place(cells: number): void {
    noise(0, 0.035, 0.32, 1700, 1.5);
    tone({ type: "triangle", freq: 190 - cells * 6, to: 90, dur: 0.09, vol: 0.32 });
  },
  /** A piece that didn't fit going back to the tray. */
  back(): void {
    tone({ type: "triangle", freq: 300, to: 200, dur: 0.1, vol: 0.12 });
  },
  /**
   * Clearing: a rising chime, one note higher for each line, starting higher the longer
   * the combo (so combos climb the scale).
   */
  clear(lines: number, streak: number): void {
    const start = Math.min(10, Math.max(0, streak - 1) * 2);
    for (let i = 0; i < Math.min(lines, 6); i++) bell(noteHz(start + i), i * 0.055, 0.22, 0.55);
    noise(0, 0.18, 0.08, 5000, 0.7);
  },
  /** Points arriving at the score: a coin-like tick. */
  coin(): void {
    tone({ type: "square", freq: 1568, dur: 0.04, vol: 0.05 });
    tone({ type: "square", freq: 2093, at: 0.04, dur: 0.07, vol: 0.05 });
  },
  /** Board clear: a short fanfare. */
  fanfare(): void {
    const n = [0, 2, 3, 5, 7];
    n.forEach((s, i) => {
      tone({ type: "triangle", freq: noteHz(s, 392), at: i * 0.08, dur: 0.3, vol: 0.2 });
      tone({ type: "sawtooth", freq: noteHz(s, 196), at: i * 0.08, dur: 0.22, vol: 0.04 });
    });
    bell(noteHz(10, 392), 0.42, 0.25, 0.9);
    noise(0.42, 0.5, 0.08, 7000, 0.5);
  },
  /** A leaderboard split passed: a short ding. */
  ding(faster: boolean): void {
    bell(faster ? 1760 : 1318.5, 0, 0.16, 0.4);
  },
  /** Game over: a low closing tone. */
  over(): void {
    tone({ type: "triangle", freq: 262, to: 131, dur: 0.9, vol: 0.22, attack: 0.03 });
    tone({ type: "sine", freq: 196, to: 98, at: 0.12, dur: 0.9, vol: 0.18, attack: 0.03 });
  },
  /** The blocks changing look: a shimmer of quick high bells over a soft airy sweep. */
  shimmer(): void {
    for (let i = 0; i < 7; i++) bell(noteHz(10 + i), i * 0.045, 0.06, 0.35);
    noise(0, 0.45, 0.05, 6000, 0.6);
  },
  /** A new look unlocked: a bright rising arpeggio with a sparkle on top. */
  unlock(): void {
    [0, 2, 4, 5, 7].forEach((st, i) => bell(noteHz(5 + st), i * 0.07, 0.14, 0.45));
    tone({ type: "triangle", freq: noteHz(5, 262), dur: 0.6, vol: 0.12, attack: 0.02 });
    noise(0.3, 0.4, 0.05, 8000, 0.6);
  },
  /** A new level reached. */
  level(): void {
    bell(noteHz(7), 0, 0.12, 0.3);
    bell(noteHz(9), 0.07, 0.12, 0.4);
  },
  /** New pieces dealt into the tray. */
  deal(): void {
    for (let i = 0; i < 3; i++) tone({ freq: 880 + i * 220, at: i * 0.04, dur: 0.06, vol: 0.05 });
  },
};
