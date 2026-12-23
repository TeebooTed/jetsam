// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { MechDef } from "../constants/mechs";
import type { MapDef } from "../constants/maps";
import {
  JUMP_FUEL_SECONDS,
  JUMP_RECHARGE_SECONDS,
  JUMP_THRUST,
  GROUND_EPSILON,
} from "../constants/jumpjets";
import { GRAVITY } from "../constants/units";
import type { InputFrame, MechState } from "../types";
import { legsLost } from "./mech";
import { supportHeight } from "./movement";

/** Jump-jet thrust, fuel, gravity, landing and recharge. */
export function updateJumpJets(
  mech: MechState,
  def: MechDef,
  input: InputFrame,
  dt: number,
  map: MapDef,
): void {
  const canJet =
    def.jumpJets &&
    !mech.destroyed &&
    mech.shutdown <= 0 &&
    legsLost(mech) < 2 &&
    input.jump &&
    mech.jumpFuel > 0;

  mech.jetting = false;
  if (canJet) {
    const burn = Math.min(dt, mech.jumpFuel);
    mech.jumpFuel -= burn;
    if (mech.jumpFuel < 1e-9) mech.jumpFuel = 0;
    mech.vy += JUMP_THRUST * burn;
    mech.jetting = true;
  }

  mech.vy -= GRAVITY * dt;
  mech.pos.y += mech.vy * dt;

  const floor = supportHeight(mech, map);
  if (mech.pos.y <= floor + GROUND_EPSILON && mech.vy <= 0) {
    mech.pos.y = floor;
    mech.vy = 0;
    mech.grounded = true;
  } else {
    mech.grounded = false;
  }

  if (def.jumpJets && mech.grounded && !mech.jetting) {
    mech.jumpFuel = Math.min(
      JUMP_FUEL_SECONDS,
      mech.jumpFuel + (JUMP_FUEL_SECONDS / JUMP_RECHARGE_SECONDS) * dt,
    );
  }
}
