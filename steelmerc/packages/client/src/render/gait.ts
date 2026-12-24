// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * How suits move. Presentation only: the simulation decides where a mech is, this decides how its
 * legs and body carry it there.
 *
 * - Feet are planted at fixed spots on the ground and stay there until they lift off. The legs are
 *   solved backwards from the feet (two-bone IK), so soles don't slide.
 * - Step length grows with speed and leg length, the way it does for walking and running animals.
 *   When a step gets longer than a leg can reach, both feet leave the ground: the walk becomes a run.
 * - The hips ride on a spring. They keep their falling speed when the feet land, so a landing
 *   crouches as deep as the fall was fast.
 *
 * Lengths are meters, angles are radians. +y is up and −z is forward, as in the simulation.
 */

const G = 9.81;
const TAU = Math.PI * 2;
/** Legs never lock completely straight. */
const REACH = 0.985;
/** Share of a step cycle each foot is on the ground at a slow walk. */
const WALK_DUTY = 0.62;
/** Ground covered while a foot is planted, as a share of hip height. Longer steps leave the ground. */
const PLANTED_TRAVEL = 0.95;
/** How far the hips may sink to make long steps, as a share of hip height. */
const STEP_CROUCH = 0.16;
/** Real running bounce is hard to see at this scale; exaggerate it a little. */
const BOUNCE = 1.6;
/** Above this gap to the ground a mech is airborne (running down a ramp isn't). */
const AIR_GAP = 0.4;
/** Moving further than this in one frame is a respawn, not a step. */
const TELEPORT = 12;

const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
const mix = (a: number, b: number, t: number): number => a + (b - a) * t;
const smooth = (t: number): number => {
  const u = clamp(t, 0, 1);
  return u * u * (3 - 2 * u);
};
const wrap = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));
/** Share of the gap to close this frame to follow with time constant `tau`. */
const follow = (dt: number, tau: number): number => 1 - Math.exp(-dt / tau);

export interface Vec {
  x: number;
  y: number;
  z: number;
}

/** One leg as modeled, standing. Offsets are along the leg's joints; the knee and ankle bend on x. */
export interface LegGeometry {
  hip: Vec;
  /** Hip to knee, and knee to ankle, with both joints at zero rotation. */
  knee: Vec;
  ankle: Vec;
  /** Where the ankle rests over the ground when standing. */
  home: { x: number; z: number };
  /** Ankle height over the sole. */
  ankleHeight: number;
  /** Ankle to the ball of the foot (forward) and to the heel (back). */
  toe: number;
  heel: number;
}

export interface GaitInput {
  /** Where the simulation has the mech, and which way its legs face. */
  pos: Vec;
  yaw: number;
  grounded: boolean;
  jetting: boolean;
  /** Ground height near the mech at a point. */
  groundAt: (x: number, z: number) => number;
  /** Destroyed legs: [left, right]. */
  lost: readonly [boolean, boolean];
}

export interface LegPose {
  hipX: number;
  hipZ: number;
  kneeX: number;
  /** The sole's yaw in the world, and its pitch (negative points the toes down). */
  footYaw: number;
  footPitch: number;
}

export interface Footfall {
  x: number;
  y: number;
  z: number;
  /** 0 to 1: a slow step to a hard landing. */
  force: number;
  landing: boolean;
}

interface Foot {
  planted: boolean;
  /** Sole contact point below the ankle, and the way the foot points, in the world. */
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  /** Where the current swing started. */
  from: { x: number; y: number; z: number; yaw: number; pitch: number; phase: number };
}

