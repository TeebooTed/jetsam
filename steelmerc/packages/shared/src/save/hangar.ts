// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { MECH_LADDER, getMechDef, type MechId } from "../constants/mechs";
import {
  EMBLEMS,
  MAX_SCHEMES_PER_MECH,
  PATTERNS,
  type Emblem,
  type Pattern,
} from "../constants/paint";
import {
  MECH_PRICE,
  PLATING_PRICE_PER_TON,
  STARTER_MECH,
  WEAPON_PRICE,
} from "../constants/progression";
import { WEAPONS, type WeaponId } from "../constants/weapons";
import { validateConfig, type SuitConfig } from "../sim/config";
import { checkCallsign, normalizeCallsign } from "./callsign";
import { deepClone } from "../sim/world";
import type { OwnedMech, PaintScheme, SavePayload } from "./types";

/** Default paint per suit (the concept-sheet look). */
export const DEFAULT_SCHEMES: Record<MechId, Omit<PaintScheme, "callsign">> = {
  gull: {
    name: "Default",
    primary: "#2C2F34",
    secondary: "#C7CACC",
    accent: "#E8C21A",
    pattern: "split",
    emblem: "gull",
  },
  corsair: {
    name: "Default",
    primary: "#2F4F86",
    secondary: "#B3B8BE",
    accent: "#E0762A",
    pattern: "split",
    emblem: "anchor",
  },
  breakwater: {
    name: "Default",
    primary: "#3B4935",
    secondary: "#5F6859",
    accent: "#D8742A",
    pattern: "solid",
    emblem: "wave",
  },
  kraken: {
    name: "Default",
    primary: "#34373C",
    secondary: "#4B4F56",
    accent: "#A8322A",
    pattern: "stripes",
    emblem: "trident",
  },
};

function newOwned(id: MechId, callsign: string): OwnedMech {
  return {
    armorPlating: 0,
    loadout: getMechDef(id).mounts.map((m) => m.weapon),
    activeScheme: 0,
    schemes: [{ ...DEFAULT_SCHEMES[id], callsign }],
  };
}

/** A brand-new player's save: one Gull, no commendations. */
export function newSavePayload(callsign = "PILOT"): SavePayload {
  return {
    commendations: 0,
    hangar: {
      activeMech: STARTER_MECH,
      mechs: { [STARTER_MECH]: newOwned(STARTER_MECH, callsign) },
    },
    armory: {},
    record: { matches: 0, wins: 0, kills: 0, deaths: 0 },
    unlocks: { patterns: [...PATTERNS], emblems: [...EMBLEMS] },
  };
}

export function suitConfigOf(save: SavePayload, id: MechId): SuitConfig {
  const m = save.hangar.mechs[id];
  if (!m) throw new Error(`Not owned: ${id}`);
  return { chassis: id, loadout: [...m.loadout], armorPlating: m.armorPlating };
}

export type HangarAction =
  | { type: "select_mech"; mech: MechId }
  | { type: "buy_mech"; mech: MechId }
  | { type: "buy_plating"; mech: MechId; tons: number }
  | { type: "strip_plating"; mech: MechId; tons: number }
  | { type: "buy_weapon"; weapon: WeaponId }
  | { type: "fit_weapon"; mech: MechId; hardpoint: number; weapon: WeaponId | null }
  | { type: "save_scheme"; mech: MechId; index: number; scheme: PaintScheme }
  | { type: "delete_scheme"; mech: MechId; index: number }
  | { type: "select_scheme"; mech: MechId; index: number }
  | { type: "dev_grant"; amount: number };

export type HangarError =
  | "not_owned"
  | "already_owned"
  | "ladder_order"
  | "insufficient_commendations"
  | "over_tonnage"
  | "bad_hardpoint"
  | "not_in_armory"
  | "bad_amount"
  | "bad_scheme"
  | "too_many_schemes"
  | "last_scheme"
  | "callsign_empty"
  | "callsign_too_long"
  | "callsign_bad_characters"
  | "callsign_offensive"
  | "unknown";

export type HangarResult = { ok: true; save: SavePayload } | { ok: false; error: HangarError };

const HEX = /^#[0-9A-Fa-f]{6}$/;

function validScheme(s: PaintScheme, save: SavePayload): HangarError | null {
  if (typeof s.name !== "string" || s.name.length > 24) return "bad_scheme";
  for (const c of [s.primary, s.secondary, s.accent]) if (!HEX.test(c)) return "bad_scheme";
  if (!save.unlocks.patterns.includes(s.pattern as Pattern)) return "bad_scheme";
  if (!save.unlocks.emblems.includes(s.emblem as Emblem)) return "bad_scheme";
  const cs = checkCallsign(s.callsign);
  if (cs) return `callsign_${cs}` as HangarError;
  return null;
}

/**
 * Apply one hangar action to a save. Pure: returns a new save or an error, never partial.
 * The server runs this and signs the result; clients only send actions.
 */
