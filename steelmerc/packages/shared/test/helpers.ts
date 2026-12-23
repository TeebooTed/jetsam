// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  createMech,
  createWorld,
  idleInput,
  step,
  type InputFrame,
  type MechState,
  type WorldState,
} from "../src";
import { CLIENT_DT } from "../src/constants/units";

export const DT = CLIENT_DT;

export function mech(
  id = "p",
  x = 0,
  z = 0,
  yaw = 0,
  kind: MechState["kind"] = "player",
): MechState {
  return createMech({ id, defId: "corsair", name: id, kind, x, z, yaw });
}

export function input(m: MechState, over: Partial<InputFrame> = {}): InputFrame {
  return { ...idleInput(m), ...over };
}

/** A world on Tide Flats. */
export function world(mechs: MechState[], seed = 1): WorldState {
  return createWorld({ mapId: "tide_flats", seed, mechs });
}

/** Run `seconds` of fixed steps with an input builder evaluated each tick. */
export function run(
  w: WorldState,
  seconds: number,
  inputs: (w: WorldState) => Record<string, InputFrame>,
  each?: (w: WorldState) => void,
): WorldState {
  const n = Math.round(seconds / DT);
  for (let i = 0; i < n; i++) {
    w = step(w, inputs(w), DT);
    each?.(w);
  }
  return w;
}

export function find(w: WorldState, id: string): MechState {
  const m = w.mechs.find((x) => x.id === id);
  if (!m) throw new Error(id);
  return m;
}

/**
 * Open sand on Tide Flats, clear of rocks and water: a strip along x = 450.
 * Shooter at z = 450 facing −z, so targets go at smaller z.
 */
export const OPEN = { x: 450, z: 450 };
