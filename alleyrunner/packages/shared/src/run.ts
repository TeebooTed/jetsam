// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  DT,
  FAST_FALL_SPEED,
  GRAVITY,
  CAP_VALUE,
  CONTACT_RANGE,
  MAGNET_HEIGHT,
  MAGNET_REACH,
  POWER_UP_S,
  SPRING_JUMP_HEIGHT,
  UPGRADE_STEP,
  WHISTLE_REACH,
  ENEMIES,
  HEARTS,
  KNOCKBACK,
  MUGGER_TAKES,
  MULTIPLIER_EVERY,
  MULTIPLIER_MAX,
  STRIKE_CHAIN_S,
  STRIKE_COOLDOWN_S,
  STRIKE_REACH,
  INVULNERABLE_S,
  JUMP_BUFFER_S,
  JUMP_HEIGHT,
  LANES,
  LANE_CHANGE_S,
  LANE_WIDTH,
  OBSTACLE_HALF_WIDTH,
  RUNNER_HALF_DEPTH,
  RUNNER_HALF_WIDTH,
  RUNNER_HEIGHT,
  SLIDE_HEIGHT,
  SLIDE_S,
  SPEED_MAX,
  SPEED_RAMP_S,
  SPEED_START,
  STEP_DOWN,
  STUMBLE_S,
  STUMBLE_SPEED,
  TICK_HZ,
} from "./constants";
import { clamp, smoothstep } from "./fixedmath";
import { moveEnemies, type Enemy } from "./enemies";
import { AIR_STEP, blockedAt, ceilingAt, supportAt } from "./elevation";
import type { Pickup } from "./pickups";
import { OBSTACLES, extendTrack, newTrack, type Obstacle, type Track } from "./track";

/**
 * One run (docs/game-plan.md › Core run): the runner moves forward on their own; the player
 * changes lane, jumps, slides (and, from step 2, strikes). Steps at a fixed TICK_HZ from the
 * inputs pressed each tick, so the same seed and inputs always give the same run.
 */

/** Inputs pressed during one tick, as bit flags. */
export const INPUT = { LEFT: 1, RIGHT: 2, JUMP: 4, SLIDE: 8, STRIKE: 16 } as const;

export interface Runner {
  /** The lane the runner is in or moving to (0..LANES−1). */
  lane: number;
  /** Sideways position, m (lane centres at (lane − 1) × LANE_WIDTH). */
  x: number;
  /** Feet height above the ground, m. */
  y: number;
  vy: number;
  grounded: boolean;
  /** Time left sliding, s. */
  slideT: number;
  /** Slide as soon as the runner lands (swiped down in the air). */
  slideOnLand: boolean;
  /** Time left in which a jump pressed early still happens on landing. */
  jumpBufferT: number;
  stumbleT: number;
  invulnerableT: number;
  /** Time until the next strike is allowed, s. */
  strikeCooldownT: number;
  /** The strike chain: 0 punch, 1 kick, 2 spinning kick. */
  combo: number;
  /** When the last strike was thrown (tick), for the chain. */
  lastStrikeTick: number;
}

export interface Run {
  seed: number;
  tick: number;
  /** Distance run, m. */
  z: number;
  speed: number;
  hearts: number;
  over: boolean;
  runner: Runner;
  track: Track;
  /** Score so far (game-plan: meters + enemy points + caps, each times the multiplier). */
  score: number;
  /** The combat multiplier, ×1 to ×5. */
  multiplier: number;
  /** Enemies defeated since the last hit taken. */
  defeatStreak: number;
  /** Caps collected this run (from step 5). */
  caps: number;
  /** Enemies defeated this run, by kind. */
  defeated: { rat: number; thug: number; mugger: number };
  /** Power-ups running: time left, s. */
  power: { spring: number; skate: number; magnet: number; whistle: number };
  /** Duration upgrades bought with caps (levels 0–3), fixed for the run. */
  upgrades: Upgrades;
}

