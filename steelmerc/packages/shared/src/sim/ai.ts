// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  CPU_COVER_SEARCH,
  type CpuDifficulty,
  CPU_AVOID_LOOKAHEAD,
  CPU_GOAL_RADIUS,
  CPU_MAP_MARGIN,
  CPU_STUCK_DISTANCE,
  CPU_TUNING,
  CPU_UNSTICK_TIME,
} from "../constants/ai";
import { heatCapacity } from "../constants/heat";
import type { MapDef } from "../constants/maps";
import { WEAPONS } from "../constants/weapons";
import { ZONE_IDS } from "../constants/zones";
import type { CpuBrain, InputFrame, MatchState, MechState, Vec3 } from "../types";
import { eyePosition } from "./aim";
import { castRay, rayCylinder } from "./collision";
import { isWalkable, rayBlock } from "./blocks";
import { lockPoint } from "./lock";
import { clamp, wrapAngle } from "./math";
import { defOf, idleInput, isEnemy, isZoneDestroyed, torsoYaw } from "./mech";

/**
 * CPU pilots (game-design.md › CPU opponents): patrol → engage → flank → retreat → regroup.
 * Decisions happen every `reactionTime` seconds on a stale snapshot; every tick the CPU steers
 * toward its goal and aims at where it last saw its target, through the same InputFrame a player
 * sends. It never reads hidden state: it only "knows" mechs it has line of sight to.
 */
export function createBrain(
  mech: MechState,
  rand: () => number,
  difficulty: CpuDifficulty = "recruit",
): CpuBrain {
  return {
    difficulty,
    cooling: false,
    cover: null,
    mode: "patrol",
    modeTime: 0,
    thinkIn: rand() * CPU_TUNING[difficulty].reactionTime, // stagger decisions
    targetId: null,
    seenAt: null,
    unseenFor: 0,
    goal: { x: mech.pos.x, z: mech.pos.z },
    aimErr: { yaw: 0, pitch: 0 },
    flankSide: rand() < 0.5 ? -1 : 1,
    lastPos: { x: mech.pos.x, z: mech.pos.z },
    unstick: 0,
  };
}

export function healthFraction(m: MechState): number {
  let now = 0;
  let max = 0;
  for (const z of ZONE_IDS) {
    now += m.zones[z].armor + m.zones[z].structure;
    max += m.zones[z].maxArmor + m.zones[z].maxStructure;
  }
  return max > 0 ? now / max : 0;
}

function visible(
  me: MechState,
  other: MechState,
  mechs: readonly MechState[],
  map: MapDef,
  range: number,
): boolean {
  const eye = eyePosition(me, defOf(me));
  const p = lockPoint(other);
  const d = { x: p.x - eye.x, y: p.y - eye.y, z: p.z - eye.z };
  const len = Math.hypot(d.x, d.y, d.z);
  if (len > range || len < 1e-6) return len <= range;
  const dir = { x: d.x / len, y: d.y / len, z: d.z / len };
  const hit = castRay(mechs, map, eye, dir, len + 5, me.id);
  return hit?.kind === "mech" && hit.mechId === other.id;
}

function randomGoal(map: MapDef, rand: () => number): { x: number; z: number } {
  const lim = map.size / 2 - CPU_MAP_MARGIN;
  return { x: (rand() * 2 - 1) * lim, z: (rand() * 2 - 1) * lim };
}

function setMode(b: CpuBrain, mode: CpuBrain["mode"]): void {
  if (b.mode !== mode) {
    b.mode = mode;
    b.modeTime = 0;
  }
}

