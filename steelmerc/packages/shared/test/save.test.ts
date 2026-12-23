// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  MAX_SCHEMES_PER_MECH,
  applyHangarAction,
  checkCallsign,
  configWeight,
  isSavePayload,
  newSavePayload,
  suitConfigOf,
  type HangarAction,
  type SavePayload,
} from "../src";

function apply(save: SavePayload, ...actions: HangarAction[]): SavePayload {
  for (const a of actions) {
    const r = applyHangarAction(save, a);
    if (!r.ok) throw new Error(`${a.type}: ${r.error}`);
    save = r.save;
  }
  return save;
}
const err = (save: SavePayload, a: HangarAction) => {
  const r = applyHangarAction(save, a);
  return r.ok ? null : r.error;
};
const rich = () => apply(newSavePayload("RAGNAR"), { type: "dev_grant", amount: 5000 });

describe("new player", () => {
  it("owns only a Gull with its base loadout and no commendations", () => {
    const s = newSavePayload("RAGNAR");
    expect(Object.keys(s.hangar.mechs)).toEqual(["gull"]);
    expect(s.hangar.activeMech).toBe("gull");
    expect(s.commendations).toBe(0);
    expect(s.hangar.mechs.gull!.loadout).toEqual(["pulse_laser", "pulse_laser", "missile_rack"]);
    expect(s.hangar.mechs.gull!.schemes[0]!.callsign).toBe("RAGNAR");
    expect(isSavePayload(s)).toBe(true);
  });
});

describe("suit ladder", () => {
  it("buys the next suit in order and charges its price", () => {
    const s = apply(rich(), { type: "buy_mech", mech: "corsair" });
    expect(s.commendations).toBe(4600);
    expect(s.hangar.mechs.corsair!.loadout).toHaveLength(4);
    expect(s.hangar.mechs.gull).toBeDefined(); // keeps every suit
  });
  it("can't skip a rung, rebuy, or overspend", () => {
    expect(err(rich(), { type: "buy_mech", mech: "breakwater" })).toBe("ladder_order");
    expect(err(rich(), { type: "buy_mech", mech: "gull" })).toBe("already_owned");
    expect(err(newSavePayload(), { type: "buy_mech", mech: "corsair" })).toBe(
      "insufficient_commendations",
    );
  });
  it("selects only owned suits", () => {
    expect(err(rich(), { type: "select_mech", mech: "kraken" })).toBe("not_owned");
    expect(
      apply(rich(), { type: "buy_mech", mech: "corsair" }, { type: "select_mech", mech: "corsair" })
        .hangar.activeMech,
    ).toBe("corsair");
  });
});

describe("upgrades", () => {
  it("plating costs 15 per ton and respects max tonnage", () => {
    const s = apply(rich(), { type: "buy_plating", mech: "gull", tons: 7 });
    expect(s.commendations).toBe(5000 - 105);
    expect(configWeight(suitConfigOf(s, "gull"))).toBe(32);
    expect(err(s, { type: "buy_plating", mech: "gull", tons: 1 })).toBe("over_tonnage");
    expect(err(s, { type: "buy_plating", mech: "gull", tons: 0.5 })).toBe("bad_amount");
  });
  it("stripping plating frees tonnage without a refund", () => {
    const s = apply(
      rich(),
      { type: "buy_plating", mech: "gull", tons: 3 },
      { type: "strip_plating", mech: "gull", tons: 2 },
    );
    expect(s.hangar.mechs.gull!.armorPlating).toBe(1);
    expect(s.commendations).toBe(5000 - 45);
    expect(err(s, { type: "strip_plating", mech: "gull", tons: 2 })).toBe("bad_amount");
  });
  it("weapons are bought into the armory and fitted from it; the removed one goes back", () => {
    let s = apply(rich(), { type: "buy_weapon", weapon: "autocannon" });
    expect(s.armory.autocannon).toBe(1);
    expect(s.commendations).toBe(4950);
    s = apply(s, { type: "fit_weapon", mech: "gull", hardpoint: 1, weapon: "autocannon" });
    expect(s.hangar.mechs.gull!.loadout).toEqual(["pulse_laser", "autocannon", "missile_rack"]);
    expect(s.armory).toEqual({ pulse_laser: 1 });
    expect(err(s, { type: "fit_weapon", mech: "gull", hardpoint: 0, weapon: "autocannon" })).toBe(
      "not_in_armory",
    );
    s = apply(s, { type: "fit_weapon", mech: "gull", hardpoint: 2, weapon: null });
    expect(s.hangar.mechs.gull!.loadout[2]).toBeNull();
    expect(s.armory).toEqual({ pulse_laser: 1, missile_rack: 1 });
  });
  it("refits that break max tonnage are rejected whole", () => {
    let s = apply(
      rich(),
      { type: "buy_weapon", weapon: "beam_cannon" },
      { type: "buy_weapon", weapon: "beam_cannon" },
    );
    s = apply(s, { type: "fit_weapon", mech: "gull", hardpoint: 0, weapon: "beam_cannon" }); // 29 t
    const before = JSON.stringify(s);
    expect(err(s, { type: "fit_weapon", mech: "gull", hardpoint: 1, weapon: "beam_cannon" })).toBe(
      "over_tonnage",
    ); // 33 t
    expect(JSON.stringify(s)).toBe(before);
    expect(err(s, { type: "fit_weapon", mech: "gull", hardpoint: 9, weapon: null })).toBe(
      "bad_hardpoint",
    );
  });
});