/** Two-bone leg solve. `t` is the ankle relative to the hip, in the frame of the hips. */
export function solveLeg(
  leg: Pick<LegGeometry, "knee" | "ankle">,
  t: Vec,
): { hipX: number; hipZ: number; kneeX: number } {
  // Joints bend on x only, so the ankle's sideways offset is fixed; the hip's roll does the rest.
  const side = leg.knee.x + leg.ankle.x;
  const down = Math.sqrt(Math.max(0.01, t.x * t.x + t.y * t.y - side * side));
  const hipZ = wrap(Math.atan2(t.y, t.x) - Math.atan2(-down, side));
  const a = Math.hypot(leg.knee.y, leg.knee.z);
  const b = Math.hypot(leg.ankle.y, leg.ankle.z);
  const d = clamp(Math.hypot(down, t.z), Math.abs(a - b) + 0.05, (a + b) * 0.999);
  // Angles in the y–z plane, measured from straight down toward forward (a positive x rotation).
  const angle = (y: number, z: number) => Math.atan2(-z, -y);
  const thigh = angle(-down, t.z) + Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  const kneeBend = Math.PI - Math.acos(clamp((a * a + b * b - d * d) / (2 * a * b), -1, 1));
  const hipX = thigh - angle(leg.knee.y, leg.knee.z);
  const kneeX = thigh - kneeBend - angle(leg.ankle.y, leg.ankle.z) - hipX;
  return { hipX: wrap(hipX), hipZ, kneeX: wrap(kneeX) };
}

/** Length of one full cycle (a step with each foot) at a speed, m. Heavier mechs take shorter steps. */
export function strideLength(speed: number, legHeight: number, tons: number): number {
  const v = Math.abs(speed) / Math.sqrt(G * legHeight);
  return 1.2 * (v / 0.5) ** 0.65 * legHeight * (1.07 - tons / 300);
}

export class Gait {
  /** Hips relative to the standing pose. */
  readonly hips = { x: 0, y: 0, pitch: 0, yaw: 0, roll: 0 };
  /** Upper body lean in the direction the legs face: forward (negative tips forward) and sideways. */
  readonly lean = { pitch: 0, roll: 0 };
  readonly legs: [LegPose, LegPose] = [
    { hipX: 0, hipZ: 0, kneeX: 0, footYaw: 0, footPitch: 0 },
    { hipX: 0, hipZ: 0, kneeX: 0, footYaw: 0, footPitch: 0 },
  ];
  /** Vertical movement a pilot would feel, m. */
  bob = 0;
  airborne = false;
  /** Feet that came down in the last update. */
  readonly footfalls: Footfall[] = [];

  private feet: [Foot, Foot] | null = null;
  private phase = 0;
  private stepping = false;
  private last = { x: 0, y: 0, z: 0, yaw: 0 };
  private vel = { x: 0, y: 0, z: 0 };
  private yawRate = 0;
  private accel = 0;
  private prevForward = 0;
  private activity = 0;
  private spring = { y: 0, v: 0 };
  /** Smooths small ground steps the simulation takes in one tick. */
  private rootY = 0;
  private readonly hipHeight: number;
  private readonly reach: [number, number];
  private readonly restDrop: number;
  private readonly hipZ: number;
  /** Ground covered while a foot is planted, at most, m. */
  private readonly travel: number;

  constructor(
    private readonly geo: readonly [LegGeometry, LegGeometry],
    private readonly tons: number,
  ) {
    this.reach = geo.map(
      (g) => (Math.hypot(g.knee.y, g.knee.z) + Math.hypot(g.ankle.y, g.ankle.z)) * REACH,
    ) as [number, number];
    this.hipHeight = (geo[0].hip.y + geo[1].hip.y) / 2;
    this.hipZ = (geo[0].hip.z + geo[1].hip.z) / 2;
    this.travel = Math.min(
      PLANTED_TRAVEL * this.hipHeight,
      ...geo.map((g, i) => {
        const up = g.hip.y - STEP_CROUCH * this.hipHeight - g.ankleHeight;
        return 2 * Math.sqrt(Math.max(1, this.reach[i]! ** 2 - up * up));
      }),
    );
    // Some models stand with a foot off the ground. Lower the hips until both soles touch.
    this.restDrop = Math.min(
      0,
      ...geo.map((g, i) => {
        const dz = g.home.z - g.hip.z;
        return Math.sqrt(this.reach[i]! ** 2 - dz * dz) + g.ankleHeight - g.hip.y;
      }),
    );
  }

