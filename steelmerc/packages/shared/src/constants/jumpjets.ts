// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** game-design.md › Movement › Jump jets */
export const JUMP_FUEL_SECONDS = 3;
export const JUMP_RECHARGE_SECONDS = 6; // empty to full, on the ground
/**
 * Upward thrust acceleration, m/s². Chosen so a full burn from a standstill peaks near 18 m,
 * clearing a 15 m ledge with margin (checked by a unit test).
 */
export const JUMP_THRUST = 12.9;
/** Ground counts as "under" the mech within this height, m. */
export const GROUND_EPSILON = 0.05;
/** A mech can land on a rock whose top is within this distance below its feet. */
export const STEP_UP_TOLERANCE = 0.5;
/** Ramps: a mech walks up a slope whose surface rises at most this much in one tick, m. */
export const RAMP_STEP_TOLERANCE = 2.5;
