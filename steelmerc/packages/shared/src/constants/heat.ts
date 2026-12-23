// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** game-design.md › Heat */
export const HEAT_BASE_CAPACITY = 50;
export const HEAT_CAPACITY_PER_SINK = 2;
export const HEAT_DISSIPATION_PER_SINK = 0.25; // per second
export const WATER_DISSIPATION_MULTIPLIER = 1.5;

/** Fraction of capacity above which the mech slows and aim sways. */
export const HEAT_WARNING_FRACTION = 0.7;
export const HEAT_WARNING_SPEED_FACTOR = 0.75; // top speed −25%

export const SHUTDOWN_DURATION = 5; // s
/** Heat is capped at this fraction of capacity. */
export const HEAT_MAX_FRACTION = 1.3;
/** Center-torso structure damage per second while overriding above 100%. */
export const OVERRIDE_CT_DAMAGE_PER_SECOND = 2;

/** Aim sway: amplitude grows linearly from 0 at 70% heat to this at 100% and keeps growing to 130%. */
export const AIM_SWAY_MAX = 1.5 * (Math.PI / 180); // rad at 100% heat
export const AIM_SWAY_FREQ_YAW = 0.55; // Hz
export const AIM_SWAY_FREQ_PITCH = 0.85; // Hz
export const AIM_SWAY_PITCH_SCALE = 0.6;

export function heatCapacity(heatSinks: number): number {
  return HEAT_BASE_CAPACITY + HEAT_CAPACITY_PER_SINK * heatSinks;
}

export function heatDissipation(heatSinks: number): number {
  return HEAT_DISSIPATION_PER_SINK * heatSinks;
}