  /** Forget motion and stand at a new spot. */
  private reset(p: GaitInput): void {
    this.last = { ...p.pos, yaw: p.yaw };
    this.vel = { x: 0, y: 0, z: 0 };
    this.yawRate = this.accel = this.prevForward = this.activity = 0;
    this.spring = { y: 0, v: 0 };
    this.rootY = p.pos.y;
    this.stepping = false;
    this.airborne = false;
    this.feet = [0, 1].map((i) => {
      const h = this.home(i, p.pos.x, p.pos.z, p.yaw, 0);
      const at = { x: h.x, y: p.pos.y, z: h.z, yaw: p.yaw, pitch: 0 };
      return { planted: true, ...at, from: { ...at, phase: 0 } };
    }) as [Foot, Foot];
  }

  /** Where a foot belongs under a mech at x, z. Moving mechs even out a staggered standing pose. */
  private home(i: number, x: number, z: number, yaw: number, moving: number): Vec {
    const g = this.geo[i]!;
    const other = this.geo[1 - i]!;
    const fz = mix(g.home.z, (g.home.z + other.home.z) / 2, moving);
    const fx = g.home.x * (1 - 0.15 * moving);
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    return { x: x + fx * c + fz * s, y: 0, z: z - fx * s + fz * c };
  }

  update(p: GaitInput, dt: number): void {
    this.footfalls.length = 0;
    const jump = Math.hypot(p.pos.x - this.last.x, p.pos.y - this.last.y, p.pos.z - this.last.z);
    if (!this.feet || jump > TELEPORT) this.reset(p);
    if (dt <= 0) return;
    const feet = this.feet!;

    // Motion as drawn, not as commanded: a mech pushing against a wall doesn't run in place.
    const k = follow(dt, 0.07);
    const vy = (p.pos.y - this.last.y) / dt;
    this.vel.x += ((p.pos.x - this.last.x) / dt - this.vel.x) * k;
    this.vel.z += ((p.pos.z - this.last.z) / dt - this.vel.z) * k;
    const falling = this.vel.y;
    this.vel.y += (vy - this.vel.y) * follow(dt, 0.03);
    this.yawRate += (wrap(p.yaw - this.last.yaw) / dt - this.yawRate) * k;
    this.last = { ...p.pos, yaw: p.yaw };
    const sin = Math.sin(p.yaw);
    const cos = Math.cos(p.yaw);
    const forward = -this.vel.x * sin - this.vel.z * cos;
    const speed = Math.hypot(this.vel.x, this.vel.z);
    this.accel += ((forward - this.prevForward) / dt - this.accel) * follow(dt, 0.15);
    this.prevForward = forward;

    const floor = p.groundAt(p.pos.x, p.pos.z);
    /** Ground under a foot; over a ledge, the level the mech stands on. */
    const groundAt = (x: number, z: number): number => {
      const y = p.groundAt(x, z);
      return Math.abs(y - floor) > 1.2 ? floor : y;
    };
    const wasAirborne = this.airborne;
    this.airborne = !p.grounded && p.pos.y - floor > (wasAirborne ? 0.02 : AIR_GAP);
    if (this.airborne) this.rootY = p.pos.y;
    else this.rootY += (p.pos.y - this.rootY) * follow(dt, 0.06);

    // --- Step timing
    const L = this.hipHeight;
    const v = speed / Math.sqrt(G * L);
    const stride = Math.max(0.5, strideLength(speed, L, this.tons));
    const duty = clamp(this.travel / stride, 0.16, WALK_DUTY);
    const run = smooth((0.56 - duty) / 0.16);
    const moving = smooth(speed / 2);
    const heavy = clamp((this.tons - 25) / 70, 0, 1);
    const rate = Math.max(
      speed > 0.3 ? speed / stride : 0,
      mix(0.62, 0.45, heavy),
      Math.min(1.2, 0.5 + Math.abs(this.yawRate) * 0.6),
    );
    this.activity += ((this.stepping && !this.airborne ? 1 : 0) - this.activity) * follow(dt, 0.15);

    if (wasAirborne && !this.airborne) this.land(p, falling, speed, duty, groundAt);
    if (this.airborne) this.fly(p, dt, floor, wasAirborne);
    else {
      this.schedule(p, speed, duty);
      if (this.stepping) this.phase = (this.phase + Math.min(rate * dt, 0.15)) % 1;
      for (const i of [0, 1] as const)
        this.stepFoot(i, feet[i], p, { dt, duty, rate, run, moving, speed, forward }, groundAt);
    }

    this.moveBody(p, dt, { duty, run, v, moving, forward, heavy, stride, rate });
    this.solve(p);
  }

