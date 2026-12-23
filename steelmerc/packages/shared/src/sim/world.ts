// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { getMapDef } from "../constants/maps";
import { WEAPONS } from "../constants/weapons";
import type { InputFrame, MechState, WorldState } from "../types";
import { updateHeat } from "./heat";
import { updateJumpJets } from "./jumpjets";
import { updateLock, updateTarget } from "./lock";
import { defOf, idleInput } from "./mech";
import { isInWater, separateMechs, updateMovement } from "./movement";
import { stepProjectiles } from "./projectiles";
import { nextRandom } from "./rng";
import { updateWeapons, type FireContext } from "./weapons";
import { cpuInput } from "./ai";
import { updateMatch } from "./match";

/** Deep copy of plain data (objects, arrays, primitives). */
export function deepClone<T>(value: T): T {
  if (Array.isArray(value)) return value.map(deepClone) as T;
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = deepClone(v);
    return out as T;
  }
  return value;
}

export function createWorld(opts: {
  mapId: string;
  seed: number;
  mechs: MechState[];
  match?: WorldState["match"];
}): WorldState {
  return {
    match: opts.match ?? null,
    cpu: {},
    mapId: opts.mapId,
    tick: 0,
    time: 0,
    rng: opts.seed | 0,
    nextProjectileId: 1,
    mechs: opts.mechs,
    projectiles: [],
    events: [],
  };
}

/**
 * Advance the world by one fixed step. Pure: the input state is not modified.
 * Mechs with no input this tick get an idle input.
 */
export function step(
  state: WorldState,
  inputs: Readonly<Record<string, InputFrame>>,
  dt: number,
): WorldState {
  const next = deepClone({ ...state, events: [] });
  // A finished match is frozen: nothing moves after the final whistle.
  if (next.match?.ended) return next;
  next.events = [];
  next.tick += 1;
  next.time += dt;
  const map = getMapDef(next.mapId);

  const ctx: FireContext = {
    mechs: next.mechs,
    map,
    time: next.time,
    events: next.events,
    random: () => {
      const [v, s] = nextRandom(next.rng);
      next.rng = s;
      return v;
    },
    spawnProjectile: (p) => {
      const wd = WEAPONS[p.weapon];
      next.projectiles.push({
        id: next.nextProjectileId++,
        ownerId: p.ownerId,
        weapon: p.weapon,
        pos: p.pos,
        dir: p.dir,
        speed: wd.projectileSpeed,
        damage: wd.damage,
        rangeLeft: wd.range,
        homingTargetId: p.homingTargetId,
        turnRate: wd.turnRate,
      });
    },
  };

  // CPU pilots decide from the world as it stood at the start of this tick.
  const cpuInputs: Record<string, InputFrame> = {};
  for (const mech of next.mechs) {
    const brain = next.cpu[mech.id];
    if (brain && !mech.destroyed)
      cpuInputs[mech.id] = cpuInput(
        brain,
        mech,
        next.mechs,
        map,
        dt,
        next.time,
        ctx.random,
        next.match,
        next.cpu,
      );
  }

  for (const mech of next.mechs) {
    if (mech.destroyed) continue;
    const def = defOf(mech);
    const input = cpuInputs[mech.id] ?? inputs[mech.id] ?? idleInput(mech);
    updateMovement(mech, def, input, dt, map);
    updateJumpJets(mech, def, input, dt, map);
    mech.inWater = isInWater(mech, map);
    updateLock(mech, def, next.mechs, next.time, dt);
    updateWeapons(mech, def, input, dt, ctx);
    updateTarget(mech, def, next.mechs, map, next.time);
    updateHeat(mech, def, input, dt, next.events);
  }

  next.projectiles = stepProjectiles(next.projectiles, next.mechs, map, dt, next.events);
  separateMechs(next.mechs, (m) => defOf(m).radius);
  updateMatch(next, dt, ctx.random);
  return next;
}
