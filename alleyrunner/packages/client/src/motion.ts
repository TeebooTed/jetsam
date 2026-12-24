// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * How the people move (the runners, thugs and muggers): pure numbers, no Three.js, so it can be
 * tested. Only the look: the simulation (packages/shared) decides where everyone is and never sees
 * any of this.
 *
 * - Steps are driven by distance covered, not by the clock. A foot on the ground moves back under
 *   the hips exactly as fast as the body moves forward, so it stays where it was put.
 * - Between steps the body flies: it rises and falls under gravity, then sinks into the next step.
 * - Landings, lane changes and stumbles push on damped springs, so weight carries on and settles.
 * - Moves run into each other: a new move starts from the pose the last one left.
 */

/** Joint values, by index into a pose. Angles in radians, heights in metres. */
export const J = {
  rootY: 0,
  bodyPitch: 1,
  bodyYaw: 2,
  bodyRoll: 3,
  hipY: 4,
  hipYaw: 5,
  hipRoll: 6,
  chestPitch: 7,
  chestYaw: 8,
  chestRoll: 9,
  headPitch: 10,
  headYaw: 11,
  headRoll: 12,
  /** Each leg: thigh, splay (sideways), knee, foot. Side 0, then side 1. */
  leg: 13,
  /** Each arm: swing, out (sideways, away from the body), elbow. Side 0, then side 1. */
  arm: 21,
} as const;
export const POSE_SIZE = 27;

/** The rig's measurements (runner.ts builds to these). */
export const RIG = {
  hipX: 0.11,
  thigh: 0.46,
  shin: 0.46,
  /** The ankle sits a little in front of the shin's line. */
  ankleZ: 0.04,
  /** From the ankle: down to the sole, forward to the ball of the foot, back to the heel. */
  sole: 0.069,
  ball: 0.17,
  heel: 0.13,
  /** Hip height standing straight. */
  stand: 0.98,
} as const;

const SHIN = Math.hypot(RIG.shin, RIG.ankleZ);
const SHIN_TILT = Math.atan2(RIG.ankleZ, RIG.shin);
const REACH = (RIG.thigh + SHIN) * 0.997;
/** Gravity for the hop between steps (real gravity; the game's jumps are snappier). */
const G = 9.8;
/** The jump speed the airborne pose is timed to, m/s (a normal jump leaves the ground at 9.6). */
const JUMP_V = 9.6;
export const STRIKE_ANIM_S = 0.28;
/** Height of the skateboard's deck, where a rider's feet go. */
export const DECK_Y = 0.12;

export type Mode = "idle" | "guard" | "move" | "air" | "slide" | "ride";