  /** Start stepping when the mech moves or a foot is out of place; stop once both feet are home. */
  private schedule(p: GaitInput, speed: number, duty: number): void {
    const feet = this.feet!;
    const moves = speed > 0.3 || Math.abs(this.yawRate) > 0.06;
    const off = feet.map((f, i) => {
      const h = this.home(i, p.pos.x, p.pos.z, p.yaw, 0);
      return Math.hypot(f.x - h.x, f.z - h.z) + Math.abs(wrap(f.yaw - p.yaw)) * 1.5;
    }) as [number, number];
    const settled = feet[0].planted && feet[1].planted && Math.max(...off) < 0.3;
    if (!this.stepping && (moves || !settled)) {
      this.stepping = true;
      // The foot that is furthest out of place goes first.
      this.phase = off[1] > off[0] ? (duty + 0.5) % 1 : duty;
    } else if (this.stepping && !moves && settled) this.stepping = false;
  }

  private stepFoot(
    i: 0 | 1,
    f: Foot,
    p: GaitInput,
    s: {
      dt: number;
      duty: number;
      rate: number;
      run: number;
      moving: number;
      speed: number;
      forward: number;
    },
    groundAt: (x: number, z: number) => number,
  ): void {
    if (!this.stepping) {
      f.pitch -= f.pitch * follow(s.dt, 0.08);
      return;
    }
    const ph = (this.phase + i * 0.5) % 1;
    const dir = clamp(s.forward / 4, -1, 1);
    const L = this.hipHeight;
    const drag = p.lost[i] ? 0.35 : 1; // a wrecked leg barely clears the ground

    if (f.planted) {
      if (ph < s.duty) {
        // A foot can touch down between frames, a little high: finish the step.
        f.y += (groundAt(f.x, f.z) - f.y) * follow(s.dt, 0.025);
        // Roll from heel to toe over the planted foot.
        const u = ph / s.duty;
        const strike = 0.2 * (1 - smooth(u / 0.2)) * (1 - s.run * 0.7);
        const off = -mix(0.35, 0.55, s.run) * smooth((u - 0.55) / 0.45);
        f.pitch = (dir >= 0 ? strike + off : -strike * 0.5 - off * 0.4) * Math.abs(dir) * drag;
        return;
      }
      f.planted = false;
      f.from = { x: f.x, y: f.y, z: f.z, yaw: f.yaw, pitch: f.pitch, phase: s.duty };
    } else if (ph < f.from.phase) {
      f.planted = true;
      this.footfalls.push({
        x: f.x,
        y: f.y,
        z: f.z,
        force: clamp(0.15 + s.speed / 28 + this.tons / 400, 0, 0.85),
        landing: false,
      });
      return;
    }

    // Swing to where the foot should come down: ahead of the hips by half the planted travel.
    const u = clamp((ph - f.from.phase) / (1 - f.from.phase), 0, 1);
    const left = Math.max(0, 1 - ph) / s.rate;
    const lead = left + s.duty / s.rate / 2;
    const yaw = p.yaw + this.yawRate * lead;
    const h = this.home(i, p.pos.x + this.vel.x * lead, p.pos.z + this.vel.z * lead, yaw, s.moving);
    const e = mix(smooth(u), u, 0.35 * s.run);
    const ty = groundAt(h.x, h.z);
    f.x = mix(f.from.x, h.x, e);
    f.z = mix(f.from.z, h.z, e);
    f.yaw = f.from.yaw + wrap(yaw - f.from.yaw) * smooth(u);
    // Running feet come up high behind the body and reach forward low.
    const peak = Math.sin(Math.PI * u ** mix(1, 0.8, s.run));
    const lift = L * mix(mix(0.07, 0.13, s.moving), 0.27, s.run) * peak * drag;
    f.y = mix(f.from.y, ty, smooth(u)) + lift;
    const strike = 0.2 * (1 - s.run * 0.7) * dir;
    f.pitch =
      mix(f.from.pitch, dir >= 0 ? strike : strike * 0.5, smooth(u * 1.15)) -
      0.35 * s.run * Math.abs(dir) * Math.sin(Math.PI * u) * (1 - u);
  }

