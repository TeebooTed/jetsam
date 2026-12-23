// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { THROTTLE_CHANGE_RATE, THROTTLE_MAX, THROTTLE_MIN, type MechDef } from "../constants/mechs";
import { HEAT_WARNING_FRACTION, HEAT_WARNING_SPEED_FACTOR, heatCapacity } from "../constants/heat";
import { ONE_LEG_SPEED_FACTOR } from "../constants/zones";
import { RAMP_STEP_TOLERANCE, STEP_UP_TOLERANCE } from "../constants/jumpjets";
import { blockSupport, isWalkable, mechHeight, pushOutOfBlock } from "./blocks";
import type { MapDef } from "../constants/maps";
import type { InputFrame, MechState } from "../types";
import { approach, clamp, wrapAngle } from "./math";
import { legsLost } from "./mech";
import { weightSpeedFactor } from "./config";

/** Top speed after heat and leg damage, m/s. */
export function effectiveTopSpeed(mech: MechState, def: MechDef): number {
  const lost = legsLost(mech);
  if (lost >= 2) return 0;
  let top = def.topSpeed * weightSpeedFactor(def, mech.weight);
  if (lost === 1) top *= ONE_LEG_SPEED_FACTOR;
  if (mech.heat > heatCapacity(def.heatSinks) * HEAT_WARNING_FRACTION)
    top *= HEAT_WARNING_SPEED_FACTOR;
  return top;
}

export function canWalk(mech: MechState): boolean {
  return !mech.destroyed && mech.shutdown <= 0 && legsLost(mech) < 2;
}

/** Throttle lever, leg turning, torso twist and pitch, forward speed and horizontal position. */
export function updateMovement(
  mech: MechState,
  def: MechDef,
  input: InputFrame,
  dt: number,
  map: MapDef,
): void {
  if (mech.destroyed) return;

  mech.throttle = input.zeroThrottle
    ? 0
    : clamp(
        mech.throttle + clamp(input.throttleAxis, -1, 1) * THROTTLE_CHANGE_RATE * dt,
        THROTTLE_MIN,
        THROTTLE_MAX,
      );

  const walk = canWalk(mech);
  if (walk) {
    // Positive legTurn (D) turns right, which is negative yaw.
    mech.legYaw = wrapAngle(mech.legYaw - clamp(input.legTurn, -1, 1) * def.legTurnRate * dt);
  }

  if (mech.shutdown <= 0) {
    const wantTwist = clamp(
      wrapAngle(input.aimYaw - mech.legYaw),
      -def.torsoTwistLimit,
      def.torsoTwistLimit,
    );
    mech.torsoTwist = approach(mech.torsoTwist, wantTwist, def.torsoTwistRate * dt);
    const wantPitch = clamp(input.aimPitch, -def.torsoPitchLimit, def.torsoPitchLimit);
    mech.torsoPitch = approach(mech.torsoPitch, wantPitch, def.torsoTwistRate * dt);
  }

  const target = walk ? mech.throttle * effectiveTopSpeed(mech, def) : 0;
  const accel = (def.topSpeed * weightSpeedFactor(def, mech.weight)) / def.accelTime;
  mech.speed = approach(mech.speed, target, accel * dt);

  mech.pos.x += -Math.sin(mech.legYaw) * mech.speed * dt;
  mech.pos.z += -Math.cos(mech.legYaw) * mech.speed * dt;

  resolveStaticCollisions(mech, def, map);
}

/** Push the mech out of rocks and blocks it is walking into and keep it on the map. */
export function resolveStaticCollisions(mech: MechState, def: MechDef, map: MapDef): void {
  const height = mechHeight(def);
  for (const b of map.blocks) {
    const out = pushOutOfBlock(
      b,
      mech.pos,
      def.radius,
      height,
      isWalkable(b) ? RAMP_STEP_TOLERANCE : STEP_UP_TOLERANCE,
    );
    if (out) {
      mech.pos.x = out.x;
      mech.pos.z = out.z;
    }
  }
  for (const r of map.rocks) {
    if (mech.pos.y >= r.height - STEP_UP_TOLERANCE) continue; // above it: may stand on it
    const dx = mech.pos.x - r.x;
    const dz = mech.pos.z - r.z;
    const minD = r.radius + def.radius;
    const d2 = dx * dx + dz * dz;
    if (d2 < minD * minD) {
      const d = Math.sqrt(d2) || 1e-6;
      mech.pos.x = r.x + (dx / d) * minD;
      mech.pos.z = r.z + (dz / d) * minD;
    }
  }
  const lim = map.size / 2 - def.radius;
  mech.pos.x = clamp(mech.pos.x, -lim, lim);
  mech.pos.z = clamp(mech.pos.z, -lim, lim);
}

/** Height of whatever the mech would stand on at its position. */
export function supportHeight(mech: MechState, map: MapDef): number {
  let h = 0;
  for (const r of map.rocks) {
    const dx = mech.pos.x - r.x;
    const dz = mech.pos.z - r.z;
    if (dx * dx + dz * dz <= r.radius * r.radius && mech.pos.y >= r.height - STEP_UP_TOLERANCE) {
      h = Math.max(h, r.height);
    }
  }
  for (const b of map.blocks) {
    const top = blockSupport(b, mech.pos, isWalkable(b) ? RAMP_STEP_TOLERANCE : STEP_UP_TOLERANCE);
    if (top !== null) h = Math.max(h, top);
  }
  return h;
}

export function isInWater(mech: MechState, map: MapDef): boolean {
  if (!mech.grounded || mech.pos.y > 0.5) return false;
  return map.water.some((w) => {
    const dx = mech.pos.x - w.x;
    const dz = mech.pos.z - w.z;
    return dx * dx + dz * dz <= w.radius * w.radius;
  });
}

/** Keep mechs from walking through each other. */
export function separateMechs(mechs: MechState[], radiusOf: (m: MechState) => number): void {
  for (let i = 0; i < mechs.length; i++) {
    for (let j = i + 1; j < mechs.length; j++) {
      const a = mechs[i]!;
      const b = mechs[j]!;
      if (Math.abs(a.pos.y - b.pos.y) > 8) continue;
      const dx = b.pos.x - a.pos.x;
      const dz = b.pos.z - a.pos.z;
      const minD = radiusOf(a) + radiusOf(b);
      const d2 = dx * dx + dz * dz;
      if (d2 >= minD * minD) continue;
      const d = Math.sqrt(d2) || 1e-6;
      const push = (minD - d) / 2;
      const nx = d2 > 0 ? dx / d : 1;
      const nz = d2 > 0 ? dz / d : 0;
      a.pos.x -= nx * push;
      a.pos.z -= nz * push;
      b.pos.x += nx * push;
      b.pos.z += nz * push;
    }
  }
}