/** One decision: pick a target, change mode, re-roll aim error, check for being stuck. */
export function think(
  b: CpuBrain,
  me: MechState,
  mechs: readonly MechState[],
  map: MapDef,
  rand: () => number,
  match: MatchState | null = null,
  brains: Record<string, CpuBrain> | null = null,
): void {
  const t = CPU_TUNING[b.difficulty];
  const dist = (o: MechState) => Math.hypot(o.pos.x - me.pos.x, o.pos.z - me.pos.z);

  // Targets: enemies in line of sight. Recruits pick the nearest, sticking with the current one
  // unless another is much closer. (Free-for-all: everyone else is an enemy.)
  const seen = mechs.filter(
    (o) => isEnemy(me, o) && !o.destroyed && visible(me, o, mechs, map, t.detectRange),
  );
  // Veterans finish damaged enemies; Aces also weigh threats and focus their team's target.
  const mateTargets = new Set<string>();
  if (t.coordinate && brains) {
    for (const m of mechs) {
      if (m.id === me.id || m.destroyed || m.team === null || m.team !== me.team) continue;
      const tb = brains[m.id];
      if (tb?.targetId) mateTargets.add(tb.targetId);
    }
  }
  const facingMe = (o: MechState) => {
    const yaw = Math.atan2(-(me.pos.x - o.pos.x), -(me.pos.z - o.pos.z));
    return Math.abs(wrapAngle(torsoYaw(o) - yaw)) < 0.35;
  };
  const score = (o: MechState) =>
    dist(o) / 100 -
    t.focusDamaged * (1 - healthFraction(o)) -
    (facingMe(o) ? t.threatWeight : 0) -
    (mateTargets.has(o.id) ? 1.5 : 0);
  const current = seen.find((o) => o.id === b.targetId);
  const best = seen.reduce<MechState | null>((a, o) => (!a || score(o) < score(a) ? o : a), null);
  // Stick with the current target unless another is clearly better (Recruit: much nearer).
  const pick =
    current &&
    best &&
    (t.focusDamaged === 0 ? dist(best) > 0.6 * dist(current) : score(best) > score(current) - 1)
      ? current
      : best;
  if (pick) {
    b.targetId = pick.id;
    b.seenAt = lockPoint(pick);
    b.unseenFor = 0;
  } else {
    b.unseenFor += t.reactionTime;
    const gone = !mechs.some((o) => o.id === b.targetId && !o.destroyed);
    if (gone || b.unseenFor >= t.forgetTime) {
      b.targetId = null;
      b.seenAt = null;
    }
  }

  b.aimErr = { yaw: (rand() * 2 - 1) * t.aimError, pitch: (rand() * 2 - 1) * t.aimError * 0.5 };

  // Stuck: throttle up but barely moved since the last decision.
  const moved = Math.hypot(me.pos.x - b.lastPos.x, me.pos.z - b.lastPos.z);
  if (me.throttle > 0.4 && me.shutdown <= 0 && moved < CPU_STUCK_DISTANCE && b.unstick <= 0)
    b.unstick = CPU_UNSTICK_TIME;
  b.lastPos = { x: me.pos.x, z: me.pos.z };

  const hp = healthFraction(me);
  const heat = me.heat / heatCapacity(defOf(me).heatSinks);
  if (heat > t.coolAt) b.cooling = true;
  else if (heat < t.coolUntil) b.cooling = false;
  const toCover = () => {
    b.cover = t.useCover && b.seenAt ? coverSpot(me, b.seenAt, map) : null;
    setMode(b, "retreat");
  };
  switch (b.mode) {
    case "patrol":
      if (b.targetId) setMode(b, "engage");
      else if (
        Math.hypot(b.goal.x - me.pos.x, b.goal.z - me.pos.z) < CPU_GOAL_RADIUS ||
        b.modeTime > 40 ||
        b.modeTime === 0
      )
        b.goal = patrolGoal(me, map, rand, match);
      break;
    case "engage":
      if ((hp < t.retreatHealth || b.cooling) && b.seenAt) toCover();
      else if (!b.targetId) setMode(b, "patrol");
      else if (rand() < t.flankChance) {
        b.flankSide = rand() < 0.5 ? -1 : 1;
        setMode(b, "flank");
      }
      break;
    case "flank":
      if (!b.targetId) setMode(b, "patrol");
      else if (hp < t.retreatHealth || b.cooling) toCover();
      else if (b.modeTime >= t.flankTime) setMode(b, "engage");
      break;
    case "retreat":
      if ((b.modeTime >= t.retreatTime && !b.cooling) || !b.targetId) {
        b.cover = null;
        b.goal = regroupGoal(me, mechs, map, rand);
        setMode(b, "regroup");
      }
      break;
    case "regroup":
      if (b.modeTime >= t.regroupTime) setMode(b, b.targetId ? "engage" : "patrol");
      break;
  }
}

/**
 * A spot behind the nearest solid cover (a rock or block between me and the threat), or null.
 * Veterans and Aces use it to cool off or recover; Recruits never look for cover.
 */
export function coverSpot(
  me: MechState,
  threat: Vec3,
  map: MapDef,
): { x: number; z: number } | null {
  const r = defOf(me).radius;
  let best = null as { x: number; z: number; d: number } | null;
  const consider = (cx: number, cz: number, size: number) => {
    const d0 = Math.hypot(cx - me.pos.x, cz - me.pos.z);
    if (d0 > CPU_COVER_SEARCH) return;
    const ax = cx - threat.x;
    const az = cz - threat.z;
    const al = Math.hypot(ax, az) || 1;
    const x = cx + (ax / al) * (size + r + 5);
    const z = cz + (az / al) * (size + r + 5);
    const lim = map.size / 2 - CPU_MAP_MARGIN;
    if (Math.abs(x) > lim || Math.abs(z) > lim) return;
    const d = Math.hypot(x - me.pos.x, z - me.pos.z);
    if (!best || d < best.d) best = { x, z, d };
  };
  for (const rk of map.rocks) if (rk.height >= 8 && rk.radius >= 4) consider(rk.x, rk.z, rk.radius);
  for (const b of map.blocks)
    if (!isWalkable(b) && !b.y0 && b.h >= 8) consider(b.x, b.z, Math.min(b.w, b.d) / 2);
  return best ? { x: best.x, z: best.z } : null;
}