export interface MotionInput {
  /** Seconds since the last frame. */
  dt: number;
  mode: Mode;
  /** Forward speed, m/s. */
  speed: number;
  /** Distance covered since the last frame, m (speed × dt if left out). */
  dist?: number;
  /** Speed toward the model's own +x side, m/s. */
  side?: number;
  /** Upward speed, m/s (in the air). */
  vy?: number;
  /** The ground's rise per metre forward (planks). */
  slope?: number;
  /** Fresh from a hit, 1 → 0. */
  stumble?: number;
  /** Rocked back by a strike, 1 → 0. */
  flinch?: number;
  /** Low on the board (sliding while riding). */
  crouch?: boolean;
  /** A strike in progress: 0 punch, 1 kick, 2 spinning kick, and its age in seconds. */
  strike?: { combo: number; age: number } | null;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (k: number) => {
  const c = clamp(k, 0, 1);
  return c * c * (3 - 2 * c);
};
/** Through a at 0, b at half way, c at 1. */
const arc = (a: number, b: number, c: number, k: number) =>
  2 * (k - 0.5) * (k - 1) * a - 4 * k * (k - 1) * b + 2 * k * (k - 0.5) * c;

/** The shape of a stride at a forward speed. */
export interface Gait {
  /** Distance covered by one full cycle (two steps), m. */
  stride: number;
  /** Distance covered while one foot is on the ground, m. */
  contact: number;
  /** Share of the cycle a foot is on the ground. */
  duty: number;
  /** 0 walking, 1 running. */
  run: number;
}

/** Steps lengthen with speed; faster than a walk, both feet leave the ground between steps. */
export function gaitAt(speed: number): Gait {
  const v = Math.max(0.4, speed);
  const run = smooth((v - 2) / 4);
  const stride = (2 * v) / (2 + 0.15 * v);
  const contact = Math.min(mix(0.77, 0.86, run), stride * 0.62);
  return { stride, contact, duty: contact / stride, run };
}

/** Hip height above its touchdown height, through the cycle: a hop in the air, a sink on the foot. */
function bob(g: Gait, speed: number, phase: number): number {
  if (g.duty >= 0.5) return 0.018 * Math.cos(4 * Math.PI * (phase - g.duty / 2));
  const v = Math.max(0.4, speed);
  const p = (phase * 2) % 1; // one step
  const down = g.duty * 2;
  const stepS = g.stride / v / 2;
  const airS = stepS * (1 - down);
  const up = (G * airS) / 2;
  if (p < down) return ((-up * stepS * down) / Math.PI) * Math.sin((Math.PI * p) / down);
  const t = (p - down) * stepS;
  return up * t - (G * t * t) / 2;
}

/** Cubic through keyframes at uneven times, with the end slopes given. */
function spline(t: readonly number[], y: readonly number[], d0: number, d1: number, u: number) {
  const n = t.length - 1;
  let i = 0;
  while (i < n - 1 && u > t[i + 1]!) i++;
  const slope = (k: number) =>
    k === 0 ? d0 : k === n ? d1 : (y[k + 1]! - y[k - 1]!) / (t[k + 1]! - t[k - 1]!);
  const h = t[i + 1]! - t[i]!;
  const s = (u - t[i]!) / h;
  const s2 = s * s;
  const s3 = s2 * s;
  return (
    (2 * s3 - 3 * s2 + 1) * y[i]! +
    (s3 - 2 * s2 + s) * h * slope(i) +
    (3 * s2 - 2 * s3) * y[i + 1]! +
    (s3 - s2) * h * slope(i + 1)
  );
}

interface Foot {
  /** The ankle, forward of the hips and above the ground, m. */
  z: number;
  y: number;
  /** Toes down (+) or up (−). */
  pitch: number;
}

/** The ankle when the sole touches the ground at `ball` (rolling over the ball or the heel). */
function planted(ball: number, pitch: number): Foot {
  const s = Math.sin(pitch);
  const c = Math.cos(pitch);
  if (pitch >= 0)
    return { z: ball + RIG.sole * s - RIG.ball * c, y: RIG.sole * c + RIG.ball * s, pitch };
  const heel = ball - RIG.ball - RIG.heel;
  return { z: heel + RIG.sole * s + RIG.heel * c, y: RIG.sole * c - RIG.heel * s, pitch };
}

const SWING_T = [0, 0.28, 0.58, 0.84, 1] as const;

/** Where a foot is at a point in its cycle: on the ground for the first `duty`, then swinging. */
export function footAt(g: Gait, phase: number): Foot {
  const front = g.contact * 0.5;
  const land = mix(-0.28, 0.06, g.run);
  const off = mix(0.6, 0.85, g.run);
  if (phase < g.duty) {
    const k = phase / g.duty;
    const pitch = land * (1 - smooth(k / 0.3)) + off * smooth((k - 0.5) / 0.5);
    return planted(front - phase * g.stride, pitch);
  }
  const u = (phase - g.duty) / (1 - g.duty);
  const a = planted(front - g.contact, off);
  const b = planted(front, land);
  const r = g.run;
  // At both ends the foot moves back at the ground's speed, so it leaves and lands without a jerk.
  const dz = -(g.stride - g.contact);
  const zs = [a.z, mix(-0.24, -0.42, r), mix(0.1, 0.12, r), mix(0.3, 0.5, r), b.z];
  const ys = [a.y, mix(0.2, 0.56, r), mix(0.13, 0.46, r), mix(0.13, 0.27, r), b.y];
  const ps = [off, mix(0.7, 1.35, r), mix(0.1, 0.8, r), mix(-0.25, 0.05, r), land];
  return {
    z: spline(SWING_T, zs, dz, dz, u),
    y: spline(SWING_T, ys, 0.6, -0.5, u),
    pitch: spline(SWING_T, ps, 1, 0, u),
  };
}

/** Bend a leg so its ankle reaches (z forward, `drop` below the hip). */
function bend(z: number, drop: number): { thigh: number; knee: number } {
  const d = clamp(Math.hypot(z, drop), 0.2, REACH);
  const T = RIG.thigh;
  const knee = Math.PI - Math.acos(clamp((T * T + SHIN * SHIN - d * d) / (2 * T * SHIN), -1, 1));
  const lift = Math.acos(clamp((T * T + d * d - SHIN * SHIN) / (2 * T * d), -1, 1));
  return { thigh: -(Math.atan2(z, drop) + lift), knee: knee + SHIN_TILT };
}

/** The height of a foot's lowest point in a pose (over level ground, from the body's root). */
function lowest(P: Float64Array, side: 0 | 1): number {
  const o = J.leg + side * 4;
  const a = P[o]!;
  const b = a + P[o + 2]!;
  const c = b + P[o + 3]!;
  const ankle = -RIG.thigh * Math.cos(a) - RIG.shin * Math.cos(b) - RIG.ankleZ * Math.sin(b);
  const sole = -RIG.sole * Math.cos(c) - Math.max(RIG.ball * Math.sin(c), -RIG.heel * Math.sin(c));
  return P[J.hipY]! + (ankle + sole) * Math.cos(P[o + 1]!);
}

/** A weight on a damped spring. */
class Spring {
  x = 0;
  v = 0;
  constructor(
    /** Stiffness as a natural frequency, rad/s. */
    private w: number,
    /** 1 settles without overshoot, less swings past. */
    private damping: number,
  ) {}
  step(target: number, dt: number): number {
    // Small steps, so a slow frame can't make it blow up.
    for (let left = dt; left > 1e-9; left -= 1 / 240) {
      const h = Math.min(left, 1 / 240);
      this.v += (this.w * this.w * (target - this.x) - 2 * this.damping * this.w * this.v) * h;
      this.x += this.v * h;
    }
    return this.x;
  }
}

export class Motion {
  /** The pose to draw, after update(). */
  readonly pose = new Float64Array(POSE_SIZE);
  /** A foot came down in the last update. */
  footfall = false;
  /** How far the last landing is pressing the body down, m. */
  get sink(): number {
    return this.crouch.x;
  }