  /** Airborne legs: push off, trail while climbing, then reach for the ground. */
  private fly(p: GaitInput, dt: number, floor: number, already: boolean): void {
    const gap = p.pos.y - floor;
    const fall = smooth((1 - this.vel.y) / 7);
    const near = 1 - smooth((gap - 1) / 6);
    const reachDown = this.vel.y < 0 ? Math.max(fall, near * 0.8) : 0;
    const sin = Math.sin(p.yaw);
    const cos = Math.cos(p.yaw);
    const forward = -this.vel.x * sin - this.vel.z * cos;
    this.stepping = false;
    this.feet!.forEach((f, i) => {
      const g = this.geo[i]!;
      const R = this.reach[i]!;
      if (f.planted) {
        // A foot stays down until the leg is pulled straight.
        const h = this.home(i, p.pos.x, p.pos.z, p.yaw, 0);
        const away = Math.hypot(f.x - h.x, f.z - h.z);
        const span = Math.hypot(p.pos.y + g.hip.y + this.restDrop - f.y - g.ankleHeight, away);
        f.pitch += (-0.5 - f.pitch) * follow(dt, 0.12);
        if (span < R * 1.04 && !(already && !p.jetting && this.vel.y < 0)) return;
        f.planted = false;
      }
      // Offsets from the hip: climbing legs hang bent, one behind the other.
      const trail = clamp(forward * 0.02, -0.25, 0.4);
      const upZ = (i === 0 ? 0.32 : -0.1) + trail;
      const upY = i === 0 ? 0.82 : 0.7;
      const z = mix(upZ, i === 0 ? 0.04 : -0.1, reachDown) * R + g.hip.z;
      const drop = mix(upY, 0.95, reachDown) * R;
      const x = g.home.x * 0.92;
      const tx = p.pos.x + x * cos + z * sin;
      const tz = p.pos.z - x * sin + z * cos;
      const ty = p.pos.y + g.hip.y + this.restDrop + this.spring.y - drop - g.ankleHeight;
      // The foot already travels with the body; ease only its place relative to the hips.
      const e = follow(dt, 0.16);
      f.x += this.vel.x * dt;
      f.z += this.vel.z * dt;
      f.y += this.vel.y * dt;
      f.x += (tx - f.x) * e;
      f.z += (tz - f.z) * e;
      f.y = Math.max(floor, f.y + (ty - f.y) * e);
      f.yaw += wrap(p.yaw - f.yaw) * e;
      f.pitch += (mix(-0.5, 0.06, reachDown) - f.pitch) * follow(dt, 0.12);
    });
  }

  private land(
    p: GaitInput,
    falling: number,
    speed: number,
    duty: number,
    groundAt: (x: number, z: number) => number,
  ): void {
    const feet = this.feet!;
    const impact = clamp(-falling, 0, 20);
    // The feet stop; the hips are still falling.
    this.spring.v -= impact;
    const force = clamp(0.25 + impact / 16, 0, 1);
    const running = speed > 3;
    // At speed one foot takes the landing and the other carries on into the next step.
    const lead = running ? 1 : -1; // the right foot reaches further forward (see fly)
    for (const [i, f] of feet.entries()) {
      if (running && i !== lead) {
        const ph = (0.02 + 0.5) % 1;
        f.planted = ph < duty;
        f.from = { x: f.x, y: f.y, z: f.z, yaw: f.yaw, pitch: f.pitch, phase: ph };
        if (!f.planted) continue;
      }
      f.planted = true;
      f.y = groundAt(f.x, f.z);
      this.footfalls.push({ x: f.x, y: f.y, z: f.z, force, landing: true });
    }
    if (running) {
      this.stepping = true;
      this.phase = 0.52; // the right foot runs half a cycle ahead, so it has just come down
    }
  }