/** Team battle: head for the nearest point my team doesn't hold (else defend the nearest). */
function patrolGoal(
  me: MechState,
  map: MapDef,
  rand: () => number,
  match: MatchState | null,
): { x: number; z: number } {
  if (match?.mode !== "team" || me.team === null || map.objectives.length === 0)
    return randomGoal(map, rand);
  const d = (o: { x: number; z: number }) => Math.hypot(o.x - me.pos.x, o.z - me.pos.z);
  const open = map.objectives.filter((_, i) => match.objectives[i]?.owner !== me.team);
  const pool = open.length ? open : map.objectives;
  const pick = pool.reduce((a, o) => (d(o) < d(a) ? o : a));
  // Spread out a little inside the point.
  return { x: pick.x + (rand() * 2 - 1) * 20, z: pick.z + (rand() * 2 - 1) * 20 };
}

/** Regroup on the nearest living teammate (team battle), else a random spot. */
function regroupGoal(
  me: MechState,
  mechs: readonly MechState[],
  map: MapDef,
  rand: () => number,
): { x: number; z: number } {
  if (me.team === null) return randomGoal(map, rand);
  const mates = mechs.filter((m) => m.team === me.team && m.id !== me.id && !m.destroyed);
  if (!mates.length) return randomGoal(map, rand);
  const near = mates.reduce((a, m) =>
    Math.hypot(m.pos.x - me.pos.x, m.pos.z - me.pos.z) <
    Math.hypot(a.pos.x - me.pos.x, a.pos.z - me.pos.z)
      ? m
      : a,
  );
  return { x: near.pos.x, z: near.pos.z };
}

function headingTo(from: { x: number; z: number }, to: { x: number; z: number }): number {
  // yaw 0 looks down −z; positive yaw turns left (toward −x).
  return Math.atan2(-(to.x - from.x), -(to.z - from.z));
}

/**
 * Steer around obstacles: probe ahead at knee height for rocks and blocks (ramps are walkable),
 * and if the way is shut, try headings further and further to either side.
 */
function avoidObstacles(
  me: MechState,
  heading: number,
  map: MapDef,
  radius: number,
  preferSide: 1 | -1,
): number {
  const blocked = (h: number) => {
    const dir = { x: -Math.sin(h), y: 0, z: -Math.cos(h) };
    for (const side of [-radius, 0, radius]) {
      const o = { x: me.pos.x + dir.z * -side, y: me.pos.y + 2, z: me.pos.z + dir.x * side };
      for (const r of map.rocks)
        if (rayCylinder(o, dir, r.x, r.z, r.radius + 1, r.height, CPU_AVOID_LOOKAHEAD) !== null)
          return true;
      for (const b of map.blocks)
        if (!isWalkable(b) && rayBlock(b, o, dir, CPU_AVOID_LOOKAHEAD) !== null) return true;
    }
    return false;
  };
  if (!blocked(heading)) return heading;
  for (const step of [0.5, 0.9, 1.3, 1.8, 2.4]) {
    for (const s of [preferSide, -preferSide]) {
      if (!blocked(heading + s * step)) return heading + s * step;
    }
  }
  return heading + preferSide * 2.4;
}