export interface Upgrades {
  spring: number;
  skate: number;
  magnet: number;
  whistle: number;
}
export const NO_UPGRADES: Upgrades = { spring: 0, skate: 0, magnet: 0, whistle: 0 };

export type RunEvent =
  | { type: "lane"; lane: number }
  | { type: "jump" }
  | { type: "land" }
  | { type: "slide" }
  | { type: "hit"; obstacle: Obstacle; hearts: number }
  | { type: "strike"; combo: number; target: Enemy | null }
  | { type: "struck"; enemy: Enemy; hpLeft: number }
  | { type: "defeat"; enemy: Enemy; points: number; multiplier: number }
  | { type: "reached"; enemy: Enemy; hearts: number; capsLost: number }
  | { type: "multiplier"; multiplier: number }
  | { type: "bump"; lane: number }
  | { type: "climb"; height: number }
  | { type: "drop" }
  | { type: "pickup"; pickup: Pickup; magnet: boolean }
  | { type: "absorbed" }
  | { type: "scatter"; enemy: Enemy }
  | { type: "over" };

export const laneX = (lane: number) => (lane - (LANES - 1) / 2) * LANE_WIDTH;
const JUMP_SPEED = Math.sqrt(2 * GRAVITY * JUMP_HEIGHT);
const SPRING_JUMP_SPEED = Math.sqrt(2 * GRAVITY * SPRING_JUMP_HEIGHT);
const LANE_SPEED = LANE_WIDTH / LANE_CHANGE_S;

export function newRun(seed: number, upgrades: Upgrades = NO_UPGRADES): Run {
  const track = newTrack(seed);
  extendTrack(track, 0);
  return {
    seed: seed >>> 0,
    tick: 0,
    z: 0,
    speed: SPEED_START,
    hearts: HEARTS,
    over: false,
    runner: {
      lane: 1,
      x: 0,
      y: 0,
      vy: 0,
      grounded: true,
      slideT: 0,
      slideOnLand: false,
      jumpBufferT: 0,
      stumbleT: 0,
      invulnerableT: 0,
      strikeCooldownT: 0,
      combo: 2,
      lastStrikeTick: -1e9,
    },
    track,
    score: 0,
    multiplier: 1,
    defeatStreak: 0,
    caps: 0,
    defeated: { rat: 0, thug: 0, mugger: 0 },
    power: { spring: 0, skate: 0, magnet: 0, whistle: 0 },
    upgrades: { ...upgrades },
  };
}

/** Speed from time run: SPEED_START rising smoothly to SPEED_MAX over SPEED_RAMP_S, then held. */
export function speedAt(seconds: number): number {
  return SPEED_START + (SPEED_MAX - SPEED_START) * smoothstep(seconds / SPEED_RAMP_S);
}

export const runnerHeight = (r: Runner) => (r.slideT > 0 ? SLIDE_HEIGHT : RUNNER_HEIGHT);

