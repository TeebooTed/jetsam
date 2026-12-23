// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * Deterministic math for the simulation. Only + - * / and correctly rounded built-ins
 * (Math.sqrt, Math.floor, Math.round, Math.abs, Math.min, Math.max) are used, so every device
 * and the server get bit-identical results (docs/game-plan.md › Determinism).
 */

export const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);

/** 3u² − 2u³ for u in 0..1: a smooth start and finish. */
export function smoothstep(u: number): number {
  const t = clamp(u, 0, 1);
  return t * t * (3 - 2 * t);
}

const PI = 3.141592653589793;
const TWO_PI = 6.283185307179586;

/**
 * sin(x) from a fixed polynomial (max error about 1e-6): for things like a rat weaving between
 * lanes. Never Math.sin in the simulation.
 */
export function fsin(x: number): number {
  // Reduce to [-π, π].
  let r = x - TWO_PI * Math.floor((x + PI) / TWO_PI);
  // Fold to [-π/2, π/2].
  if (r > PI / 2) r = PI - r;
  else if (r < -PI / 2) r = -PI - r;
  const r2 = r * r;
  // Taylor series to x^11 (enough on [-π/2, π/2]).
  return (
    r *
    (1 +
      r2 * (-1 / 6 + r2 * (1 / 120 + r2 * (-1 / 5040 + r2 * (1 / 362880 + r2 * (-1 / 39916800))))))
  );
}

export const fcos = (x: number) => fsin(x + PI / 2);