describe("paint", () => {
  const scheme = {
    name: "Night",
    primary: "#101820",
    secondary: "#405060",
    accent: "#F0A030",
    pattern: "camo" as const,
    callsign: "ragnar",
    emblem: "anchor" as const,
  };
  it("saves up to 5 schemes per suit, uppercasing the callsign, and selects the new one", () => {
    let s = apply(rich(), { type: "save_scheme", mech: "gull", index: 1, scheme });
    expect(s.hangar.mechs.gull!.schemes[1]!.callsign).toBe("RAGNAR");
    expect(s.hangar.mechs.gull!.activeScheme).toBe(1);
    for (let i = 2; i < MAX_SCHEMES_PER_MECH; i++)
      s = apply(s, { type: "save_scheme", mech: "gull", index: i, scheme });
    expect(err(s, { type: "save_scheme", mech: "gull", index: MAX_SCHEMES_PER_MECH, scheme })).toBe(
      "too_many_schemes",
    );
  });
  it("rejects bad colors, patterns, emblems and callsigns", () => {
    const s = rich();
    expect(
      err(s, {
        type: "save_scheme",
        mech: "gull",
        index: 0,
        scheme: { ...scheme, primary: "red" },
      }),
    ).toBe("bad_scheme");
    expect(
      err(s, {
        type: "save_scheme",
        mech: "gull",
        index: 0,
        scheme: { ...scheme, pattern: "plaid" as never },
      }),
    ).toBe("bad_scheme");
    expect(
      err(s, {
        type: "save_scheme",
        mech: "gull",
        index: 0,
        scheme: { ...scheme, emblem: "skull" as never },
      }),
    ).toBe("bad_scheme");
    expect(
      err(s, {
        type: "save_scheme",
        mech: "gull",
        index: 0,
        scheme: { ...scheme, callsign: "THIRTEENCHARS" },
      }),
    ).toBe("callsign_too_long");
    expect(
      err(s, {
        type: "save_scheme",
        mech: "gull",
        index: 0,
        scheme: { ...scheme, callsign: "   " },
      }),
    ).toBe("callsign_empty");
  });
  it("deletes a scheme but never the last one", () => {
    let s = apply(rich(), { type: "save_scheme", mech: "gull", index: 1, scheme });
    s = apply(s, { type: "delete_scheme", mech: "gull", index: 0 });
    expect(s.hangar.mechs.gull!.schemes).toHaveLength(1);
    expect(s.hangar.mechs.gull!.activeScheme).toBe(0);
    expect(err(s, { type: "delete_scheme", mech: "gull", index: 0 })).toBe("last_scheme");
  });
});

describe("callsign filter", () => {
  it("allows ordinary callsigns", () => {
    for (const c of [
      "RAGNAR",
      "Sea Wolf",
      "K-7",
      "IRON.TIDE",
      "ESSEX",
      "CUMULUS",
      "ANALYST",
      "SPICE",
      "COCKPIT",
      "ASSASSIN",
      "GRAPESHOT",
    ])
      expect(checkCallsign(c), c).toBeNull();
  });
  it("blocks offensive words, including look-alike spellings", () => {
    for (const c of [
      "SH1T",
      "f u c k",
      "FUUUCK",
      "NAZI",
      "B1TCH",
      "S E X",
      "MOBY DICK",
      "BIG.ASS",
      "C0CK",
    ])
      expect(checkCallsign(c), c).toBe("offensive");
  });
  it("limits length and characters", () => {
    expect(checkCallsign("ABCDEFGHIJKLM")).toBe("too_long");
    expect(checkCallsign("RAG<NAR>")).toBe("bad_characters");
  });
});

describe("dev grant", () => {
  it("adds whole commendations up to a cap", () => {
    expect(rich().commendations).toBe(5000);
    expect(err(newSavePayload(), { type: "dev_grant", amount: -5 })).toBe("bad_amount");
    expect(err(newSavePayload(), { type: "dev_grant", amount: 1e6 })).toBe("bad_amount");
  });
});