export function applyHangarAction(input: SavePayload, action: HangarAction): HangarResult {
  const save = deepClone(input);
  const fail = (error: HangarError): HangarResult => ({ ok: false, error });
  const owned = (id: MechId) => save.hangar.mechs[id];
  const pay = (cost: number) => {
    if (save.commendations < cost) return false;
    save.commendations -= cost;
    return true;
  };
  const fits = (id: MechId) => validateConfig(suitConfigOf(save, id)).length === 0;
  const whole = (n: number) => Number.isInteger(n) && n > 0 && n <= 100;

  switch (action.type) {
    case "select_mech":
      if (!owned(action.mech)) return fail("not_owned");
      save.hangar.activeMech = action.mech;
      break;
    case "buy_mech": {
      if (!(MECH_LADDER as readonly string[]).includes(action.mech)) return fail("unknown");
      if (owned(action.mech)) return fail("already_owned");
      const i = MECH_LADDER.indexOf(action.mech);
      const prev = MECH_LADDER[i - 1];
      if (prev && !owned(prev)) return fail("ladder_order");
      if (!pay(MECH_PRICE[action.mech])) return fail("insufficient_commendations");
      const callsign = save.hangar.mechs[save.hangar.activeMech]?.schemes[0]?.callsign ?? "PILOT";
      save.hangar.mechs[action.mech] = newOwned(action.mech, callsign);
      break;
    }
    case "buy_plating": {
      const m = owned(action.mech);
      if (!m) return fail("not_owned");
      if (!whole(action.tons)) return fail("bad_amount");
      m.armorPlating += action.tons;
      if (!fits(action.mech)) return fail("over_tonnage");
      if (!pay(PLATING_PRICE_PER_TON * action.tons)) return fail("insufficient_commendations");
      break;
    }
    case "strip_plating": {
      const m = owned(action.mech);
      if (!m) return fail("not_owned");
      if (!whole(action.tons) || action.tons > m.armorPlating) return fail("bad_amount");
      m.armorPlating -= action.tons; // no refund
      break;
    }
    case "buy_weapon":
      if (!(action.weapon in WEAPONS)) return fail("unknown");
      if (!pay(WEAPON_PRICE[action.weapon])) return fail("insufficient_commendations");
      save.armory[action.weapon] = (save.armory[action.weapon] ?? 0) + 1;
      break;
    case "fit_weapon": {
      const m = owned(action.mech);
      if (!m) return fail("not_owned");
      if (
        !Number.isInteger(action.hardpoint) ||
        action.hardpoint < 0 ||
        action.hardpoint >= m.loadout.length
      )
        return fail("bad_hardpoint");
      const removed = m.loadout[action.hardpoint] ?? null;
      if (action.weapon) {
        if (!(action.weapon in WEAPONS)) return fail("unknown");
        const have = save.armory[action.weapon] ?? 0;
        if (have < 1) return fail("not_in_armory");
        save.armory[action.weapon] = have - 1;
      }
      if (removed) save.armory[removed] = (save.armory[removed] ?? 0) + 1;
      m.loadout[action.hardpoint] = action.weapon;
      for (const [k, v] of Object.entries(save.armory)) if (!v) delete save.armory[k as WeaponId];
      if (!fits(action.mech)) return fail("over_tonnage");
      break;
    }
    case "save_scheme": {
      const m = owned(action.mech);
      if (!m) return fail("not_owned");
      const scheme = { ...action.scheme, callsign: normalizeCallsign(action.scheme.callsign) };
      const err = validScheme(scheme, save);
      if (err) return fail(err);
      if (action.index === m.schemes.length) {
        if (m.schemes.length >= MAX_SCHEMES_PER_MECH) return fail("too_many_schemes");
        m.schemes.push(scheme);
      } else if (
        Number.isInteger(action.index) &&
        action.index >= 0 &&
        action.index < m.schemes.length
      ) {
        m.schemes[action.index] = scheme;
      } else return fail("bad_scheme");
      m.activeScheme = action.index;
      break;
    }
    case "delete_scheme": {
      const m = owned(action.mech);
      if (!m) return fail("not_owned");
      if (!(action.index >= 0 && action.index < m.schemes.length)) return fail("bad_scheme");
      if (m.schemes.length === 1) return fail("last_scheme");
      m.schemes.splice(action.index, 1);
      if (m.activeScheme >= m.schemes.length) m.activeScheme = m.schemes.length - 1;
      else if (m.activeScheme > action.index) m.activeScheme -= 1;
      break;
    }
    case "select_scheme": {
      const m = owned(action.mech);
      if (!m) return fail("not_owned");
      if (!(Number.isInteger(action.index) && action.index >= 0 && action.index < m.schemes.length))
        return fail("bad_scheme");
      m.activeScheme = action.index;
      break;
    }
    case "dev_grant":
      // Only the local dev server accepts this action (milestones.md › M3).
      if (!Number.isInteger(action.amount) || action.amount < 1 || action.amount > 10000)
        return fail("bad_amount");
      save.commendations += action.amount;
      break;
    default:
      return fail("unknown");
  }
  return { ok: true, save };
}

/** Structural check of a payload read from a pod (after its signature is verified). */
export function isSavePayload(p: unknown): p is SavePayload {
  const s = p as SavePayload;
  return (
    !!s &&
    typeof s.commendations === "number" &&
    !!s.hangar &&
    typeof s.hangar.activeMech === "string" &&
    !!s.hangar.mechs &&
    !!s.hangar.mechs[s.hangar.activeMech] &&
    typeof s.armory === "object" &&
    !!s.record &&
    (s.daily === undefined ||
      (typeof s.daily?.day === "string" && Array.isArray(s.daily.progress))) &&
    !!s.unlocks
  );
}
