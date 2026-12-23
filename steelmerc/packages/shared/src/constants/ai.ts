// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

const DEG = Math.PI / 180;

export type CpuDifficulty = "recruit" | "veteran" | "ace";
export const CPU_DIFFICULTIES: readonly CpuDifficulty[] = ["recruit", "veteran", "ace"];

/**
 * CPU tuning (game-design.md › CPU opponents). CPUs drive the same InputFrame a player does;
 * they are weaker through decisions, never through cheating.
 */
export interface CpuTuning {
  /** Seconds between decisions; what the CPU "sees" is this stale. */
  reactionTime: number;
  /** Max random aim error per decision, rad. */
  aimError: number;
  /** How far a CPU can spot an enemy with line of sight, m. */
  detectRange: number;
  /** Stop closing in at this distance, m. */
  holdDistance: number;
  /** Chance per decision, while engaged, to start a flank. */
  flankChance: number;
  flankTime: number; // s
  /** Lateral offset of a flank goal, m. */
  flankOffset: number;
  /** Retreat when total armor + structure falls below this fraction. */
  retreatHealth: number;
  retreatTime: number; // s
  regroupTime: number; // s
  /** Forget a target not seen for this long, s. */
  forgetTime: number;
  /** Respect heat: hold fire above this fraction of capacity (≥1 means never hold). */
  holdFireHeat: number;
  /** Fire only when the torso points within this angle of the aim, rad. */
  fireCone: number;
  /** Chain-fire multi-weapon groups to spread heat out. */
  chainFire: boolean;
  /** Go behind cover (a rock or block between it and its target) to cool off or when hurt. */
  useCover: boolean;
  /** Back off to cool when heat passes this fraction (≥1: never), until it falls below coolUntil. */
  coolAt: number;
  coolUntil: number;
  /** Target choice: weight for finishing damaged enemies (0 = nearest only). */
  focusDamaged: number;
  /** Target choice: weight for enemies aiming at me. */
  threatWeight: number;
  /** Prefer targets a teammate CPU is already fighting. */
  coordinate: boolean;
  /** While weapons cool, twist the torso to take hits on the better-armored side. */
  twistToSpread: boolean;
  /** Use jump jets to get past obstacles. */
  useJets: boolean;
}

export const CPU_TUNING: Record<CpuDifficulty, CpuTuning> = {
  recruit: {
    reactionTime: 1.0,
    aimError: 1.5 * DEG,
    detectRange: 650,
    holdDistance: 110,
    flankChance: 0.06,
    flankTime: 6,
    flankOffset: 140,
    retreatHealth: 0.3,
    retreatTime: 8,
    regroupTime: 8,
    forgetTime: 4,
    holdFireHeat: 1.5, // Recruits ignore heat and often overheat
    fireCone: 4 * DEG,
    chainFire: false,
    useCover: false,
    coolAt: 2,
    coolUntil: 0,
    focusDamaged: 0,
    threatWeight: 0,
    coordinate: false,
    twistToSpread: false,
    useJets: false,
  },
  // Uses cover, chain-fires to manage heat, focuses damaged targets, reacts in 0.5 s.
  veteran: {
    reactionTime: 0.5,
    aimError: 0.9 * DEG,
    detectRange: 700,
    holdDistance: 160,
    flankChance: 0.08,
    flankTime: 6,
    flankOffset: 150,
    retreatHealth: 0.3,
    retreatTime: 7,
    regroupTime: 6,
    forgetTime: 5,
    holdFireHeat: 0.88,
    fireCone: 3 * DEG,
    chainFire: true,
    useCover: true,
    coolAt: 0.8,
    coolUntil: 0.45,
    focusDamaged: 2.5,
    threatWeight: 0.5,
    coordinate: false,
    twistToSpread: false,
    useJets: false,
  },
  // Flanks, twists to spread damage, retreats to cool, coordinates with CPU teammates, reacts in 0.25 s.
  ace: {
    reactionTime: 0.25,
    aimError: 0.5 * DEG,
    detectRange: 750,
    holdDistance: 190,
    flankChance: 0.06, // per decision; decisions come 4× as often as a Recruit's
    flankTime: 7,
    flankOffset: 170,
    retreatHealth: 0.35,
    retreatTime: 6,
    regroupTime: 5,
    forgetTime: 6,
    holdFireHeat: 0.82,
    fireCone: 2.5 * DEG,
    chainFire: true,
    useCover: true,
    coolAt: 0.72,
    coolUntil: 0.35,
    focusDamaged: 3,
    threatWeight: 1,
    coordinate: true,
    twistToSpread: true,
    useJets: true,
  },
};

/** Cover is searched within this distance, m. */
export const CPU_COVER_SEARCH = 220;

/** Steering: goals count as reached within this distance, m. */
export const CPU_GOAL_RADIUS = 25;
/** Look this far ahead for rocks to steer around, m. */
export const CPU_AVOID_LOOKAHEAD = 45;
/** Moved less than this between two decisions at speed → treat as stuck, m. */
export const CPU_STUCK_DISTANCE = 2;
export const CPU_UNSTICK_TIME = 1.5; // s
/** Patrol waypoints stay this far inside the map edge, m. */
export const CPU_MAP_MARGIN = 60;
