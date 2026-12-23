// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** All speeds, sizes, timings and points (docs/game-plan.md; first-pass values to tune). */

/** Fixed simulation rate: every run steps exactly the same way on any device and on the server. */
export const TICK_HZ = 60;
export const DT = 1 / TICK_HZ;

// --- Lanes -----------------------------------------------------------------------------------
export const LANES = 3;
/** Distance between lane centres, m. */
export const LANE_WIDTH = 2.4;
/** Time to move one lane over, s. */
export const LANE_CHANGE_S = 0.15;

// --- Speed (game-plan: 10 m/s rising smoothly to 20 m/s over the first 3 minutes) ------------
export const SPEED_START = 10;
export const SPEED_MAX = 20;
export const SPEED_RAMP_S = 180;

// --- The runner ----------------------------------------------------------------------------
export const RUNNER_HEIGHT = 1.8;
/** Height while sliding. */
export const SLIDE_HEIGHT = 0.8;
export const RUNNER_HALF_WIDTH = 0.4;
export const RUNNER_HALF_DEPTH = 0.35;
export const GRAVITY = 32;
/** Jump apex, m (clears crates and fences, not parked cars). */
export const JUMP_HEIGHT = 1.45;
/** Swipe down in the air: drop at this speed, then slide on landing. */
export const FAST_FALL_SPEED = 16;
export const SLIDE_S = 0.6;
/** A jump pressed this long before landing still happens on landing. */
export const JUMP_BUFFER_S = 0.12;

// --- Hearts and hits -----------------------------------------------------------------------
export const HEARTS = 3;
/** After a hit: a short stumble at reduced speed, then a moment of safety. */
export const STUMBLE_S = 0.5;
export const STUMBLE_SPEED = 0.55;
export const INVULNERABLE_S = 1.5;

// --- Track ---------------------------------------------------------------------------------
/** Hand-designed sections are this long. */
export const SECTION_LENGTH = 30;
/** An empty run-up before the first section. */
export const RUN_UP = 30;
/** Sections are laid this far ahead of the runner (more than the camera can see). */
export const TRACK_AHEAD = 150;
/** Obstacles this far behind the runner are dropped. */
export const TRACK_BEHIND = 15;
/** Obstacles are this wide (a lane is LANE_WIDTH). */
export const OBSTACLE_HALF_WIDTH = 1.0;

// --- Combat (game-plan: Enemies and combat; first-pass values to tune) ------------------------
/** A strike reaches this far ahead in the runner's lane, m. */
export const STRIKE_REACH = 5;
/** A strike can be repeated this often, s. */
export const STRIKE_COOLDOWN_S = 0.15;
/** Strikes within this time of the last continue the punch, kick, spinning-kick chain. */
export const STRIKE_CHAIN_S = 0.5;
/** Every strike but the last knocks a thug or mugger back this far, m. */
export const KNOCKBACK = 3;
/** An enemy closer than this (front to front) has reached the runner, m. */
export const CONTACT_RANGE = 0.7;
/** Enemies defeated in a row (no hit taken) per multiplier step; the multiplier tops out at MAX. */
export const MULTIPLIER_EVERY = 2;
export const MULTIPLIER_MAX = 5;
/** A mugger who reaches you takes this share of the caps collected this run. */
export const MUGGER_TAKES = 0.2;

export type EnemyKind = "rat" | "thug" | "mugger";
export const ENEMIES: Record<
  EnemyKind,
  {
    /** Strikes to defeat. */
    strikes: number;
    /** First appears after this distance, m. */
    from: number;
    points: number;
    /** Speed toward the runner, m/s. */
    speed: number;
    /** Height, m (the runner can jump over anything lower than the jump). */
    height: number;
  }
> = {
  rat: { strikes: 1, from: 0, points: 10, speed: 3, height: 0.45 },
  thug: { strikes: 2, from: 300, points: 30, speed: 1.5, height: 1.85 },
  mugger: { strikes: 3, from: 800, points: 60, speed: 0, height: 1.8 },
};
/** A rat scurrying across switches lanes over this time, s. */
export const RAT_CROSS_S = 0.5;
/** A mugger steps into the runner's lane when the runner is this close, m. */
export const MUGGER_STEP_RANGE = 12;
export const MUGGER_STEP_S = 0.25;
/** Enemies per section: up to this many (rolled from the seed). */
export const ENEMIES_PER_SECTION = 2;