  private moveBody(
    p: GaitInput,
    dt: number,
    s: {
      duty: number;
      run: number;
      v: number;
      moving: number;
      forward: number;
      heavy: number;
      stride: number;
      rate: number;
    },
  ): void {
    const L = this.hipHeight;
    const act = this.activity;

    // Hip suspension. Small steps so a slow frame can't blow it up.
    const w = mix(9.5, 6.5, s.heavy);
    for (let left = dt; left > 1e-6; left -= 1 / 120) {
      const h = Math.min(left, 1 / 120);
      this.spring.v += (-w * w * this.spring.y - 2 * 0.72 * w * this.spring.v) * h;
      this.spring.y += this.spring.v * h;
      if (this.spring.y < -0.32 * L) {
        this.spring.y = -0.32 * L;
        this.spring.v = Math.max(0, this.spring.v);
      }
    }

    // Walking: the hips vault over the planted leg, highest as it passes underneath.
    // Running: they sink into the planted leg and fly in a real ballistic arc between steps.
    const mid = this.phase - s.duty / 2;
    const vault = Math.cos(2 * TAU * mid) * 0.018 * L * mix(0.4, 1, s.moving);
    const step = (this.phase * 2) % 1;
    const down = Math.min(1, s.duty * 2);
    const stepTime = 0.5 / s.rate;
    const air = (1 - down) * stepTime;
    const lift = G * air * BOUNCE; // slope ×2 at takeoff, shared by both arcs
    let bounce = 0;
    if (down < 1) {
      if (step < down) {
        const u = step / down;
        bounce = -0.5 * lift * down * stepTime * u * (1 - u);
      } else {
        const u = (step - down) / (1 - down);
        bounce = 0.5 * lift * air * u * (1 - u);
      }
    }
    const cycle = act * mix(vault, bounce, s.run);
    const crouch = act * s.run * 0.045 * L;
    const limp = p.lost[0] !== p.lost[1];
    const badStance = limp ? 0.5 + 0.5 * Math.cos(TAU * (mid + (p.lost[1] ? 0.5 : 0))) : 0;
    const kneel = p.lost[0] && p.lost[1] ? 0.4 * L : limp ? (0.02 + 0.06 * act * badStance) * L : 0;

    // Weight shifts over the planted foot (left is −x), less at a run.
    const overLeft = Math.cos(TAU * mid);
    const sway = act * mix(0.045, 0.015, s.run) * L * mix(0.5, 1, s.moving);
    this.hips.x = -overLeft * sway;
    this.hips.roll = act * overLeft * -mix(0.03, 0.02, s.run);
    // Hips swing forward with the swinging leg.
    this.hips.yaw =
      act * s.moving * Math.sin(TAU * mid) * mix(0.06, 0.1, s.run) * Math.sign(s.forward);
    this.hips.y = this.restDrop + this.spring.y + cycle - crouch - kneel + (this.rootY - p.pos.y);

    // Don't let the hips rise past what a planted leg can reach.
    if (!this.airborne) {
      let limit = Infinity;
      this.feet!.forEach((f, i) => {
        if (!f.planted) return;
        const g = this.geo[i]!;
        const a = this.ankleOf(f, g);
        const hx = p.pos.x + (g.hip.x + this.hips.x) * Math.cos(p.yaw) + g.hip.z * Math.sin(p.yaw);
        const hz = p.pos.z - (g.hip.x + this.hips.x) * Math.sin(p.yaw) + g.hip.z * Math.cos(p.yaw);
        const side = g.knee.x + g.ankle.x;
        const flat = (a.x - hx) ** 2 + (a.z - hz) ** 2 - side * side;
        const up = Math.sqrt(Math.max(0, this.reach[i]! ** 2 - flat));
        limit = Math.min(limit, a.y + up - p.pos.y - g.hip.y);
      });
      this.hips.y = Math.max(Math.min(this.hips.y, limit), this.hips.y - 0.12 * L);
    }

    // Lean into speed and acceleration, back when braking, and into turns.
    const topple = clamp(this.accel * -0.016, -0.12, 0.1);
    const brisk = clamp(s.forward * -0.0035, -0.09, 0.03);
    const landing = clamp(this.spring.y * 0.12, -0.16, 0.02);
    const jet = this.airborne ? (p.jetting ? -0.05 : 0.02) : 0;
    const e = follow(dt, 0.12);
    this.lean.pitch += (topple + brisk + landing + jet - this.lean.pitch) * e;
    const bank = clamp((this.yawRate * s.forward) / G, -1.5, 1.5) * 0.06;
    const list = limp ? (p.lost[0] ? 0.08 : -0.08) * (0.6 + 0.4 * badStance) : 0;
    this.lean.roll += (bank + list + overLeft * act * 0.018 - this.lean.roll) * e;
    this.hips.pitch = this.lean.pitch * 0.35;
    this.bob = act * cycle + this.spring.y;
  }

