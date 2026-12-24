// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { settings } from "./settings";

/**
 * Every sound is synthesized at run time with WebAudio (original, no files), tuned to the tone
 * table in docs/game-plan.md › Setting, tone and animations. Cartoon slapstick: bonks, squeaks,
 * clatters and a sad trombone, nothing violent.
 */

let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;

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
  out.gain.value = 0.6;
  out.connect(comp).connect(ctx.destination);
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}

function ready(): AudioContext | null {
  if (!settings.sound || !ctx || !out || ctx.state !== "running") return null;
  return ctx;
}

function tone(o: {
  type?: OscillatorType;
  freq: number;
  to?: number;
  at?: number;
  dur: number;
  vol: number;
  attack?: number;
}): void {
  const c = ready();
  if (!c) return;
  const t0 = c.currentTime + (o.at ?? 0);
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(o.freq, t0);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + o.dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(o.vol, t0 + (o.attack ?? 0.004));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
  osc.connect(g).connect(out!);
  osc.start(t0);
  osc.stop(t0 + o.dur + 0.02);
}

function noise(o: {
  at?: number;
  dur: number;
  vol: number;
  freq: number;
  q?: number;
  type?: BiquadFilterType;
}): void {
  const c = ready();
  if (!c || !noiseBuf) return;
  const t0 = c.currentTime + (o.at ?? 0);
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  const f = c.createBiquadFilter();
  f.type = o.type ?? "bandpass";
  f.frequency.value = o.freq;
  f.Q.value = o.q ?? 1;
  const g = c.createGain();
  g.gain.setValueAtTime(o.vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
  src.connect(f).connect(g).connect(out!);
  src.start(t0, Math.random() * 0.2);
  src.stop(t0 + o.dur + 0.02);
}

export const sfx = {
  /** A strike landing: a cartoon "bonk", higher with each step of the combo. */
  bonk(combo: number): void {
    const f = 220 * Math.pow(1.26, combo);
    tone({ type: "sine", freq: f * 2.2, to: f, dur: 0.16, vol: 0.45 });
    tone({ type: "triangle", freq: f * 4, to: f * 1.5, dur: 0.06, vol: 0.12 });
    noise({ dur: 0.05, vol: 0.25, freq: 1800, q: 1.2 });
  },
  /** A strike that hits nothing: a whoosh. */
  whoosh(): void {
    noise({ dur: 0.14, vol: 0.12, freq: 900, q: 0.8, type: "bandpass" });
  },
  /** A rat beaten: a squeak. */
  squeak(): void {
    tone({ type: "square", freq: 1400, to: 2400, dur: 0.09, vol: 0.06 });
    tone({ type: "square", freq: 2200, to: 1500, at: 0.1, dur: 0.12, vol: 0.05 });
  },
  /** A thug into the trash cans: a clatter of tin. */
  clatter(): void {
    for (let i = 0; i < 6; i++) {
      noise({
        at: i * 0.05 + Math.random() * 0.03,
        dur: 0.12,
        vol: 0.18,
        freq: 2500 + Math.random() * 2500,
        q: 6,
      });
      tone({
        type: "triangle",
        freq: 600 + Math.random() * 500,
        at: i * 0.05,
        dur: 0.1,
        vol: 0.05,
      });
    }
  },
  /** A mugger's sack bursting into caps: a coin-like shower. */
  coins(): void {
    for (let i = 0; i < 9; i++)
      tone({
        type: "square",
        freq: 1800 + Math.random() * 1400,
        at: i * 0.045,
        dur: 0.06,
        vol: 0.035,
      });
  },
  /** Running up a plank: a wooden creak. */
  creak(): void {
    tone({ type: "sawtooth", freq: 140, to: 95, dur: 0.22, vol: 0.05, attack: 0.03 });
    noise({ dur: 0.18, vol: 0.06, freq: 500, q: 4 });
  },
  /** Taking a hit: a thud. */
  thud(): void {
    tone({ type: "sine", freq: 120, to: 45, dur: 0.25, vol: 0.6 });
    noise({ dur: 0.12, vol: 0.25, freq: 300, q: 0.7, type: "lowpass" });
  },
  /** The multiplier rising: a short riff, higher for each step. */
  riff(mult: number): void {
    const base = 392 * Math.pow(1.12, mult);
    [0, 4, 7, 12].forEach((st, i) =>
      tone({
        type: "triangle",
        freq: base * Math.pow(2, st / 12),
        at: i * 0.055,
        dur: 0.12,
        vol: 0.12,
      }),
    );
  },
  /** The run ends: a low "wah-wah" trombone. */
  trombone(): void {
    [233, 220, 207, 174].forEach((f, i) => {
      tone({
        type: "sawtooth",
        freq: f,
        to: i === 3 ? f * 0.9 : f,
        at: i * 0.32,
        dur: i === 3 ? 0.8 : 0.3,
        vol: 0.09,
        attack: 0.04,
      });
      tone({
        type: "sine",
        freq: f / 2,
        at: i * 0.32,
        dur: i === 3 ? 0.8 : 0.3,
        vol: 0.08,
        attack: 0.04,
      });
    });
  },
  /** A strike landing, in the equipped strike style's voice (look and sound only). */
  strike(style: string, combo: number): void {
    if (style === "newspaper") {
      noise({ dur: 0.09, vol: 0.4, freq: 2600, q: 0.7 });
      tone({ type: "triangle", freq: 300 + combo * 60, to: 180, dur: 0.08, vol: 0.15 });
    } else if (style === "foam-bat") {
      tone({ type: "sine", freq: 160 + combo * 40, to: 90, dur: 0.2, vol: 0.45 });
      noise({ dur: 0.08, vol: 0.12, freq: 600, q: 0.5, type: "lowpass" });
    } else if (style === "rubber-chicken") {
      tone({
        type: "sawtooth",
        freq: 700 + combo * 120,
        to: 1300,
        dur: 0.18,
        vol: 0.08,
        attack: 0.02,
      });
      tone({ type: "square", freq: 900 + combo * 120, to: 600, at: 0.12, dur: 0.12, vol: 0.05 });
    } else this.bonk(combo);
  },
  /** A bottle cap: a bright tick. */
  cap(): void {
    tone({ type: "square", freq: 1900 + Math.random() * 200, dur: 0.05, vol: 0.04 });
  },
  /** A gold cap: a little chime. */
  gold(): void {
    [0, 4, 7].forEach((st, i) =>
      tone({
        type: "triangle",
        freq: 1047 * Math.pow(2, st / 12),
        at: i * 0.04,
        dur: 0.18,
        vol: 0.09,
      }),
    );
  },
  /** A power-up: a rising sparkle. */
  powerUp(): void {
    for (let i = 0; i < 6; i++)
      tone({
        type: "triangle",
        freq: 600 * Math.pow(1.19, i),
        at: i * 0.035,
        dur: 0.12,
        vol: 0.08,
      });
  },
  /** The whistle: a shrill blast (the rats scatter). */
  whistle(): void {
    tone({ type: "sine", freq: 2600, dur: 0.45, vol: 0.12, attack: 0.02 });
    tone({ type: "sine", freq: 2680, dur: 0.45, vol: 0.08, attack: 0.02 });
  },
  heart(): void {
    tone({ type: "sine", freq: 523, to: 784, dur: 0.18, vol: 0.18 });
  },
  /** The skateboard breaking as it takes a hit. */
  crack(): void {
    noise({ dur: 0.12, vol: 0.4, freq: 1500, q: 2 });
    tone({ type: "triangle", freq: 400, to: 150, dur: 0.15, vol: 0.15 });
  },
  jump(): void {
    tone({ type: "sine", freq: 260, to: 520, dur: 0.12, vol: 0.12 });
  },
  /** A foot coming down: a soft pat, never quite the same twice. */
  step(): void {
    noise({
      dur: 0.045,
      vol: 0.035 + Math.random() * 0.015,
      freq: 260 + Math.random() * 120,
      q: 0.9,
      type: "lowpass",
    });
  },
  land(): void {
    noise({ dur: 0.06, vol: 0.12, freq: 400, q: 0.8, type: "lowpass" });
  },
  slide(): void {
    noise({ dur: 0.3, vol: 0.08, freq: 1200, q: 0.6, type: "highpass" });
  },
  bump(): void {
    tone({ type: "sine", freq: 180, to: 140, dur: 0.08, vol: 0.2 });
  },
};
