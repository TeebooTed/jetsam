// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { MapDef } from "../constants/maps";
import type { MechDef } from "../constants/mechs";
import { CHAIN_FIRE_INTERVAL, MISSILE_SALVO_SPACING, WEAPONS } from "../constants/weapons";
import type { InputFrame, MechState, SimEvent, Vec3, WeaponState } from "../types";
import { aimDirection, eyePosition, muzzlePosition } from "./aim";
import { castRay } from "./collision";
import { applyDamage } from "./damage";
import { add, dirFromYawPitch, normalize, scale, sub } from "./math";
import { isEnemy, isZoneDestroyed, torsoYaw } from "./mech";
import { FRIENDLY_FIRE } from "../constants/match";

/** What a weapon needs from the world to fire. */
export interface FireContext {
  mechs: MechState[];
  map: MapDef;
  time: number;
  events: SimEvent[];
  random: () => number;
  spawnProjectile: (p: {
    ownerId: string;
    weapon: WeaponState["weapon"];
    pos: Vec3;
    dir: Vec3;
    homingTargetId: string | null;
  }) => void;
}

export function isWeaponReady(mech: MechState, w: WeaponState): boolean {
  const def = WEAPONS[w.weapon];
  return (
    !mech.destroyed &&
    mech.shutdown <= 0 &&
    !isZoneDestroyed(mech, w.zone) &&
    w.cooldown <= 0 &&
    w.charge <= 0 &&
    (w.ammo === null || w.ammo >= def.ammoPerShot)
  );
}

/** Cooldowns, beam charges, chain toggles and triggers for one mech. */
export function updateWeapons(
  mech: MechState,
  def: MechDef,
  input: InputFrame,
  dt: number,
  ctx: FireContext,
): void {
  if (mech.destroyed) return;

  input.toggleChain.forEach((t, g) => {
    const group = mech.groups[g];
    if (t && group) group.chain = !group.chain;
  });

  for (const g of mech.groups) g.chainTimer = Math.max(0, g.chainTimer - dt);
  for (const w of mech.weapons) {
    w.cooldown = Math.max(0, w.cooldown - dt);
    if (w.charge > 0) {
      if (mech.shutdown > 0 || isZoneDestroyed(mech, w.zone)) {
        w.charge = 0; // charge lost
      } else {
        w.charge -= dt;
        if (w.charge <= 1e-9) {
          w.charge = 0;
          discharge(mech, def, w, ctx);
        }
      }
    }
  }

  if (mech.shutdown > 0) return;

  mech.groups.forEach((group, g) => {
    if (!input.fire[g]) return;
    const list = mech.weapons.filter((w) => w.group === g);
    if (list.length === 0) return;
    if (group.chain) {
      if (group.chainTimer > 0) return;
      for (let k = 0; k < list.length; k++) {
        const idx = (group.chainIndex + k) % list.length;
        const w = list[idx]!;
        if (isWeaponReady(mech, w)) {
          trigger(mech, def, w, ctx);
          group.chainIndex = (idx + 1) % list.length;
          group.chainTimer = CHAIN_FIRE_INTERVAL;
          return;
        }
      }
    } else {
      for (const w of list) if (isWeaponReady(mech, w)) trigger(mech, def, w, ctx);
    }
  });
}

function trigger(mech: MechState, def: MechDef, w: WeaponState, ctx: FireContext): void {
  const wd = WEAPONS[w.weapon];
  if (wd.chargeTime > 0) {
    w.charge = wd.chargeTime;
    ctx.events.push({ type: "charge", mechId: mech.id, mount: w.mount });
  } else {
    discharge(mech, def, w, ctx);
  }
}

/** The shot leaves: heat, cooldown, ammo, then hitscan or projectile spawn. */
function discharge(mech: MechState, def: MechDef, w: WeaponState, ctx: FireContext): void {
  const wd = WEAPONS[w.weapon];
  mech.heat += wd.heatPerShot;
  w.cooldown = wd.cooldown;
  if (w.ammo !== null) w.ammo -= wd.ammoPerShot;

  const eye = eyePosition(mech, def);
  const aim = aimDirection(mech, def, ctx.time);
  const muzzle = muzzlePosition(mech, def, w.mount);

  const hitscan = (dir: Vec3): void => {
    const hit = castRay(ctx.mechs, ctx.map, eye, dir, wd.range, mech.id);
    const to = hit ? hit.point : add(eye, scale(dir, wd.range));
    ctx.events.push({
      type: "shot",
      mechId: mech.id,
      weapon: w.weapon,
      mount: w.mount,
      from: muzzle,
      to,
    });
    if (hit?.kind === "mech" && hit.mechId && hit.zone) {
      const target = ctx.mechs.find((m) => m.id === hit.mechId);
      if (target && !FRIENDLY_FIRE && !isEnemy(mech, target)) {
        ctx.events.push({ type: "impact", point: hit.point, weapon: w.weapon }); // teammate: no damage
      } else if (target) {
        applyDamage(target, hit.zone, wd.damage, ctx.events, mech.id);
        ctx.events.push({
          type: "hit",
          mechId: target.id,
          zone: hit.zone,
          point: hit.point,
          damage: wd.damage,
          weapon: w.weapon,
          by: mech.id,
        });
      }
    } else if (hit) {
      ctx.events.push({ type: "impact", point: hit.point, weapon: w.weapon });
    }
  };

  switch (wd.delivery) {
    case "hitscan":
    case "charged_hitscan":
      hitscan(aim);
      return;
    case "pellets": {
      for (let i = 0; i < wd.count; i++)
        hitscan(coneDirection(aim, wd.spread, ctx.random(), ctx.random()));
      return;
    }
    case "projectile":
    case "homing": {
      // Converge on whatever the reticle points at.
      const hit = castRay(ctx.mechs, ctx.map, eye, aim, wd.range, mech.id);
      const aimPoint = hit ? hit.point : add(eye, scale(aim, wd.range));
      const right = dirFromYawPitch(torsoYaw(mech) - Math.PI / 2, 0);
      const homing = wd.delivery === "homing" && mech.lock.locked ? mech.lock.targetId : null;
      for (let i = 0; i < wd.count; i++) {
        const offset = (i - (wd.count - 1) / 2) * MISSILE_SALVO_SPACING;
        const pos = add(muzzle, scale(right, offset));
        ctx.spawnProjectile({
          ownerId: mech.id,
          weapon: w.weapon,
          pos,
          dir: normalize(sub(aimPoint, pos)),
          homingTargetId: homing,
        });
      }
      ctx.events.push({
        type: "shot",
        mechId: mech.id,
        weapon: w.weapon,
        mount: w.mount,
        from: muzzle,
        to: aimPoint,
      });
      return;
    }
  }
}

/** Uniform random direction within a cone of half-angle `spread` around `axis`. */
export function coneDirection(axis: Vec3, spread: number, r1: number, r2: number): Vec3 {
  const a = normalize(axis);
  const helper = Math.abs(a.y) < 0.99 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 };
  const u = normalize({
    x: helper.y * a.z - helper.z * a.y,
    y: helper.z * a.x - helper.x * a.z,
    z: helper.x * a.y - helper.y * a.x,
  });
  const v = { x: a.y * u.z - a.z * u.y, y: a.z * u.x - a.x * u.z, z: a.x * u.y - a.y * u.x };
  const theta = spread * Math.sqrt(r1);
  const phi = 2 * Math.PI * r2;
  const s = Math.sin(theta);
  return normalize(
    add(scale(a, Math.cos(theta)), add(scale(u, s * Math.cos(phi)), scale(v, s * Math.sin(phi)))),
  );
}
