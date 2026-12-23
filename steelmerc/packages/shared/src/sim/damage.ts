// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { ZONE_CARRIES, FATAL_ZONES, type ZoneId } from "../constants/zones";
import type { MechState, SimEvent } from "../types";
import { isZoneDestroyed } from "./mech";

/**
 * Apply damage to one zone: armor first, then structure.
 * Damage to an already-destroyed zone, or beyond what a zone can absorb, is lost
 * (no transfer; see open-questions.md).
 */
export function applyDamage(
  mech: MechState,
  zone: ZoneId,
  amount: number,
  events: SimEvent[],
  sourceId: string | null = null,
): void {
  if (mech.destroyed || amount <= 0 || isZoneDestroyed(mech, zone)) return;
  if (sourceId && sourceId !== mech.id) mech.lastHitBy = sourceId;
  const z = mech.zones[zone];
  const toArmor = Math.min(z.armor, amount);
  z.armor -= toArmor;
  const rest = amount - toArmor;
  if (rest > 0) applyStructureDamage(mech, zone, rest, events);
}

/** Damage that skips armor (heat override burns center-torso structure directly). */
export function applyStructureDamage(
  mech: MechState,
  zone: ZoneId,
  amount: number,
  events: SimEvent[],
): void {
  if (mech.destroyed || amount <= 0 || isZoneDestroyed(mech, zone)) return;
  const z = mech.zones[zone];
  z.structure = Math.max(0, z.structure - amount);
  if (z.structure <= 1e-9) destroyZone(mech, zone, events);
}

/** Destroy a zone that is still standing. */
export function destroyZone(mech: MechState, zone: ZoneId, events: SimEvent[]): void {
  const z = mech.zones[zone];
  z.armor = 0;
  z.structure = 0;
  events.push({ type: "zone_destroyed", mechId: mech.id, zone });
  // Weapons on a destroyed zone stop working, including a charge in progress.
  for (const w of mech.weapons) if (w.zone === zone) w.charge = 0;

  const carried = ZONE_CARRIES[zone];
  if (carried && !isZoneDestroyed(mech, carried)) destroyZone(mech, carried, events);

  if (FATAL_ZONES.includes(zone) && !mech.destroyed) {
    mech.destroyed = true;
    mech.speed = 0;
    mech.jetting = false;
    for (const w of mech.weapons) w.charge = 0;
    events.push({ type: "mech_destroyed", mechId: mech.id, killerId: mech.lastHitBy });
  }
}

export function isWeaponOperational(mech: MechState, zone: ZoneId): boolean {
  return !mech.destroyed && !isZoneDestroyed(mech, zone);
}