  /** The ankle for a sole contact and pitch: the foot tips over its ball or its heel. */
  private ankleOf(f: Foot, g: LegGeometry): Vec {
    // In the foot's own frame: r is the ankle relative to the pivot on the ground.
    const pivot = f.pitch < 0 ? -g.toe : g.heel;
    const rz = -pivot;
    const c = Math.cos(f.pitch);
    const s = Math.sin(f.pitch);
    const y = g.ankleHeight * c - rz * s;
    const z = pivot + g.ankleHeight * s + rz * c;
    return { x: f.x + z * Math.sin(f.yaw), y: f.y + y, z: f.z + z * Math.cos(f.yaw) };
  }

  private solve(p: GaitInput): void {
    this.feet!.forEach((f, i) => {
      const g = this.geo[i]!;
      const out = this.legs[i]!;
      const a = this.ankleOf(f, g);
      // World → mech → hips (the hips turn about their own center).
      const dx = a.x - p.pos.x;
      const dz = a.z - p.pos.z;
      const mx = dx * Math.cos(p.yaw) - dz * Math.sin(p.yaw) - this.hips.x;
      const mz = dx * Math.sin(p.yaw) + dz * Math.cos(p.yaw) - this.hipZ;
      const my = a.y - p.pos.y - this.hips.y - this.hipHeight;
      const t = unrotate({ x: mx, y: my, z: mz }, this.hips);
      const s = solveLeg(g, {
        x: t.x - g.hip.x,
        y: t.y + this.hipHeight - g.hip.y,
        z: t.z + this.hipZ - g.hip.z,
      });
      out.hipX = s.hipX;
      out.hipZ = s.hipZ;
      out.kneeX = s.kneeX;
      out.footYaw = f.yaw;
      out.footPitch = f.pitch;
    });
  }

  /** The point the hips turn about, in the mech's frame. */
  get hipCenter(): { y: number; z: number } {
    return { y: this.hipHeight, z: this.hipZ };
  }
}

/** Undo the hips' yaw, then pitch, then roll (three.js Euler order "YXZ"). */
function unrotate(v: Vec, r: { pitch: number; yaw: number; roll: number }): Vec {
  let c = Math.cos(r.yaw);
  let s = Math.sin(r.yaw);
  const a = { x: v.x * c - v.z * s, y: v.y, z: v.x * s + v.z * c };
  c = Math.cos(r.pitch);
  s = Math.sin(r.pitch);
  const b = { x: a.x, y: a.y * c + a.z * s, z: -a.y * s + a.z * c };
  c = Math.cos(r.roll);
  s = Math.sin(r.roll);
  return { x: b.x * c + b.y * s, y: -b.x * s + b.y * c, z: b.z };
}
