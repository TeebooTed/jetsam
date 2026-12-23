// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { getMechDef, type MechDef } from "../constants/mechs";
import { ZONE_IDS, ZONE_ARMOR_SHARE, STRUCTURE_PER_ARMOR, type ZoneId } from "../constants/zones";
import { WEAPONS, DEFAULT_GROUP_BY_TYPE, WEAPON_GROUP_COUNT } from "../constants/weapons";
import { JUMP_FUEL_SECONDS } from "../constants/jumpjets";
import type { InputFrame, MechState, ZoneState } from "../types";
import { baseConfig, configArmorBonus, configWeight, type SuitConfig } from "./config";

export interface SpawnOptions {
  id: string;
  defId: string;
  name: string;
  kind: MechState["kind"];
  x: number;
  z: number;
  yaw: number;
  /** Upgraded suit; defaults to the chassis' base loadout with no plating. */
  config?: SuitConfig;
  team?: 0 | 1 | null;
}

export function createMech(opts: SpawnOptions): MechState {
  const def = getMechDef(opts.defId);
  const config = opts.config ?? baseConfig(def.id);
  if (config.chassis !== def.id) throw new Error(`Config for ${config.chassis} used on ${def.id}`);
  const bonus = configArmorBonus(config);
  const zones = {} as Record<ZoneId, ZoneState>;
  for (const z of ZONE_IDS) {
    // Plating adds armor only; structure stays 50% of the base armor.
    const structure = def.armorTotal * ZONE_ARMOR_SHARE[z] * STRUCTURE_PER_ARMOR;
    const armor = (def.armorTotal + bonus) * ZONE_ARMOR_SHARE[z];
    zones[z] = { armor, structure, maxArmor: armor, maxStructure: structure };
  }
  const weapons: MechState["weapons"] = [];
  def.mounts.forEach((m, i) => {
    const id = config.loadout[i] ?? null;
    if (!id) return;
    const w = WEAPONS[id];
    weapons.push({
      weapon: id,
      zone: m.zone,
      mount: i,
      group: DEFAULT_GROUP_BY_TYPE[w.type],
      cooldown: 0,
      charge: 0,
      ammo: w.ammo,
    });
  });
  return {
    id: opts.id,
    defId: def.id,
    name: opts.name,
    kind: opts.kind,
    team: opts.team ?? null,
    pos: { x: opts.x, y: 0, z: opts.z },
    vy: 0,
    speed: 0,
    throttle: 0,
    legYaw: opts.yaw,
    torsoTwist: 0,
    torsoPitch: 0,
    heat: 0,
    shutdown: 0,
    overriding: false,
    jumpFuel: def.jumpJets ? JUMP_FUEL_SECONDS : 0,
    jetting: false,
    grounded: true,
    inWater: false,
    zones,
    weapons,
    groups: Array.from({ length: WEAPON_GROUP_COUNT }, () => ({
      chain: false,
      chainIndex: 0,
      chainTimer: 0,
    })),
    lock: { targetId: null, time: 0, locked: false },
    targetId: null,
    destroyed: false,
    config,
    weight: configWeight(config),
    lastHitBy: null,
  };
}

/** Input that does nothing and keeps the torso where it is. */
export function idleInput(mech: MechState): InputFrame {
  return {
    throttleAxis: 0,
    zeroThrottle: false,
    legTurn: 0,
    aimYaw: mech.legYaw + mech.torsoTwist,
    aimPitch: mech.torsoPitch,
    fire: [false, false, false],
    toggleChain: [false, false, false],
    jump: false,
    override: false,
  };
}

export function torsoYaw(mech: MechState): number {
  return mech.legYaw + mech.torsoTwist;
}

export function isZoneDestroyed(mech: MechState, zone: ZoneId): boolean {
  return mech.zones[zone].structure <= 0;
}

export function legsLost(mech: MechState): number {
  return (isZoneDestroyed(mech, "left_leg") ? 1 : 0) + (isZoneDestroyed(mech, "right_leg") ? 1 : 0);
}

export function defOf(mech: MechState): MechDef {
  return getMechDef(mech.defId);
}

/** Opponents: everyone in free-for-all; the other team in team battle. */
export function isEnemy(a: MechState, b: MechState): boolean {
  return a.id !== b.id && (a.team === null || b.team === null || a.team !== b.team);
}