/** Advance the run by one tick with this tick's inputs. Mutates the run; returns what happened. */
export function step(run: Run, input: number): RunEvent[] {
  const ev: RunEvent[] = [];
  if (run.over) return ev;
  const r = run.runner;

  // Lanes: one press moves one lane; presses during a move retarget it. Moving into the side of a
  // dumpster or a scaffold deck is refused (a bump); moving off a raised path drops you.
  const plats = run.track.platforms;
  for (const [bit, d] of [
    [INPUT.LEFT, -1],
    [INPUT.RIGHT, 1],
  ] as const) {
    if (!(input & bit)) continue;
    const to = r.lane + d;
    if (to < 0 || to >= LANES) continue;
    if (blockedAt(plats, to, run.z, r.y, runnerHeight(r), r.grounded ? undefined : AIR_STEP)) {
      ev.push({ type: "bump", lane: to });
      continue;
    }
    r.lane = to;
    ev.push({ type: "lane", lane: r.lane });
  }
  const tx = laneX(r.lane);
  const dx = clamp(tx - r.x, -LANE_SPEED * DT, LANE_SPEED * DT);
  r.x = Math.abs(tx - r.x - dx) < 1e-9 ? tx : r.x + dx;

  // Jump (buffered a moment before landing); a jump ends a slide.
  if (input & INPUT.JUMP) r.jumpBufferT = JUMP_BUFFER_S;
  if (r.jumpBufferT > 0 && r.grounded) {
    // Spring sneakers: extra-high jumps that reach the next level without a plank.
    r.vy = run.power.spring > 0 ? SPRING_JUMP_SPEED : JUMP_SPEED;
    r.grounded = false;
    r.slideT = 0;
    r.slideOnLand = false;
    r.jumpBufferT = 0;
    ev.push({ type: "jump" });
  }
  r.jumpBufferT = Math.max(0, r.jumpBufferT - DT);

  // Slide: on the ground at once; in the air, drop fast and slide on landing.
  if (input & INPUT.SLIDE) {
    if (r.grounded) {
      r.slideT = SLIDE_S;
      ev.push({ type: "slide" });
    } else {
      r.vy = Math.min(r.vy, -FAST_FALL_SPEED);
      r.slideOnLand = true;
    }
  }

  // Heights: walk up and down planks, drop off edges, land on whatever is below.
  const lane = bodyLane(r.x);
  if (r.grounded) {
    const floor = supportAt(plats, lane, run.z, r.y);
    if (floor > r.y) {
      if (floor - r.y > 0.05) ev.push({ type: "climb", height: floor });
      r.y = floor;
    } else if (floor < r.y - 1e-9) {
      if (r.y - floor <= STEP_DOWN) r.y = floor;
      else {
        // Off the edge: a drop to the level below (no heart lost).
        r.grounded = false;
        r.vy = 0;
        r.slideT = 0;
        ev.push({ type: "drop" });
      }
    }
  }
  if (!r.grounded) {
    const before = r.y;
    // Exact for constant gravity (no height lost to the time step).
    r.y += r.vy * DT - 0.5 * GRAVITY * DT * DT;
    r.vy -= GRAVITY * DT;
    // A scaffold deck overhead stops a jump.
    const ceiling = ceilingAt(plats, lane, run.z, before);
    if (r.vy > 0 && r.y + runnerHeight(r) > ceiling) {
      r.y = ceiling - runnerHeight(r);
      r.vy = 0;
    }
    const floor = supportAt(plats, lane, run.z, Math.max(before, r.y), AIR_STEP);
    if (r.vy <= 0 && r.y <= floor) {
      r.y = floor;
      r.vy = 0;
      r.grounded = true;
      ev.push({ type: "land" });
      if (r.slideOnLand) {
        r.slideOnLand = false;
        r.slideT = SLIDE_S;
        ev.push({ type: "slide" });
      }
    }
  }
  r.slideT = Math.max(0, r.slideT - DT);

  // Forward.
  run.tick++;
  const base = speedAt(run.tick / TICK_HZ);
  run.speed = r.stumbleT > 0 ? base * STUMBLE_SPEED : base;
  run.z += run.speed * DT;
  run.score += run.speed * DT * run.multiplier;
  r.stumbleT = Math.max(0, r.stumbleT - DT);
  r.invulnerableT = Math.max(0, r.invulnerableT - DT);
  extendTrack(run.track, run.z);

  // Collisions: the runner's box against each obstacle near it.
  if (r.invulnerableT <= 0) {
    const h = runnerHeight(r);
    for (const o of run.track.obstacles) {
      if (o.hit) continue;
      const d = OBSTACLES[o.kind];
      if (o.z > run.z + RUNNER_HALF_DEPTH) break; // obstacles are in track order
      if (o.z + d.depth < run.z - RUNNER_HALF_DEPTH) continue;
      if (Math.abs(laneX(o.lane) - r.x) >= OBSTACLE_HALF_WIDTH + RUNNER_HALF_WIDTH) continue;
      if (r.y >= d.yMax || r.y + h <= d.yMin) continue;
      o.hit = true;
      if (takeHit(run)) ev.push({ type: "hit", obstacle: o, hearts: run.hearts });
      else ev.push({ type: "absorbed" });
      break;
    }
  }

  if (!run.over) combat(run, input, ev);
  if (!run.over) collect(run, ev);
  for (const k of ["spring", "skate", "magnet", "whistle"] as const)
    run.power[k] = Math.max(0, run.power[k] - DT);
  if (run.hearts <= 0 && !run.over) {
    run.over = true;
    ev.push({ type: "over" });
  }
  return ev;
}