  private target = new Float64Array(POSE_SIZE);
  private offset = new Float64Array(POSE_SIZE);
  private offsetT = 0;
  private offsetW = 14;
  private started = false;
  private mode: Mode = "idle";
  private time = 0;
  /** Where side 0's foot is in its cycle (side 1 is half a cycle on). */
  private phase = 0;
  /** The leg in front during a jump. */
  private lead = 0;
  private airS = 0;
  private lastVy = 0;
  private pace = 0;
  private slope = 0;
  private lastStumble = 0;
  private crouch = new Spring(17, 0.62);
  private jolt = new Spring(13, 0.5);
  private bank = new Spring(24, 0.55);
  private turn = new Spring(26, 0.8);

  update(i: MotionInput): void {
    const { dt, mode, speed } = i;
    const side = i.side ?? 0;
    const stumble = i.stumble ?? 0;
    const vy = i.vy ?? 0;
    this.time += dt;
    this.footfall = false;
    const T = this.target;
    T.fill(0);

    // Pushing off: the body leans in while it's still catching up with the speed.
    const surge = clamp(speed - this.pace, 0, 10);
    this.pace += (speed - this.pace) * (1 - Math.exp(-dt * 7));
    this.slope += (clamp(i.slope ?? 0, -0.7, 0.7) - this.slope) * (1 - Math.exp(-dt * 25));

    const changed = this.started && mode !== this.mode;
    const was = this.mode;
    this.mode = mode;
    if (changed && mode === "air") {
      // The leg already swinging forward leads.
      this.lead = this.phase > 0.5 ? 0 : 1;
      this.airS = 0;
    }
    if (vy < 0 || mode === "air") this.lastVy = mode === "air" ? vy : this.lastVy;
    const landed = this.lastVy < 0 && mode !== "air";
    if (landed) {
      // The legs give under the fall, the harder the deeper; the front foot lands first.
      const hit = Math.min(18, -this.lastVy);
      this.crouch.v += hit * 0.5;
      this.jolt.v += hit * 0.22;
      this.phase = this.lead === 0 ? 0 : 0.5;
      this.footfall = true;
    }
    if (mode !== "air") this.lastVy = 0;
    if (stumble > this.lastStumble + 0.3) this.jolt.v += 6;
    this.lastStumble = stumble;
    const sink = clamp(this.crouch.step(0, dt), -0.03, 0.36);
    const jolt = this.jolt.step(0, dt);
    const bank = this.bank.step(clamp(side, -16, 16) * 0.024, dt);
    const turn = this.turn.step(Math.atan2(side, Math.max(4, speed)) * 0.5, dt);

    switch (mode) {
      case "idle":
        this.idle(T);
        break;
      case "guard":
        this.guard(T);
        break;
      case "move":
        this.stride(T, i, sink, landed);
        break;
      case "air":
        this.airS += dt;
        this.air(T, vy);
        break;
      case "slide":
        this.slide(T);
        break;
      case "ride":
        this.ride(T, i, sink, vy);
        break;
    }

    // What every move shares: leaning into turns, landings, stumbles and knocks.
    T[J.bodyRoll]! -= bank;
    T[J.headRoll]! += bank * 0.7;
    if (mode !== "ride") {
      T[J.bodyYaw]! += turn;
      T[J.headYaw]! -= turn * 0.8;
    }
    // The leg on the outside of the turn pushes from further out.
    T[J.leg + 1]! -= Math.max(0, bank) * 0.5;
    T[J.leg + 5]! -= Math.min(0, bank) * 0.5;
    if (mode !== "slide") {
      const lean = sink * 0.9 + jolt + (mode === "move" ? surge * 0.045 : 0);
      T[J.chestPitch]! += lean;
      T[J.headPitch]! -= lean * 0.75;
    }
    for (const a of [J.arm, J.arm + 3]) T[a + 1]! += sink * 1.6 + Math.abs(bank) * 0.8;
    if (stumble > 0) {
      const f = this.time * 13;
      T[J.chestPitch]! += 0.4 * stumble;
      T[J.headPitch]! -= 0.25 * stumble;
      T[J.bodyRoll]! += Math.sin(f) * 0.1 * stumble;
      for (const [a, s] of [
        [J.arm, 1],
        [J.arm + 3, -1],
      ] as const) {
        // Arms thrown out to catch the balance.
        T[a]! = mix(T[a]!, -0.9 + s * 0.6 * Math.sin(f), stumble * 0.8);
        T[a + 1]! += 0.8 * stumble;
        T[a + 2]! = mix(T[a + 2]!, -0.5, stumble * 0.7);
      }
    }
    if (i.flinch) {
      const f = i.flinch;
      T[J.bodyPitch]! -= 0.22 * f;
      T[J.chestPitch]! -= 0.4 * f;
      T[J.headPitch]! -= 0.35 * f * f;
      for (const a of [J.arm, J.arm + 3]) {
        T[a]! = mix(T[a]!, -1, f * 0.8);
        T[a + 1]! += 0.5 * f;
      }
    }

    // A new move starts from the last pose and the difference dies away.
    const P = this.pose;
    if (changed) {
      this.offsetT = 0;
      this.offsetW = mode === "air" ? 30 : was === "air" ? 34 : mode === "slide" ? 24 : 16;
      for (let k = 0; k < POSE_SIZE; k++) this.offset[k] = P[k]! - T[k]!;
    }
    this.offsetT += dt;
    const w = this.offsetW * this.offsetT;
    const left = this.started ? (1 + w) * Math.exp(-w) : 0;
    for (let k = 0; k < POSE_SIZE; k++) P[k] = T[k]! + this.offset[k]! * left;
    this.started = true;
    // Half way between two moves a foot can point through the ground: stand on it instead.
    if (mode !== "air" && left > 0.001)
      P[J.rootY]! += Math.max(0, -Math.min(lowest(P, 0), lowest(P, 1)) - 0.01);
    if (i.strike && i.strike.age < STRIKE_ANIM_S) strike(P, i.strike.combo, i.strike.age);
  }

