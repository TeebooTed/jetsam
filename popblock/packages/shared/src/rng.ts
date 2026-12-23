// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * Seeded random numbers (mulberry32). The generator's whole state is one 32-bit number kept in
 * the game, so a run can be replayed exactly from its seed and moves.
 */
export function nextRandom(state: number): [value: number, next: number] {
  const s = (state + 0x6d2b79f5) >>> 0;
  let t = s;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return [((t ^ (t >>> 14)) >>> 0) / 4294967296, s];
}

/** A seed from a string, e.g. a date for the shared daily seed. */
export function seedFrom(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h >>> 0;
}
