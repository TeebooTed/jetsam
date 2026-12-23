// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** game-design.md › Modes. */
export const MAX_MECHS = 12;
export const FFA_DURATION = 10 * 60; // s
/** Short match: the quick offline free-for-all behind the Play button. */
export const SHORT_DURATION = 3 * 60; // s
export const SHORT_CPUS = 5;
/** Seconds between being destroyed and respawning in free-for-all. */
export const RESPAWN_DELAY = 5;
/** Respawns avoid points closer than this to a living mech when they can, m. */
export const SPAWN_CLEARANCE = 120;

/** Team battle (game-design.md › Modes). */
export const TEAM_DURATION = 12 * 60; // s
export const TEAM_SIZE = 6;
/** Seconds for one mech to take a neutral point; more mechs capture faster, up to 3×. */
export const CAPTURE_TIME = 12;
export const CAPTURE_MAX_MULTIPLIER = 3;
export const OBJECTIVE_RADIUS = 40; // m
/** Teammates can't damage each other (see open-questions.md). */
export const FRIENDLY_FIRE = false;

/** Survival (game-design.md › Modes): waves of CPU mechs, each larger and harder. */
export const SURVIVAL_FIRST_COUNTDOWN = 5; // s before wave 1
export const SURVIVAL_INTERMISSION = 10; // s between waves
/** Enemies in wave n: SURVIVAL_FIRST_WAVE + (n − 1), capped by the free seats. */
export const SURVIVAL_FIRST_WAVE = 2;
/** Enemy suits get heavier: target average weight for wave n, t. */
export function survivalWaveTons(wave: number): number {
  return Math.min(95, 25 + 10 * (wave - 1));
}
/** Enemy skill by wave. */
export function survivalWaveDifficulty(wave: number): "recruit" | "veteran" | "ace" {
  return wave <= 3 ? "recruit" : wave <= 6 ? "veteran" : "ace";
}
