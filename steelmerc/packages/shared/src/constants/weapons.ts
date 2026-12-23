// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

export type WeaponId = "pulse_laser" | "beam_cannon" | "autocannon" | "missile_rack" | "scattergun";
export type WeaponType = "energy" | "ballistic" | "missile";
export type Delivery = "hitscan" | "charged_hitscan" | "projectile" | "homing" | "pellets";

export interface WeaponDef {
  id: WeaponId;
  name: string;
  type: WeaponType;
  delivery: Delivery;
  /** Damage per hit (per pellet / per missile). */
  damage: number;
  /** Hits per shot: missiles per salvo or pellets per blast. */
  count: number;
  heatPerShot: number;
  cooldown: number; // s
  chargeTime: number; // s, before the shot leaves
  range: number; // m
  /** Ammo per mount, counted in rounds (one missile = one round). null = no ammo. */
  ammo: number | null;
  /** Ammo consumed per shot. */
  ammoPerShot: number;
  projectileSpeed: number; // m/s, 0 for hitscan
  /** Lock time required for homing, s. */
  lockTime: number;
  /** Max homing turn rate, rad/s. */
  turnRate: number;
  /** Half-angle of the pellet cone, rad. */
  spread: number;
}

const DEG = Math.PI / 180;

export const WEAPONS: Record<WeaponId, WeaponDef> = {
  pulse_laser: {
    id: "pulse_laser",
    name: "Pulse laser",
    type: "energy",
    delivery: "hitscan",
    damage: 5,
    count: 1,
    heatPerShot: 6,
    cooldown: 1.0,
    chargeTime: 0,
    range: 400,
    ammo: null,
    ammoPerShot: 0,
    projectileSpeed: 0,
    lockTime: 0,
    turnRate: 0,
    spread: 0,
  },
  beam_cannon: {
    id: "beam_cannon",
    name: "Beam cannon",
    type: "energy",
    delivery: "charged_hitscan",
    damage: 14,
    count: 1,
    heatPerShot: 15,
    cooldown: 3.0,
    chargeTime: 1.0,
    range: 700,
    ammo: null,
    ammoPerShot: 0,
    projectileSpeed: 0,
    lockTime: 0,
    turnRate: 0,
    spread: 0,
  },
  autocannon: {
    id: "autocannon",
    name: "Autocannon",
    type: "ballistic",
    delivery: "projectile",
    damage: 4,
    count: 1,
    heatPerShot: 1.5,
    cooldown: 0.5,
    chargeTime: 0,
    range: 450,
    ammo: 120,
    ammoPerShot: 1,
    projectileSpeed: 600,
    lockTime: 0,
    turnRate: 0,
    spread: 0,
  },
  missile_rack: {
    id: "missile_rack",
    name: "Missile rack",
    type: "missile",
    delivery: "homing",
    damage: 6,
    count: 2,
    heatPerShot: 5,
    cooldown: 4.0,
    chargeTime: 0,
    range: 800,
    ammo: 72,
    ammoPerShot: 2,
    projectileSpeed: 180,
    lockTime: 1.5,
    turnRate: 60 * DEG,
    spread: 0,
  },
  scattergun: {
    id: "scattergun",
    name: "Scattergun",
    type: "ballistic",
    delivery: "pellets",
    damage: 1.5,
    count: 8,
    heatPerShot: 2,
    cooldown: 1.5,
    chargeTime: 0,
    range: 150,
    ammo: 40,
    ammoPerShot: 1,
    projectileSpeed: 0,
    lockTime: 0,
    turnRate: 0,
    spread: 4 * DEG,
  },
};

/** Default weapon groups (0-based index = group 1..3). */
export const DEFAULT_GROUP_BY_TYPE: Record<WeaponType, 0 | 1 | 2> = {
  energy: 0,
  ballistic: 1,
  missile: 2,
};
export const WEAPON_GROUP_COUNT = 3;

/** Chain-fire: minimum time between two weapons in the same group. */
export const CHAIN_FIRE_INTERVAL = 0.25; // s

/** Missile lock: the target must sit within this cone of the aim to start or build a lock. */
export const LOCK_ACQUIRE_CONE = 5 * DEG;
/** An already-built lock holds while the target stays within this wider cone and in range. */
export const LOCK_KEEP_CONE = 12 * DEG;
/** Lateral spacing between missiles in one salvo, m. */
export const MISSILE_SALVO_SPACING = 0.6;
/** Missiles aim for this height above the target's feet. */
export const MISSILE_AIM_HEIGHT = 6;
