// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  AIM_SWAY_MAX,
  AIM_SWAY_FREQ_YAW,
  AIM_SWAY_FREQ_PITCH,
  AIM_SWAY_PITCH_SCALE,
  HEAT_WARNING_FRACTION,
  heatCapacity,
} from "../constants/heat";
import type { MechDef } from "../constants/mechs";
import type { MechState, Vec3 } from "../types";
import { dirFromYawPitch, localToWorld } from "./math";
import { torsoYaw } from "./mech";

/** Aim sway amplitude, rad: 0 at or below 70% heat, AIM_SWAY_MAX at 100%, growing further to 130%. */
export function swayAmplitude(mech: MechState, def: MechDef): number {
  const frac = mech.heat / heatCapacity(def.heatSinks);
  const over = (frac - HEAT_WARNING_FRACTION) / (1 - HEAT_WARNING_FRACTION);
  return over > 0 ? over * AIM_SWAY_MAX : 0;
}

function phaseOf(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000;
  return (h / 1000) * Math.PI * 2;
}

/** Torso aim plus heat sway. Deterministic from state and time. */
export function aimAngles(
  mech: MechState,
  def: MechDef,
  time: number,
): { yaw: number; pitch: number } {
  const amp = swayAmplitude(mech, def);
  const ph = phaseOf(mech.id);
  const yawOff = amp * Math.sin(2 * Math.PI * AIM_SWAY_FREQ_YAW * time + ph);
  const pitchOff =
    amp * AIM_SWAY_PITCH_SCALE * Math.sin(2 * Math.PI * AIM_SWAY_FREQ_PITCH * time + ph * 1.7);
  return { yaw: torsoYaw(mech) + yawOff, pitch: mech.torsoPitch + pitchOff };
}

export function aimDirection(mech: MechState, def: MechDef, time: number): Vec3 {
  const a = aimAngles(mech, def, time);
  return dirFromYawPitch(a.yaw, a.pitch);
}

export function eyePosition(mech: MechState, def: MechDef): Vec3 {
  return localToWorld(def.eye, torsoYaw(mech), mech.pos);
}

export function muzzlePosition(mech: MechState, def: MechDef, mount: number): Vec3 {
  const m = def.mounts[mount];
  if (!m) throw new Error(`No mount ${mount} on ${def.id}`);
  return localToWorld(m.muzzle, torsoYaw(mech), mech.pos);
}