  /** Aim a leg at an ankle position; `out` is how far the foot is to the side of its hip. */
  private reach(T: Float64Array, side: 0 | 1, f: Foot, out = 0): void {
    const o = J.leg + side * 4;
    const drop = T[J.hipY]! - f.y;
    const { thigh, knee } = bend(f.z, Math.hypot(drop, out));
    T[o] = thigh;
    T[o + 1] = Math.atan2(out, drop);
    T[o + 2] = knee;
    T[o + 3] = f.pitch - thigh - knee;
  }

  private arms(T: Float64Array, a: readonly number[], b: readonly number[]): void {
    for (let k = 0; k < 3; k++) {
      T[J.arm + k] = a[k]!;
      T[J.arm + 3 + k] = b[k]!;
    }
  }

  /** Walking and running. */
  private stride(T: Float64Array, i: MotionInput, sink: number, landed: boolean): void {
    const dist = i.dist ?? i.speed * i.dt;
    const g = gaitAt(i.speed);
    const before = this.phase;
    // (A landing already put the front foot down for this frame.)
    if (!landed) {
      const p = before + Math.max(0, dist) / g.stride;
      this.footfall = Math.floor(p * 2) > Math.floor(before * 2);
      this.phase = p % 1;
    }
    const phase = this.phase;
    const fast = clamp((i.speed - 8) / 12, 0, 1);
    const slope = this.slope;
    T[J.hipY] = mix(0.945, 0.92, g.run) + bob(g, i.speed, phase) - sink - 0.1 * Math.abs(slope);
    for (const s of [0, 1] as const) {
      const f = footAt(g, (phase + s * 0.5) % 1);
      f.y += slope * f.z;
      f.pitch -= Math.atan(slope);
      this.reach(T, s, f);
    }
    // Hips and shoulders turn against each other; each arm swings against its own leg.
    const c = Math.cos(2 * Math.PI * (phase - (g.duty + 0.92 * (1 - g.duty))));
    const stance = Math.cos(2 * Math.PI * (phase - g.duty / 2));
    T[J.hipYaw] = 0.09 * c;
    T[J.hipRoll] = 0.035 * stance;
    T[J.chestPitch] = mix(0.05, 0.17 + 0.09 * fast, g.run) + 0.35 * Math.max(0, slope);
    T[J.chestYaw] = -mix(0.1, 0.2, g.run) * c;
    T[J.chestRoll] = -0.04 * stance;
    T[J.headPitch] = -0.8 * T[J.chestPitch]!;
    T[J.headYaw] = -0.85 * T[J.chestYaw]!;
    T[J.headRoll] = 0.03 * stance;
    const swing = mix(0.34, 0.8 + 0.15 * fast, g.run);
    const elbow = mix(-0.35, -1.55, g.run);
    const give = mix(0.12, 0.35, g.run);
    const out = mix(0.14, 0.17, g.run);
    const back = mix(0, 0.12, g.run);
    this.arms(
      T,
      [back + swing * c, out, elbow + give * c],
      [back - swing * c, out, elbow - give * c],
    );
  }

