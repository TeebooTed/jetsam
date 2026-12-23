// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { MapDef } from "../constants/maps";
import type { MechDef } from "../constants/mechs";
import {
  LOCK_ACQUIRE_CONE,
  LOCK_KEEP_CONE,
  MISSILE_AIM_HEIGHT,
  WEAPONS,
} from "../constants/weapons";
import type { MechState, Vec3 } from "../types";
import { aimDirection, eyePosition } from "./aim";
import { castRay } from "./collision";
import { angleBetween, dist, sub } from "./math";
import { isEnemy, isZoneDestroyed } from "./mech";

export function lockPoint(target: MechState): Vec3 {
  return { x: target.pos.x, y: target.pos.y + MISSILE_AIM_HEIGHT, z: target.pos.z };
}

/** Longest range and lock time among the mech's working homing weapons, or null if none. */
function lockStats(mech: MechState): { range: number; lockTime: number } | null {
  let best: { range: number; lockTime: number } | null = null;
  for (const w of mech.weapons) {
    const def = WEAPONS[w.weapon];
    if (def.delivery !== "homing" || isZoneDestroyed(mech, w.zone)) continue;
    if (!best || def.range > best.range) best = { range: def.range, lockTime: def.lockTime };
  }
  return best;
}

/**
 * Missile lock: keep the reticle within LOCK_ACQUIRE_CONE of a mech in missile range for the
 * lock time. Once locked, the lock holds while the target stays within LOCK_KEEP_CONE and in range.
 */
export function updateLock(
  mech: MechState,
  def: MechDef,
  mechs: readonly MechState[],
  time: number,
  dt: number,
): void {
  const stats = lockStats(mech);
  if (!stats || mech.destroyed || mech.shutdown > 0) {
    mech.lock = { targetId: null, time: 0, locked: false };
    return;
  }
  const eye = eyePosition(mech, def);
  const aim = aimDirection(mech, def, time);
  const angleTo = (m: MechState): number | null => {
    if (m.destroyed || !isEnemy(mech, m)) return null;
    const p = lockPoint(m);
    if (dist(p, eye) > stats.range) return null;
    return angleBetween(aim, sub(p, eye));
  };

  const current = mech.lock.targetId ? mechs.find((m) => m.id === mech.lock.targetId) : undefined;
  if (current) {
    const a = angleTo(current);
    const cone = mech.lock.locked ? LOCK_KEEP_CONE : LOCK_ACQUIRE_CONE;
    if (a !== null && a <= cone) {
      mech.lock.time += dt;
      mech.lock.locked = mech.lock.time >= stats.lockTime;
      return;
    }
  }

  let bestId: string | null = null;
  let bestAngle = LOCK_ACQUIRE_CONE;
  for (const m of mechs) {
    const a = angleTo(m);
    if (a !== null && a <= bestAngle) {
      bestAngle = a;
      bestId = m.id;
    }
  }
  mech.lock = { targetId: bestId, time: 0, locked: false };
}

/** Target readout: the mech under the reticle, else the lock target, else the last one if alive. */
export function updateTarget(
  mech: MechState,
  def: MechDef,
  mechs: readonly MechState[],
  map: MapDef,
  time: number,
): void {
  const eye = eyePosition(mech, def);
  const hit = castRay(mechs, map, eye, aimDirection(mech, def, time), 1000, mech.id);
  if (hit?.kind === "mech" && hit.mechId) mech.targetId = hit.mechId;
  else if (mech.lock.targetId) mech.targetId = mech.lock.targetId;
  const t = mechs.find((m) => m.id === mech.targetId);
  if (!t || t.destroyed) mech.targetId = null;
}