/**
 * Any hit: a heart, a stumble, a moment of safety, and the multiplier resets. A skateboard absorbs
 * the hit instead (and breaks). Returns false when absorbed.
 */
function takeHit(run: Run): boolean {
  const r = run.runner;
  if (run.power.skate > 0) {
    run.power.skate = 0;
    r.invulnerableT = 1;
    return false;
  }
  run.hearts--;
  r.stumbleT = STUMBLE_S;
  r.invulnerableT = INVULNERABLE_S;
  run.defeatStreak = 0;
  run.multiplier = 1;
  return true;
}

/** Power-up durations with this run's upgrades. */
const duration = (run: Run, k: keyof Upgrades) =>
  POWER_UP_S[k] * (1 + UPGRADE_STEP * run.upgrades[k]);

/** Caps and power-ups the runner touches (or the magnet pulls in). */
function collect(run: Run, ev: RunEvent[]): void {
  const r = run.runner;
  const top = r.y + runnerHeight(r);
  for (const p of run.track.pickups) {
    if (p.taken) continue;
    const dz = p.z - run.z;
    if (dz < -0.8) continue;
    if (dz > MAGNET_REACH) continue;
    const touch =
      dz <= 0.7 && Math.abs(laneX(p.lane) - r.x) < 1.0 && p.y > r.y - 0.4 && p.y < top + 0.4;
    const pulled =
      !touch &&
      run.power.magnet > 0 &&
      (p.kind === "cap" || p.kind === "gold") &&
      Math.abs(p.y - (r.y + 0.9)) < MAGNET_HEIGHT;
    if (!touch && !pulled) continue;
    p.taken = true;
    ev.push({ type: "pickup", pickup: p, magnet: pulled });
    switch (p.kind) {
      case "cap":
      case "gold": {
        const v = CAP_VALUE[p.kind];
        run.caps += v;
        run.score += v * run.multiplier;
        break;
      }
      case "heart":
        run.hearts = Math.min(HEARTS, run.hearts + 1);
        break;
      default:
        run.power[p.kind] = duration(run, p.kind);
    }
  }
  // The whistle sends every rat within sight scattering.
  if (run.power.whistle > 0)
    for (const e of run.track.enemies)
      if (
        e.kind === "rat" &&
        e.state === "active" &&
        e.z - run.z < WHISTLE_REACH &&
        e.z - run.z > -1
      ) {
        e.state = "scattered";
        ev.push({ type: "scatter", enemy: e });
      }
}

/** The lane the runner's body is in right now (nearest lane centre). */
const bodyLane = (x: number) => clamp(Math.round(x / LANE_WIDTH + (LANES - 1) / 2), 0, LANES - 1);

/**
 * Combat (game-plan › Enemies and combat): strikes reach STRIKE_REACH ahead in the runner's lane,
 * every STRIKE_COOLDOWN_S, chaining punch → kick → spinning kick. Every strike but the last
 * knocks a thug or mugger back KNOCKBACK. Defeats build the multiplier; enemies that reach the
 * runner cost a heart (a mugger also takes MUGGER_TAKES of this run's caps).
 */