  /** Off the ground: drive the front knee up, gather the back leg, then reach for the landing. */
  private air(T: Float64Array, vy: number): void {
    const k = clamp((1 - vy / JUMP_V) / 2, 0, 1);
    T[J.hipY] = 0.96;
    const L = J.leg + this.lead * 4;
    const R = J.leg + (1 - this.lead) * 4;
    T[L] = arc(-0.85, -1.35, -0.62, k);
    T[L + 2] = arc(1.35, 1.45, 0.5, k);
    T[L + 3] = arc(0.35, 0.25, 0.1, k);
    T[R] = arc(0.62, 0.1, -0.05, k);
    T[R + 2] = arc(0.35, 1.5, 0.85, k);
    T[R + 3] = arc(0.8, 0.5, 0.2, k);
    T[J.chestPitch] = arc(0.12, 0.34, 0.16, k);
    T[J.headPitch] = -0.7 * T[J.chestPitch]!;
    const s = this.lead === 0 ? 1 : -1;
    T[J.chestYaw] = -0.2 * s * (1 - k);
    // A long fall: the arms circle for balance.
    const fall = clamp((-vy - JUMP_V) / 4, 0, 1);
    const f = this.airS * 14;
    const back = [arc(0.75, 0.35, -0.25, k), 0.2 + 0.65 * k, arc(-1.2, -1.1, -0.7, k)];
    const front = [arc(-1.5, -1.3, -0.65, k), 0.15 + 0.7 * k, arc(-1.3, -1.1, -0.7, k)];
    back[0]! += fall * 0.6 * Math.sin(f);
    front[0]! += fall * 0.6 * Math.cos(f);
    if (this.lead === 0) this.arms(T, back, front);
    else this.arms(T, front, back);
  }