/** Per-tick controls from the brain's current goal and memory. */
export function control(b: CpuBrain, me: MechState, map: MapDef, time: number): InputFrame {
  const t = CPU_TUNING[b.difficulty];
  const def = defOf(me);
  const input = idleInput(me);

  // Where to go.
  let goal = b.goal;
  const target = b.seenAt;
  if (target && (b.mode === "engage" || b.mode === "flank" || b.mode === "retreat")) {
    const dx = target.x - me.pos.x;
    const dz = target.z - me.pos.z;
    const d = Math.hypot(dx, dz) || 1;
    if (b.mode === "engage") goal = { x: target.x, z: target.z };
    else if (b.mode === "flank")
      goal = {
        x: target.x + (-dz / d) * t.flankOffset * b.flankSide,
        z: target.z + (dx / d) * t.flankOffset * b.flankSide,
      };
    else goal = b.cover ?? { x: me.pos.x - (dx / d) * 200, z: me.pos.z - (dz / d) * 200 };
  }
  const lim = map.size / 2 - CPU_MAP_MARGIN;
  goal = { x: clamp(goal.x, -lim, lim), z: clamp(goal.z, -lim, lim) };
  const goalDist = Math.hypot(goal.x - me.pos.x, goal.z - me.pos.z);

  const direct = headingTo(me.pos, goal);
  let heading = avoidObstacles(me, direct, map, def.radius, b.flankSide);
  const err = wrapAngle(heading - me.legYaw);
  input.legTurn = clamp(-err * 2, -1, 1); // positive legTurn turns right (−yaw)

  let wantThrottle: number;
  switch (b.mode) {
    case "engage":
      wantThrottle = target && goalDist > t.holdDistance ? 1 : 0.15;
      break;
    case "patrol":
      wantThrottle = 0.6;
      break;
    case "regroup":
      wantThrottle = goalDist > CPU_GOAL_RADIUS ? 0.8 : 0;
      break;
    default:
      wantThrottle = 1;
  }
  if (Math.abs(err) > 1.0) wantThrottle = Math.min(wantThrottle, 0.3); // turn before running
  if (b.unstick > 0) {
    wantThrottle = -0.3;
    input.legTurn = b.flankSide;
    heading = me.legYaw;
  }
  const dThr = wantThrottle - me.throttle;
  input.throttleAxis = Math.abs(dThr) > 0.04 ? Math.sign(dThr) : 0;

  // Aces with jets hop over what blocks them (when stuck, or when the way ahead is shut).
  if (
    t.useJets &&
    def.jumpJets &&
    me.jumpFuel > 1 &&
    (b.unstick > 0 || Math.abs(wrapAngle(heading - direct)) > 1.2)
  )
    input.jump = true;

  // Veterans and Aces chain-fire multi-weapon groups.
  if (t.chainFire) {
    me.groups.forEach((g, i) => {
      if (!g.chain && me.weapons.filter((w) => w.group === i).length > 1)
        input.toggleChain[i as 0 | 1 | 2] = true;
    });
  }

  // Aim and fire at where the target was last seen.
  if (target && b.targetId) {
    const eye = eyePosition(me, def);
    const dx = target.x - eye.x;
    const dy = target.y - eye.y;
    const dz = target.z - eye.z;
    const flat = Math.hypot(dx, dz);
    const yaw = Math.atan2(-dx, -dz);
    const pitch = Math.atan2(dy, flat);
    input.aimYaw = yaw + b.aimErr.yaw;
    input.aimPitch = pitch + b.aimErr.pitch;
    const coolEnough =
      me.heat < heatCapacity(def.heatSinks) * t.holdFireHeat &&
      !(b.cooling && b.mode === "retreat");
    // Aces turn the better-armored side toward the enemy while nothing is ready to fire.
    const anyReady = me.weapons.some(
      (w) => w.cooldown < 0.25 && w.charge === 0 && !isZoneDestroyed(me, w.zone),
    );
    if (t.twistToSpread && (!anyReady || !coolEnough)) {
      const side = (s: "left" | "right") =>
        me.zones[`${s}_torso`].armor + me.zones[`${s}_arm`].armor;
      input.aimYaw = yaw + (side("right") >= side("left") ? 1.1 : -1.1);
    }
    const onTarget =
      Math.abs(wrapAngle(torsoYaw(me) - input.aimYaw)) < t.fireCone &&
      b.unseenFor === 0 &&
      Math.abs(wrapAngle(input.aimYaw - yaw)) < 0.5;
    if (onTarget && coolEnough) {
      const range = Math.hypot(dx, dy, dz);
      for (const w of me.weapons) {
        if (isZoneDestroyed(me, w.zone)) continue;
        if (WEAPONS[w.weapon].range >= range) input.fire[w.group as 0 | 1 | 2] = true;
      }
    }
  } else {
    input.aimYaw = me.legYaw;
    input.aimPitch = 0;
  }
  void time;
  return input;
}

/** Advance a brain by dt: count down timers, decide when due, then produce this tick's input. */
export function cpuInput(
  b: CpuBrain,
  me: MechState,
  mechs: readonly MechState[],
  map: MapDef,
  dt: number,
  time: number,
  rand: () => number,
  match: MatchState | null = null,
  brains: Record<string, CpuBrain> | null = null,
): InputFrame {
  b.modeTime += dt;
  b.unstick = Math.max(0, b.unstick - dt);
  b.thinkIn -= dt;
  if (b.thinkIn <= 0) {
    b.thinkIn += CPU_TUNING[b.difficulty].reactionTime;
    think(b, me, mechs, map, rand, match, brains);
  }
  return control(b, me, map, time);
}

export type { Vec3 };
