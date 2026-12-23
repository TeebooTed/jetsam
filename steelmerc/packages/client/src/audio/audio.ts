// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  HEAT_WARNING_FRACTION,
  getMechDef,
  heatCapacity,
  type MechState,
  type SimEvent,
  type Vec3,
  type WeaponId,
  type WorldState,
} from "@steelmerc/shared";
import { settings } from "../settings";

/**
 * All game sound, synthesized with Web Audio (no audio files): weapons, impacts, footsteps, the
 * reactor hum, jump jets, cockpit alarms and a score that builds with the fighting. Sounds in the
 * world get quieter, duller and panned by where they are from the camera. Purely presentational:
 * it reads events and state, never changes them.
 */

/** Beyond this distance sounds aren't played, m. */
const HEARING = 500;
/** Sounds playing at once; quieter new ones are dropped above this. */
const MAX_VOICES = 36;
/** Seconds of fighting quiet before the score calms down. */
const CALM_AFTER = 12;

interface Out {
  node: AudioNode;
  at: number;
}

export class GameAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private fx!: GainNode;
  private music!: GainNode;
  private noise!: AudioBuffer;
  private voices = 0;
  private ear = { x: 0, y: 0, z: 0, yaw: 0 };
  private engine: { osc: OscillatorNode; sub: OscillatorNode; gain: GainNode } | null = null;
  private jet: { gain: GainNode } | null = null;
  private stepPhase = new Map<string, number>();
  private alarmAt = 0;
  private lockAt = 0;
  private wasLocked = false;
  private wasDown = false;
  private tension = 0;
  private beat = 0;
  private nextBeat = 0;

  /** Browsers only allow sound after a click or key; call this from one. */
  unlock(): void {
    if (!this.ctx) {
      const Ctx = window.AudioContext;
      if (!Ctx) return;
      const c = (this.ctx = new Ctx());
      this.master = c.createGain();
      const limiter = c.createDynamicsCompressor();
      limiter.threshold.value = -12;
      limiter.ratio.value = 8;
      this.master.connect(limiter).connect(c.destination);
      this.fx = c.createGain();
      this.music = c.createGain();
      this.fx.connect(this.master);
      this.music.connect(this.master);
      this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.startLoops();
      this.applySettings();
    }
    void this.ctx.resume();
  }

  get running(): boolean {
    return this.ctx?.state === "running";
  }
  /** For checks: sounds playing now, and how tense the score is (0–1). */
  get stats(): { voices: number; tension: number } {
    return { voices: this.voices, tension: this.tension };
  }

  applySettings(): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(settings.master, t, 0.03);
    this.fx.gain.setTargetAtTime(settings.effects, t, 0.03);
    this.music.gain.setTargetAtTime(settings.music * 0.5, t, 0.03);
  }

  // --- building blocks ------------------------------------------------------------------------

  private startLoops(): void {
    const c = this.ctx!;
    const gain = c.createGain();
    gain.gain.value = 0;
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 220;
    const osc = c.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.value = 38;
    const sub = c.createOscillator();
    sub.frequency.value = 57;
    osc.connect(lp);
    sub.connect(lp);
    lp.connect(gain).connect(this.fx);
    osc.start();
    sub.start();
    this.engine = { osc, sub, gain };

    const jg = c.createGain();
    jg.gain.value = 0;
    const src = c.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 520;
    bp.Q.value = 0.6;
    src.connect(bp).connect(jg).connect(this.fx);
    src.start();
    this.jet = { gain: jg };
  }

  /** Where a sound comes out: at a place in the world, or in the cockpit (null). */
  private out(pos: Vec3 | null, volume: number, life: number, delay = 0): Out | null {
    const c = this.ctx;
    if (!c || c.state !== "running" || settings.master * settings.effects === 0) return null;
    const g = c.createGain();
    const at = c.currentTime + delay;
    if (pos) {
      const dx = pos.x - this.ear.x;
      const dz = pos.z - this.ear.z;
      const d = Math.hypot(dx, pos.y - this.ear.y, dz);
      if (d > HEARING) return null;
      const v = volume / (1 + (d / 45) ** 1.4);
      if (v < 0.004 || (this.voices >= MAX_VOICES && v < 0.15)) return null;
      g.gain.value = v;
      const lp = c.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 16000 / (1 + d / 60);
      const pan = c.createStereoPanner();
      // Right of the view is +pan: rotate the offset into the camera's frame.
      const right = dx * Math.cos(this.ear.yaw) - dz * Math.sin(this.ear.yaw);
      pan.pan.value =
        d < 1 ? 0 : Math.max(-0.85, Math.min(0.85, (right / d) * Math.min(1, d / 12)));
      g.connect(lp).connect(pan).connect(this.fx);
    } else {
      g.gain.value = volume;
      g.connect(this.fx);
    }
    this.voices++;
    setTimeout(
      () => {
        this.voices--;
        g.disconnect();
      },
      (delay + life + 0.1) * 1000,
    );
    return { node: g, at };
  }

  private tone(
    o: Out | null,
    type: OscillatorType,
    from: number,
    to: number,
    dur: number,
    vol = 1,
    delay = 0,
  ): void {
    if (!o) return;
    const c = this.ctx!;
    const t = o.at + delay;
    const osc = c.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(o.node);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private burst(
    o: Out | null,
    filter: BiquadFilterType,
    from: number,
    to: number,
    dur: number,
    vol = 1,
    q = 0.7,
    delay = 0,
  ): void {
    if (!o) return;
    const c = this.ctx!;
    const t = o.at + delay;
    const src = c.createBufferSource();
    src.buffer = this.noise;
    const f = c.createBiquadFilter();
    f.type = filter;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(o.node);
    src.start(t, Math.random() * 1.2);
    src.stop(t + dur + 0.02);
  }

  // --- sounds ---------------------------------------------------------------------------------

  private weapon(id: WeaponId, pos: Vec3 | null): void {
    const v = pos ? 0.9 : 0.42;
    switch (id) {
      case "pulse_laser": {
        const o = this.out(pos, v * 0.5, 0.3);
        this.tone(o, "sawtooth", 1900, 320, 0.16, 0.5);
        this.tone(o, "square", 2600, 700, 0.09, 0.25);
        break;
      }
      case "beam_cannon": {
        const o = this.out(pos, v, 0.9);
        this.tone(o, "sawtooth", 720, 70, 0.6, 0.5);
        this.tone(o, "sine", 150, 38, 0.7, 0.9);
        this.burst(o, "bandpass", 3200, 500, 0.35, 0.5);
        break;
      }
      case "autocannon": {
        const o = this.out(pos, v * 0.85, 0.3);
        this.burst(o, "lowpass", 3800, 260, 0.14, 1);
        this.tone(o, "sine", 170, 48, 0.16, 0.9);
        break;
      }
      case "missile_rack": {
        const o = this.out(pos, v * 0.8, 1);
        this.burst(o, "bandpass", 500, 2400, 0.75, 0.9);
        this.tone(o, "sine", 110, 45, 0.25, 0.7);
        break;
      }
      case "scattergun": {
        const o = this.out(pos, v, 0.6);
        this.burst(o, "lowpass", 5200, 180, 0.34, 1);
        this.tone(o, "sine", 130, 36, 0.32, 1);
        break;
      }
    }
  }

  private impact(weapon: WeaponId, pos: Vec3): void {
    if (weapon === "missile_rack") {
      const o = this.out(pos, 1, 0.8);
      this.burst(o, "lowpass", 2200, 90, 0.6, 1);
      this.tone(o, "sine", 95, 30, 0.45, 0.9);
    } else {
      const o = this.out(pos, 0.45, 0.25);
      this.burst(o, "bandpass", 2600, 900, 0.12, 0.8, 1.5);
      this.tone(o, "triangle", 420, 150, 0.12, 0.4);
    }
  }

  /** The player's own shot landed (a dry tick), or finished a mech. */
  private confirm(kill: boolean): void {
    const o = this.out(null, 0.3, 0.6);
    if (kill) {
      this.tone(o, "square", 520, 520, 0.09, 0.35);
      this.tone(o, "square", 780, 780, 0.22, 0.35, 0.1);
    } else this.tone(o, "square", 1500, 1100, 0.04, 0.4);
  }

  private hurt(damage: number): void {
    const o = this.out(null, Math.min(0.9, 0.35 + damage * 0.04), 0.4);
    this.burst(o, "lowpass", 900, 110, 0.26, 1);
    this.tone(o, "triangle", 210, 60, 0.2, 0.7);
  }

  ping(): void {
    const o = this.out(null, 0.25, 0.5);
    this.tone(o, "sine", 990, 990, 0.1, 0.6);
    this.tone(o, "sine", 1320, 1320, 0.2, 0.6, 0.1);
  }

  private explosion(pos: Vec3 | null): void {
    const o = this.out(pos, 1.6, 2.4);
    this.burst(o, "lowpass", 1800, 45, 1.9, 1);
    this.tone(o, "sine", 70, 24, 1.2, 1);
    this.burst(o, "bandpass", 3000, 700, 0.3, 0.6, 1, 0.12);
  }

  private footstep(m: MechState, own: boolean): void {
    const tons = getMechDef(m.defId).tons;
    const o = this.out(own ? null : m.pos, own ? 0.2 : 0.6, 0.35);
    const low = 95 - tons * 0.5;
    this.tone(o, "sine", low, low * 0.45, 0.16, 1);
    this.burst(o, "lowpass", m.inWater ? 1500 : 420, 90, m.inWater ? 0.28 : 0.12, 0.6);
  }

  // --- per frame ------------------------------------------------------------------------------

  onEvents(events: readonly SimEvent[], world: WorldState, meId: string | null): void {
    if (!this.running) return;
    for (const e of events) {
      if (e.type === "shot") {
        // Eight scattergun pellets are one bang.
        const twin = events.find(
          (x) => x.type === "shot" && x.mechId === e.mechId && x.mount === e.mount,
        );
        if (twin === e) this.weapon(e.weapon, e.mechId === meId ? null : e.from);
        if (e.mechId === meId) this.tension = Math.max(this.tension, 0.6);
      } else if (e.type === "charge") {
        const m = world.mechs.find((x) => x.id === e.mechId);
        const o = this.out(e.mechId === meId ? null : (m?.pos ?? null), 0.25, 1.1);
        if (m) this.tone(o, "sawtooth", 90, 900, 1, 0.5);
      } else if (e.type === "hit") {
        if (e.mechId === meId) {
          this.hurt(e.damage);
          this.tension = 1;
        } else {
          this.impact(e.weapon, e.point);
          if (e.by === meId) this.confirm(false);
        }
      } else if (e.type === "impact") this.impact(e.weapon, e.point);
      else if (e.type === "zone_destroyed") {
        const m = world.mechs.find((x) => x.id === e.mechId);
        const o = this.out(e.mechId === meId ? null : (m?.pos ?? null), 0.8, 0.8);
        this.burst(o, "bandpass", 1600, 300, 0.5, 0.9, 2);
        this.tone(o, "square", 300, 60, 0.4, 0.4);
      } else if (e.type === "mech_destroyed") {
        const m = world.mechs.find((x) => x.id === e.mechId);
        this.explosion(e.mechId === meId ? null : (m?.pos ?? null));
        if (e.killerId === meId && e.mechId !== meId) this.confirm(true);
      } else if (e.type === "wave") {
        const o = this.out(null, 0.4, 1.4);
        this.tone(o, "sawtooth", 196, 196, 0.5, 0.5);
        this.tone(o, "sawtooth", 294, 294, 0.7, 0.5, 0.35);
      } else if (e.type === "match_end") {
        const o = this.out(null, 0.4, 2);
        [220, 277, 330, 440].forEach((f, i) => this.tone(o, "triangle", f, f, 0.9, 0.5, i * 0.14));
      }
    }
  }

  update(
    world: WorldState,
    me: MechState | undefined,
    ear: { x: number; y: number; z: number; yaw: number },
    dt: number,
  ): void {
    const c = this.ctx;
    if (!c || !this.running) return;
    this.ear = ear;
    const t = c.currentTime;

    // Footsteps from anyone near, in time with their stride.
    for (const m of world.mechs) {
      const own = m.id === me?.id;
      if (m.destroyed || !m.grounded || Math.abs(m.speed) < 1.5) continue;
      if (!own && Math.hypot(m.pos.x - ear.x, m.pos.z - ear.z) > 150) continue;
      const stride = 2.75 * (getMechDef(m.defId).eye[1] / 8.2);
      const p = (this.stepPhase.get(m.id) ?? 0) + (Math.abs(m.speed) * dt) / stride;
      this.stepPhase.set(m.id, p % 1);
      if (p >= 1) this.footstep(m, own);
    }

    // Reactor hum, jump jets, alarms.
    const alive = !!me && !me.destroyed;
    const def = me ? getMechDef(me.defId) : null;
    const on = alive && me.shutdown <= 0;
    const work = me && def ? Math.abs(me.speed) / def.topSpeed : 0;
    this.engine!.gain.gain.setTargetAtTime(on ? 0.05 + work * 0.05 : 0, t, 0.25);
    this.engine!.osc.frequency.setTargetAtTime(34 + work * 26, t, 0.2);
    this.engine!.sub.frequency.setTargetAtTime(51 + work * 39, t, 0.2);
    this.jet!.gain.gain.setTargetAtTime(alive && me.jetting ? 0.4 : 0, t, 0.06);
    if (alive && def) {
      const heat = me.heat / heatCapacity(def.heatSinks);
      if (heat > HEAT_WARNING_FRACTION && me.shutdown <= 0 && t > this.alarmAt) {
        this.alarmAt = t + (heat >= 0.9 ? 0.35 : 0.9);
        this.tone(this.out(null, 0.16, 0.2), "square", 880, 860, 0.1, 0.5);
      }
      if (me.shutdown > 0 !== this.wasDown) {
        this.wasDown = me.shutdown > 0;
        const o = this.out(null, 0.35, 1.2);
        this.tone(o, "sawtooth", this.wasDown ? 260 : 60, this.wasDown ? 40 : 240, 0.9, 0.6);
      }
      if (me.lock.targetId && !me.lock.locked && t > this.lockAt) {
        this.lockAt = t + 0.22;
        this.tone(this.out(null, 0.12, 0.1), "sine", 1250, 1250, 0.05, 0.6);
      }
      if (me.lock.locked && !this.wasLocked)
        this.tone(this.out(null, 0.2, 0.4), "sine", 1700, 1700, 0.28, 0.6);
      this.wasLocked = me.lock.locked;
    }
    this.score(dt, t, !!world.match?.ended);
  }

  /** The score: a low minor pulse; drums and a higher line come in as fighting picks up. */
  private score(dt: number, t: number, ended: boolean): void {
    this.tension = Math.max(0, this.tension - dt / CALM_AFTER);
    if (settings.music * settings.master === 0 || ended) return;
    if (this.nextBeat < t) this.nextBeat = t + 0.05;
    const step = 60 / 104 / 2; // eighth notes at 104 bpm
    while (this.nextBeat < t + 0.2) {
      const i = this.beat++ % 64;
      const root = [55, 55, 43.65, 49][Math.floor(i / 16)]!; // A A F G
      const o: Out = { node: this.music, at: this.nextBeat };
      if (i % 2 === 0) this.tone(o, "triangle", root, root, step * 1.7, 0.34);
      if (i % 16 === 0)
        for (const k of [2, 3, 4.76]) this.tone(o, "sine", root * k, root * k, step * 15, 0.06);
      if (this.tension > 0.15) {
        if (i % 4 === 0) this.tone(o, "sine", 120, 40, 0.14, 0.5 * Math.min(1, this.tension * 2));
        if (i % 8 === 4) this.burst(o, "highpass", 1800, 1200, 0.1, 0.16);
        this.burst(o, "highpass", 7000, 6000, 0.03, 0.05);
      }
      if (this.tension > 0.5 && i % 4 !== 3) {
        const f = root * [4, 4.76, 6, 7.13][i % 4]!;
        this.tone(o, "sawtooth", f, f, step * 0.8, 0.045);
      }
      this.nextBeat += step;
    }
  }
}

export const audio = new GameAudio();