  /** Feet first along the ground, leaning back on one hand. */
  private slide(T: Float64Array): void {
    const shake = Math.sin(this.time * 47) * 0.012;
    T[J.hipY] = 0.25 + shake * 0.4;
    this.reach(T, 0, planted(0.98, -0.3));
    this.reach(T, 1, planted(0.6, 0), 0.06);
    T[J.chestPitch] = -1.02 + shake;
    T[J.chestYaw] = -0.25;
    T[J.headPitch] = 0.78;
    T[J.headYaw] = 0.2;
    this.arms(T, [-0.35, 0.35, -0.8], [1.0 - shake, 0.55, -0.35]);
  }

  /** Riding the skateboard: side on, knees soft, arms out. */
  private ride(T: Float64Array, i: MotionInput, sink: number, vy: number): void {
    const low = i.crouch ? 1 : 0;
    const air = vy ? clamp(1 - Math.abs(vy) / JUMP_V, 0, 1) : 0;
    const sway = Math.sin(this.time * 2.6);
    T[J.rootY] = DECK_Y;
    T[J.bodyYaw] = 1.2;
    T[J.hipY] = mix(0.8, 0.42, low) - 0.12 * air - sink * 0.8 + 0.01 * sway;
    // Side on, the +x foot is the back one: on a plank it stands lower.
    const tilt = this.slope * 0.29;
    for (const s of [0, 1] as const)
      this.reach(T, s, { z: 0.02, y: RIG.sole - (s ? tilt : -tilt), pitch: 0 }, (s ? 1 : -1) * 0.2);
    T[J.chestPitch] = mix(0.3, 0.85, low);
    T[J.chestYaw] = -0.55;
    T[J.headPitch] = -0.6 * T[J.chestPitch]!;
    T[J.headYaw] = -0.6;
    this.arms(
      T,
      [-0.25, 0.85 + 0.12 * sway + 0.3 * air, -0.5],
      [-0.25, 0.85 - 0.12 * sway + 0.3 * air, -0.5],
    );
  }

