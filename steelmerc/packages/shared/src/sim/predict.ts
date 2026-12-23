// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { getMapDef } from "../constants/maps";
import type { InputFrame, MechState } from "../types";
import { deepClone } from "./world";
import { updateJumpJets } from "./jumpjets";
import { defOf } from "./mech";
import { isInWater, updateMovement } from "./movement";

/**
 * Client-side prediction of one mech's motion: the same movement and jump-jet rules the server
 * runs in `step`, applied to this mech alone. Weapons, heat and damage are never predicted; the
 * server decides those. Mech-to-mech pushes aren't predicted either and get corrected by the
 * next snapshot.
 */
export function predictMotion(
  mech: MechState,
  input: InputFrame,
  dt: number,
  mapId: string,
): MechState {
  const m = deepClone(mech);
  if (m.destroyed) return m;
  const map = getMapDef(mapId);
  const def = defOf(m);
  updateMovement(m, def, input, dt, map);
  updateJumpJets(m, def, input, dt, map);
  m.inWater = isInWater(m, map);
  return m;
}
