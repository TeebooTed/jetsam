// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { MechDef } from "../constants/mechs";
import {
  HEAT_MAX_FRACTION,
  OVERRIDE_CT_DAMAGE_PER_SECOND,
  SHUTDOWN_DURATION,
  WATER_DISSIPATION_MULTIPLIER,
  heatCapacity,
  heatDissipation,
} from "../constants/heat";
import type { InputFrame, MechState, SimEvent } from "../types";
import { applyStructureDamage } from "./damage";

/**
 * Dissipation, shutdown and override. Call after weapons have added this tick's heat.
 * - Heat ≥ 100% without override: shut down for 5 s (heat keeps dissipating).
 * - Override held: no shutdown, but center-torso structure burns 2/s while heat is above 100%.
 * - Heat is capped at 130%.
 */
export function updateHeat(
  mech: MechState,
  def: MechDef,
  input: InputFrame,
  dt: number,
  events: SimEvent[],
): void {
  if (mech.destroyed) return;
  const cap = heatCapacity(def.heatSinks);
  mech.heat = Math.min(mech.heat, cap * HEAT_MAX_FRACTION);
  // Thresholds use the heat reached this tick, before it dissipates.
  const peak = mech.heat;
  const rate = heatDissipation(def.heatSinks) * (mech.inWater ? WATER_DISSIPATION_MULTIPLIER : 1);
  mech.heat = Math.max(0, mech.heat - rate * dt);

  if (mech.shutdown > 0) mech.shutdown = Math.max(0, mech.shutdown - dt);

  mech.overriding = false;
  if (peak >= cap && mech.shutdown <= 0) {
    if (input.override) {
      mech.overriding = true;
      if (peak > cap) {
        applyStructureDamage(mech, "center_torso", OVERRIDE_CT_DAMAGE_PER_SECOND * dt, events);
      }
    } else {
      mech.shutdown = SHUTDOWN_DURATION;
      mech.lock = { targetId: null, time: 0, locked: false };
      events.push({ type: "shutdown", mechId: mech.id });
    }
  }
}

export function heatFraction(mech: MechState, def: MechDef): number {
  return mech.heat / heatCapacity(def.heatSinks);
}
