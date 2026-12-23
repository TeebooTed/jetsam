// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { ZoneId } from "../constants/zones";
import type { WeaponId } from "../constants/weapons";
import type { SuitConfig } from "../sim/config";

export type Vec3 = { x: number; y: number; z: number };

/** One mech's controls for one tick. CPU mechs produce these too. */
export interface InputFrame {
  /** −1 throttle down (S), 0 hold, +1 throttle up (W). */
  throttleAxis: number;
  /** Set throttle to zero this tick (X). */
  zeroThrottle: boolean;
  /** −1 turn left (A) … +1 turn right (D). */
  legTurn: number;
  /** World aim yaw the torso twists toward, rad (0 = −z, positive = turning left). */
  aimYaw: number;
  /** Aim pitch the torso tilts toward, rad (positive = up). */
  aimPitch: number;
  /** Trigger held for weapon groups 1..3. */
  fire: [boolean, boolean, boolean];
  /** Pressed this tick: toggle chain-fire for groups 1..3. */
  toggleChain: [boolean, boolean, boolean];
  jump: boolean;
  override: boolean;
}

export interface ZoneState {
  armor: number;
  structure: number;
  maxArmor: number;
  maxStructure: number;
}

export interface WeaponState {
  weapon: WeaponId;
  zone: ZoneId;
  /** Index into the mech def's mounts. */
  mount: number;
  /** Weapon group 0..2. */
  group: number;
  /** Seconds until the weapon can fire again. */
  cooldown: number;
  /** Seconds of charge left before a charged shot leaves; 0 = not charging. */
  charge: number;
  /** Rounds left; null = no ammo. */
  ammo: number | null;
}

export interface GroupState {
  chain: boolean;
  /** Next weapon (index within this group's weapons) to fire in chain mode. */
  chainIndex: number;
  /** Seconds until chain-fire may fire the next weapon. */
  chainTimer: number;
}

export interface MechState {
  id: string;
  defId: string;
  name: string;
  /** Stationary dummies and players use the same rules; this only labels them. */
  kind: "player" | "dummy" | "cpu";
  /** Team 0 or 1 in team battle; null in free-for-all and on the range. */
  team: 0 | 1 | null;
  pos: Vec3;
  /** Vertical speed, m/s. */
  vy: number;
  /** Signed forward speed along the legs, m/s. */
  speed: number;
  throttle: number;
  legYaw: number;
  /** Torso yaw relative to the legs, rad. */
  torsoTwist: number;
  torsoPitch: number;
  heat: number;
  /** Seconds of shutdown left; 0 = running. */
  shutdown: number;
  /** True while override held with heat above 100%. */
  overriding: boolean;
  jumpFuel: number;
  jetting: boolean;
  grounded: boolean;
  inWater: boolean;
  zones: Record<ZoneId, ZoneState>;
  weapons: WeaponState[];
  groups: GroupState[];
  lock: { targetId: string | null; time: number; locked: boolean };
  /** Mech under the reticle or locked, for the target readout. */
  targetId: string | null;
  destroyed: boolean;
  /** The suit as built (for respawns and HUD). */
  config: SuitConfig;
  /** Current weight in tons; top speed and acceleration scale by base ÷ current. */
  weight: number;
  /** Last mech to damage this one, for kill credit. */
  lastHitBy: string | null;
}

export interface Projectile {
  id: number;
  ownerId: string;
  weapon: WeaponId;
  pos: Vec3;
  /** Unit direction. */
  dir: Vec3;
  speed: number;
  damage: number;
  /** Meters left before it expires. */
  rangeLeft: number;
  /** Homing target, or null to fly straight. */
  homingTargetId: string | null;
  turnRate: number;
}

export type SimEvent =
  | { type: "shot"; mechId: string; weapon: WeaponId; mount: number; from: Vec3; to: Vec3 }
  | { type: "charge"; mechId: string; mount: number }
  | {
      type: "hit";
      mechId: string;
      zone: ZoneId;
      point: Vec3;
      damage: number;
      weapon: WeaponId;
      /** Who fired it. */
      by: string | null;
    }
  | { type: "impact"; point: Vec3; weapon: WeaponId }
  | { type: "zone_destroyed"; mechId: string; zone: ZoneId }
  | { type: "mech_destroyed"; mechId: string; killerId: string | null }
  | { type: "shutdown"; mechId: string }
  | { type: "respawn"; mechId: string }
  | { type: "match_end" }
  | { type: "wave"; wave: number };

export interface MatchScore {
  kills: number;
  deaths: number;
}

/** Live match bookkeeping. In memory only; dropped at match end (CLAUDE.md rule 3). */
export interface MatchState {
  mode: "range" | "ffa" | "team" | "survival";
  duration: number;
  timeLeft: number;
  ended: boolean;
  scores: Record<string, MatchScore>;
  /** Seconds until each destroyed mech respawns. */
  respawnIn: Record<string, number>;
  /** Team battle capture points, in map order. */
  objectives: ObjectiveState[];
  /** Team battle result once ended: the winning team, or null for a draw. */
  winnerTeam: 0 | 1 | null;
  /** Survival progress; null in other modes. */
  survival: SurvivalState | null;
}

export interface SurvivalState {
  /** Current (or last) wave number; 0 before the first. */
  wave: number;
  phase: "intermission" | "fighting";
  /** Seconds until the next wave, during an intermission. */
  nextIn: number;
  /** Waves fully cleared. */
  cleared: number;
}

export interface ObjectiveState {
  owner: 0 | 1 | null;
  /** Capture progress from −1 (team 1 holds) to +1 (team 0 holds). */
  progress: number;
}

export type CpuMode = "patrol" | "engage" | "flank" | "retreat" | "regroup";

/** A CPU pilot's memory. Part of the world state so the simulation stays pure and replayable. */
export interface CpuBrain {
  difficulty: "recruit" | "veteran" | "ace";
  /** Backing off to cool (Veteran/Ace). */
  cooling: boolean;
  /** Cover spot chosen when retreating, if any. */
  cover: { x: number; z: number } | null;
  mode: CpuMode;
  modeTime: number;
  /** Seconds until the next decision. */
  thinkIn: number;
  targetId: string | null;
  /** Where the target was at the last decision (aim point). Stale by design. */
  seenAt: Vec3 | null;
  /** Seconds since the target was last seen. */
  unseenFor: number;
  goal: { x: number; z: number };
  aimErr: { yaw: number; pitch: number };
  flankSide: 1 | -1;
  /** Position at the last decision, for stuck detection. */
  lastPos: { x: number; z: number };
  unstick: number;
}

export interface WorldState {
  mapId: string;
  tick: number;
  time: number;
  /** Seeded RNG state (mulberry32). */
  rng: number;
  nextProjectileId: number;
  mechs: MechState[];
  projectiles: Projectile[];
  /** Events produced by the last step only. */
  events: SimEvent[];
  /** Match rules, or null for a free sandbox. */
  match: MatchState | null;
  /** CPU pilots by mech id. */
  cpu: Record<string, CpuBrain>;
}
