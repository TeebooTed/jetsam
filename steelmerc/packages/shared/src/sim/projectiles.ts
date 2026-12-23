// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { MapDef } from "../constants/maps";
import type { MechState, Projectile, SimEvent } from "../types";
import { castRay } from "./collision";
import { applyDamage } from "./damage";
import { add, normalize, rotateToward, scale, sub } from "./math";
import { lockPoint } from "./lock";
import { isEnemy } from "./mech";
import { FRIENDLY_FIRE } from "../constants/match";

/** Move projectiles, steer homing missiles, resolve hits. Returns the survivors. */
export function stepProjectiles(
  projectiles: Projectile[],
  mechs: MechState[],
  map: MapDef,
  dt: number,
  events: SimEvent[],
): Projectile[] {
  const alive: Projectile[] = [];
  for (const p of projectiles) {
    if (p.homingTargetId) {
      const target = mechs.find((m) => m.id === p.homingTargetId);
      if (target && !target.destroyed) {
        const want = normalize(sub(lockPoint(target), p.pos));
        p.dir = rotateToward(p.dir, want, p.turnRate * dt);
      } else {
        p.homingTargetId = null; // target gone: fly straight
      }
    }
    const step = Math.min(p.speed * dt, p.rangeLeft);
    const hit = castRay(mechs, map, p.pos, p.dir, step, p.ownerId);
    if (hit) {
      if (hit.kind === "mech" && hit.mechId && hit.zone) {
        const target = mechs.find((m) => m.id === hit.mechId);
        const owner = mechs.find((m) => m.id === p.ownerId);
        if (target && owner && !FRIENDLY_FIRE && !isEnemy(owner, target)) {
          events.push({ type: "impact", point: hit.point, weapon: p.weapon }); // teammate: no damage
        } else if (target) {
          applyDamage(target, hit.zone, p.damage, events, p.ownerId);
          events.push({
            type: "hit",
            mechId: target.id,
            zone: hit.zone,
            point: hit.point,
            damage: p.damage,
            weapon: p.weapon,
            by: p.ownerId,
          });
        }
      } else {
        events.push({ type: "impact", point: hit.point, weapon: p.weapon });
      }
      continue;
    }
    p.pos = add(p.pos, scale(p.dir, step));
    p.rangeLeft -= step;
    if (p.rangeLeft > 1e-6) alive.push(p);
  }
  return alive;
}