  /** Standing easy: arms loose, a slow breath, a little sway. */
  private idle(T: Float64Array): void {
    const br = Math.sin(this.time * 2.2);
    const sway = Math.sin(this.time * 0.9);
    T[J.hipY] = RIG.stand - 0.012 + br * 0.003;
    T[J.hipRoll] = sway * 0.02;
    this.reach(T, 0, planted(RIG.ball + 0.02, 0), -0.05);
    this.reach(T, 1, planted(RIG.ball - 0.02, 0), 0.05);
    T[J.chestPitch] = 0.03 + br * 0.015;
    T[J.chestRoll] = -sway * 0.02;
    T[J.headPitch] = -0.03;
    T[J.headYaw] = Math.sin(this.time * 0.7) * 0.15;
    this.arms(T, [0.05, 0.14 + br * 0.02, -0.25], [0.05, 0.14 + br * 0.02, -0.25]);
  }

  /** Squaring up: knees bent, one foot forward, fists up, weight shifting. */
  private guard(T: Float64Array): void {
    const s = Math.sin(this.time * 6);
    T[J.hipY] = 0.87 + s * 0.012;
    this.reach(T, 0, planted(RIG.ball + 0.22, 0), -0.08);
    this.reach(T, 1, planted(RIG.ball - 0.2, 0.25), 0.08);
    T[J.chestPitch] = 0.16;
    T[J.chestYaw] = 0.3 + s * 0.04;
    T[J.headPitch] = -0.1;
    T[J.headYaw] = -0.3;
    this.arms(T, [-1.05 + s * 0.05, 0.12, -1.6], [-0.75 - s * 0.05, 0.15, -1.9]);
  }
}

/** Strikes go over whatever the body is doing: out fast, back slower. */
function strike(P: Float64Array, combo: number, age: number): void {
  const e = smooth(age / 0.07) * (1 - smooth((age - 0.12) / (STRIKE_ANIM_S - 0.12)));
  const to = (k: number, v: number, by = e) => {
    P[k] = mix(P[k]!, v, by);
  };
  const leg = J.leg + 4;
  const arm = J.arm + 3;
  if (combo === 0) {
    // Punch: hips and shoulder turn behind the arm, the other fist pulls back.
    to(arm, -1.6 - P[J.chestPitch]!);
    to(arm + 1, 0.02);
    to(arm + 2, -0.08);
    to(J.arm, 0.6);
    to(J.arm + 2, -1.9);
    to(J.chestYaw, -0.6);
    to(J.headYaw, 0.55);
    P[J.hipYaw]! -= 0.2 * e;
  } else if (combo === 1) {
    // Kick: the knee comes up first, then the shin snaps out; the body leans back against it.
    const snap = smooth((age - 0.03) / 0.07);
    to(leg, -1.55);
    to(leg + 2, mix(1.6, 0.12, snap));
    to(leg + 3, -0.15);
    to(J.chestPitch, -0.22);
    to(J.headPitch, 0.2);
    to(J.arm, -0.9);
    to(arm, 0.7);
  } else {
    // Spinning kick: one full turn, quickest in the middle, the leg swung out by it.
    P[J.bodyYaw]! += smooth(age / STRIKE_ANIM_S) * Math.PI * 2;
    to(leg, -1.05);
    to(leg + 1, 0.75);
    to(leg + 2, 0.12);
    to(J.chestPitch, 0.05);
    to(J.chestRoll, 0.3);
    for (const a of [J.arm, arm]) {
      to(a + 1, 0.95);
      to(a, -0.2);
    }
  }
}