// --- Elevation (game-plan: Elevation and ramps) ------------------------------------------------
/** Dumpster and trash-can tops, m. */
export const LOW_TOP = 1.5;
/** Construction scaffolding, m. */
export const HIGH_TOP = 4;
/** Scaffolding decks are this thick (the street runs underneath). */
export const DECK_THICKNESS = 0.3;
/** A plank (ramp) is this long, m. */
export const PLANK_LENGTH = 4;
/** The runner steps onto anything this much higher than their feet (ramps, ledges at a jump's top). */
export const STEP_UP = 0.36;
/** And follows a surface down this much per tick before it counts as a drop. */
export const STEP_DOWN = 0.4;

// --- Rewards (game-plan: Rewards and power-ups) -----------------------------------------------
export type PickupKind = "cap" | "gold" | "spring" | "skate" | "magnet" | "whistle" | "heart";
export const POWER_UPS = ["spring", "skate", "magnet", "whistle", "heart"] as const;
export type PowerUp = (typeof POWER_UPS)[number];
/** Caps a pickup is worth. */
export const CAP_VALUE = { cap: 1, gold: 10 } as const;
/** Power-up durations, s, before upgrades. */
export const POWER_UP_S = { spring: 10, skate: 30, magnet: 10, whistle: 8 } as const;
/** Each upgrade level adds this share to a power-up's duration (levels 0–3). */
export const UPGRADE_STEP = 0.25;
export const UPGRADE_MAX = 3;
/** Spring sneakers: jumps this high (reaches the next level without a plank). */
export const SPRING_JUMP_HEIGHT = 3.0;
/** The cap magnet pulls caps from every lane within this far ahead (and this far up or down). */
export const MAGNET_REACH = 4;
export const MAGNET_HEIGHT = 4.5;
/** The whistle scatters rats within this far ahead. */
export const WHISTLE_REACH = 70;
/** Caps float this high above the surface they're over. */
export const PICKUP_HOVER = 0.8;
/** Spacing of caps in a line, m. */
export const CAP_SPACING = 2;
/** Chance per section of a power-up on the street, and on a scaffold (the high tops reward most). */
export const POWER_UP_CHANCE = { street: 0.1, high: 0.5 } as const;

// --- The shop: caps buy outfits, strike styles and longer power-ups (game-plan: Rewards) -------
/** Outfits (cosmetic, any runner). Prices in caps; the first is free. */
export const OUTFITS = [
  { id: "standard", name: "Standard", price: 0 },
  { id: "harbor-blues", name: "Harbor blues", price: 150 },
  { id: "dockworker", name: "Dockworker", price: 200 },
  { id: "neon-night", name: "Neon night", price: 300 },
  { id: "gold-rush", name: "Gold rush", price: 400 },
] as const;
/** Strike styles: comic props that change only the look and sound, never the strikes needed. */
export const STRIKE_STYLES = [
  { id: "fists", name: "Fists", price: 0 },
  { id: "newspaper", name: "Rolled-up newspaper", price: 250 },
  { id: "foam-bat", name: "Foam bat", price: 300 },
  { id: "rubber-chicken", name: "Rubber chicken", price: 400 },
] as const;
/** Each power-up's duration upgrade costs this much per level (levels 1–3). */
export const UPGRADE_PRICES = [200, 400, 800] as const;

// --- Checking runs on the server (game-plan: Scoring and leaderboards; steps 6–7) -------------
/** An input may arrive this early relative to the server's clock (it can't come from the future). */
export const CLOCK_AHEAD_S = 0.25;
/** A run's clock may lag the server's by this much plus a share of the elapsed time (network jitter). */
export const CLOCK_BEHIND_S = 2;
export const CLOCK_BEHIND_SHARE = 0.05;
/** Inputs (other than strike taps) closer together than this are faster than a human can swipe. */
export const HUMAN_MIN_GAP_TICKS = 3;
/** More than this many too-fast inputs and the run isn't ranked. */
export const MAX_FAST_INPUTS = 8;
/** Most inputs and ticks the server accepts in one run (about an hour at 60 ticks a second). */
export const MAX_RUN_TICKS = 60 * 60 * 60;
export const MAX_RUN_INPUTS = 20000;