function combat(run: Run, input: number, ev: RunEvent[]): void {
  const r = run.runner;
  const lane = bodyLane(r.x);
  moveEnemies(run.track, run.z, r.lane);
  r.strikeCooldownT = Math.max(0, r.strikeCooldownT - DT);

  // (A tiny tolerance: 9 ticks of DT don't add up to exactly 0.15 in floating point.)
  if (input & INPUT.STRIKE && r.strikeCooldownT <= 1e-9) {
    r.strikeCooldownT = STRIKE_COOLDOWN_S;
    r.combo = run.tick - r.lastStrikeTick <= STRIKE_CHAIN_S * TICK_HZ ? (r.combo + 1) % 3 : 0;
    r.lastStrikeTick = run.tick;
    // The nearest active enemy ahead in this lane, within reach.
    let target: Enemy | null = null;
    for (const e of run.track.enemies) {
      if (e.state !== "active" || bodyLane(e.x) !== lane) continue;
      // Only on the runner's level (not a mugger on the scaffold above, or a rat below).
      if (Math.abs(e.base - r.y) > 1.2) continue;
      const dz = e.z - run.z;
      if (dz < -0.3 || dz > STRIKE_REACH) continue;
      if (!target || e.z < target.z) target = e;
    }
    ev.push({ type: "strike", combo: r.combo, target });
    if (target) {
      target.hp--;
      target.struckTick = run.tick;
      if (target.hp > 0) {
        if (target.kind !== "rat") target.z += KNOCKBACK;
        ev.push({ type: "struck", enemy: target, hpLeft: target.hp });
      } else {
        target.state = "defeated";
        const points = ENEMIES[target.kind].points;
        run.score += points * run.multiplier;
        ev.push({ type: "defeat", enemy: target, points, multiplier: run.multiplier });
        run.defeated[target.kind]++;
        run.defeatStreak++;
        const m = Math.min(MULTIPLIER_MAX, 1 + Math.floor(run.defeatStreak / MULTIPLIER_EVERY));
        if (m !== run.multiplier) {
          run.multiplier = m;
          ev.push({ type: "multiplier", multiplier: m });
        }
      }
    }
  }

  // Enemies reaching the runner.
  for (const e of run.track.enemies) {
    if (e.state !== "active") continue;
    const dz = e.z - run.z;
    if (dz < -1) {
      e.state = "passed";
      continue;
    }
    if (dz > CONTACT_RANGE || dz < -0.5) continue;
    if (Math.abs(e.x - r.x) >= 0.5 + RUNNER_HALF_WIDTH) continue;
    if (r.y >= e.base + ENEMIES[e.kind].height) continue; // above it (jumped a rat, or up on a top)
    if (r.y + runnerHeight(r) <= e.base) continue; // below it (under the scaffolding)
    if (r.invulnerableT > 0) continue;
    e.state = "passed";
    const capsLost = e.kind === "mugger" ? Math.floor(run.caps * MUGGER_TAKES) : 0;
    run.caps -= capsLost;
    if (takeHit(run)) ev.push({ type: "reached", enemy: e, hearts: run.hearts, capsLost });
    else {
      run.caps += capsLost; // the skateboard took the hit: nothing stolen either
      ev.push({ type: "absorbed" });
    }
  }
}

/** Inputs as recorded for a replay: only the ticks where something was pressed. */
export interface InputRecord {
  tick: number;
  input: number;
}

/** Replay a run from its seed and recorded inputs, up to a tick (or until it ends). */
export function replay(seed: number, inputs: readonly InputRecord[], untilTick: number): Run {
  const run = newRun(seed);
  let i = 0;
  while (!run.over && run.tick < untilTick) {
    let input = 0;
    while (i < inputs.length && inputs[i]!.tick === run.tick) input |= inputs[i++]!.input;
    step(run, input);
  }
  return run;
}
