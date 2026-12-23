// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  CORSAIR,
  FFA_DURATION,
  RESPAWN_DELAY,
  TIDE_FLATS,
  applyDamage,
  baseConfig,
  createFfaWorld,
  createMatchState,
  createWorld,
  rayCylinder,
  standings,
  step,
  type SimEvent,
} from "../src";
import { DT, OPEN, find, input, mech, run, world } from "./helpers";

describe("kill credit", () => {
  it("the last mech to deal damage gets the kill", () => {
    const victim = mech("v");
    const events: SimEvent[] = [];
    applyDamage(victim, "center_torso", 30, events, "a");
    applyDamage(victim, "center_torso", 30, events, "b");
    expect(events.find((e) => e.type === "mech_destroyed")).toEqual({
      type: "mech_destroyed",
      mechId: "v",
      killerId: "b",
    });
  });

  it("shots and missiles carry their owner", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    let w = world([p, mech("d", OPEN.x, OPEN.z - 100, Math.PI, "dummy")]);
    const pitch = Math.atan2(CORSAIR.zones.center_torso.center[1] - CORSAIR.eye[1], 99);
    w = run(w, 0.3, (w) => ({ p: input(find(w, "p"), { aimPitch: pitch }) }));
    w = run(w, DT, (w) => ({
      p: input(find(w, "p"), { aimPitch: pitch, fire: [true, false, false] }),
    }));
    expect(find(w, "d").lastHitBy).toBe("p");
  });
});

describe("free-for-all rules", () => {
  function twoMechMatch() {
    const a = mech("a", OPEN.x, OPEN.z);
    const b = mech("b", OPEN.x, OPEN.z - 100, Math.PI);
    return createWorld({
      mapId: "tide_flats",
      seed: 3,
      mechs: [a, b],
      match: createMatchState("ffa", ["a", "b"]),
    });
  }

  it("counts kills and deaths, then respawns the victim after 5 s", () => {
    let w = twoMechMatch();
    // One laser hit to the head finishes b.
    find(w, "b").zones.head.structure = 0.01;
    find(w, "b").zones.head.armor = 0;
    const pitch = Math.atan2(CORSAIR.zones.head.center[1] - CORSAIR.eye[1], 99);
    let sawRespawn = 0;
    w = run(w, 0.4, (w) => ({ a: input(find(w, "a"), { aimPitch: pitch }) }));
    w = run(w, DT * 2, (w) => ({
      a: input(find(w, "a"), { aimPitch: pitch, fire: [true, false, false] }),
    }));
    expect(find(w, "b").destroyed).toBe(true);
    expect(w.match!.scores.a).toEqual({ kills: 1, deaths: 0 });
    expect(w.match!.scores.b).toEqual({ kills: 0, deaths: 1 });
    expect(w.match!.respawnIn.b).toBeLessThan(RESPAWN_DELAY);
    expect(w.match!.respawnIn.b).toBeGreaterThan(RESPAWN_DELAY - 3 * DT);
    w = run(
      w,
      RESPAWN_DELAY,
      () => ({}),
      (w) => (sawRespawn += w.events.filter((e) => e.type === "respawn").length),
    );
    expect(sawRespawn).toBe(1);
    const b = find(w, "b");
    expect(b.destroyed).toBe(false);
    expect(b.zones.head.structure).toBeGreaterThan(0);
    expect(TIDE_FLATS.spawns.some((s) => s.x === b.pos.x && s.z === b.pos.z)).toBe(true);
  });

  it("a self-inflicted death (override burn) counts a death but no kill", () => {
    let w = twoMechMatch();
    const a = find(w, "a");
    a.zones.center_torso.structure = 0.01;
    a.zones.center_torso.armor = 0;
    a.heat = 100;
    w = run(w, DT * 3, (w) => ({ a: input(find(w, "a"), { override: true }) }));
    expect(find(w, "a").destroyed).toBe(true);
    expect(w.match!.scores.a).toEqual({ kills: 0, deaths: 1 });
  });

  it("ends when the clock runs out and freezes the world", () => {
    let w = twoMechMatch();
    w.match!.timeLeft = 0.05;
    let ended = 0;
    w = run(
      w,
      0.1,
      (w) => ({ a: input(find(w, "a"), { throttleAxis: 1 }) }),
      (w) => (ended += w.events.filter((e) => e.type === "match_end").length),
    );
    expect(ended).toBe(1);
    expect(w.match!.ended).toBe(true);
    const frozen = JSON.stringify(w.mechs);
    w = step(w, { a: input(find(w, "a"), { throttleAxis: 1 }) }, DT);
    expect(JSON.stringify(w.mechs)).toBe(frozen);
  });

  it("standings: most kills, then fewest deaths", () => {
    const m = createMatchState("ffa", ["a", "b", "c"]);
    m.scores.a = { kills: 2, deaths: 3 };
    m.scores.b = { kills: 2, deaths: 1 };
    m.scores.c = { kills: 5, deaths: 9 };
    expect(standings(m).map((s) => s.id)).toEqual(["c", "b", "a"]);
  });
});

describe("free-for-all setup", () => {
  it("seats the player plus 11 Recruit CPUs on ladder suits, 10 minutes on the clock", () => {
    const w = createFfaWorld({
      mapId: "tide_flats",
      seed: 9,
      player: { id: "you", name: "You", config: baseConfig("gull") },
      cpuCount: 11,
    });
    expect(w.mechs).toHaveLength(12);
    expect(w.mechs.filter((m) => m.kind === "cpu")).toHaveLength(11);
    expect(Object.keys(w.cpu)).toHaveLength(11);
    expect(new Set(w.mechs.map((m) => m.name)).size).toBe(12);
    expect(w.match!.timeLeft).toBe(FFA_DURATION);
    expect(find(w, "you").defId).toBe("gull");
  });

  it("spawn points are on the map and clear of rocks", () => {
    expect(TIDE_FLATS.spawns).toHaveLength(12);
    for (const s of TIDE_FLATS.spawns) {
      expect(Math.abs(s.x)).toBeLessThan(TIDE_FLATS.size / 2 - 10);
      expect(Math.abs(s.z)).toBeLessThan(TIDE_FLATS.size / 2 - 10);
      for (const r of TIDE_FLATS.rocks)
        expect(Math.hypot(s.x - r.x, s.z - r.z)).toBeGreaterThan(r.radius + 5);
    }
    void rayCylinder;
  });
});

describe("match length", () => {
  it("createFfaWorld honors a custom duration", () => {
    const w = createFfaWorld({
      mapId: "tide_flats",
      seed: 1,
      player: null,
      cpuCount: 2,
      duration: 30,
    });
    expect(w.match!.timeLeft).toBe(30);
    expect(w.match!.duration).toBe(30);
  });
});
