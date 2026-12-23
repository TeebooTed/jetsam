// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  NET_TICK_RATE,
  applyMechRow,
  applyZoneRow,
  createFfaWorld,
  createMech,
  mechRow,
  packInput,
  predictMotion,
  step,
  unpackInput,
  zoneRow,
  encodeEvents,
  decodeEvents,
  ownState,
  applyOwnState,
  projRow,
  idleInput,
} from "../src";
import { pack } from "msgpackr";
import { find, input, mech, OPEN, world } from "./helpers";

describe("snapshot rows", () => {
  it("round-trip a mech within quantization", () => {
    const a = mech("a", 123.456, -78.9, 1.2345);
    a.pos.y = 3.21;
    a.torsoTwist = -0.7;
    a.speed = 17.3;
    a.heat = 55.55;
    a.grounded = false;
    a.jetting = true;
    a.shutdown = 2;
    const b = mech("b");
    applyMechRow(b, mechRow(0, a));
    expect(b.pos.x).toBeCloseTo(123.5, 1);
    expect(b.legYaw).toBeCloseTo(1.2345, 2);
    expect(b.torsoTwist).toBeCloseTo(-0.7, 3);
    expect(b.jetting).toBe(true);
    expect(b.grounded).toBe(false);
    expect(b.shutdown).toBeGreaterThan(0);
    a.zones.left_arm.armor = 3.3;
    applyZoneRow(b, zoneRow(0, a));
    expect(b.zones.left_arm.armor).toBeCloseTo(3.3, 1);
  });

  it("inputs pack and unpack; junk is rejected and ranges are clamped", () => {
    const f = {
      ...idleInput(mech()),
      throttleAxis: 1,
      legTurn: -0.5,
      aimYaw: 1.2345,
      aimPitch: 0.2,
      fire: [true, false, true] as [boolean, boolean, boolean],
      jump: true,
      override: true,
    };
    const u = unpackInput(packInput(7, f))!;
    expect(u.seq).toBe(7);
    expect(u.frame.fire).toEqual([true, false, true]);
    expect(u.frame.jump && u.frame.override).toBe(true);
    expect(u.frame.aimYaw).toBeCloseTo(1.2345, 4);
    expect(unpackInput("nope")).toBeNull();
    expect(unpackInput([1, 2, 3])).toBeNull();
    expect(unpackInput([1, 99, 99, 0, 99, 0])!.frame).toMatchObject({
      throttleAxis: 1,
      legTurn: 1,
      aimPitch: Math.PI / 2,
    });
  });

  it("events and own state round-trip", () => {
    const ids = ["a", "b"];
    const idx = (id: string | null) => ids.indexOf(id ?? "");
    const idOf = (i: number) => ids[i] ?? null;
    const evs = decodeEvents(
      encodeEvents(
        [
          {
            type: "hit",
            mechId: "b",
            zone: "left_arm",
            point: { x: 1.23, y: 4.5, z: -6 },
            damage: 5,
            weapon: "pulse_laser",
            by: "a",
          },
          { type: "mech_destroyed", mechId: "b", killerId: "a" },
          {
            type: "shot",
            mechId: "a",
            weapon: "missile_rack",
            mount: 3,
            from: { x: 0, y: 0, z: 0 },
            to: { x: 10, y: 2, z: 3 },
          },
          { type: "match_end" },
        ],
        idx,
      ),
      idOf,
    );
    expect(evs[0]).toEqual({
      type: "hit",
      mechId: "b",
      zone: "left_arm",
      point: { x: 1.2, y: 4.5, z: -6 },
      damage: 5,
      weapon: "pulse_laser",
      by: "a",
    });
    expect(evs[1]).toEqual({ type: "mech_destroyed", mechId: "b", killerId: "a" });
    expect(evs[2]).toMatchObject({
      type: "shot",
      mechId: "a",
      weapon: "missile_rack",
      mount: 3,
      to: { x: 10, y: 2, z: 3 },
    });
    expect(evs[3]).toEqual({ type: "match_end" });

    const a = mech("a");
    a.heat = 33.3;
    a.weapons[2]!.cooldown = 0.25;
    a.weapons[2]!.ammo = 77;
    a.groups[1]!.chain = true;
    a.lock = { targetId: "b", time: 1.2, locked: false };
    const b = mech("a");
    expect(applyOwnState(b, ownState(a, 42, idx), idOf)).toBe(42);
    expect(b.heat).toBeCloseTo(33.3, 1);
    expect(b.weapons[2]).toMatchObject({ cooldown: 0.25, ammo: 77 });
    expect(b.weapons[0]!.ammo).toBeNull();
    expect(b.groups[1]!.chain).toBe(true);
    expect(b.lock).toEqual({ targetId: "b", time: 1.2, locked: false });
  });

  it("stay under 20 KB/s per client in a busy 12-mech match", () => {
    let w = createFfaWorld({ mapId: "tide_flats", seed: 5, player: null, cpuCount: 12 });
    let bytes = 0;
    let snaps = 0;
    const prevZones = new Map<string, string>();
    for (let t = 0; t < 60 * NET_TICK_RATE; t++) {
      w = step(w, {}, 1 / NET_TICK_RATE);
      if (t < 20 * NET_TICK_RATE) continue; // let the fight start
      const z = w.mechs
        .map((m, i) => zoneRow(i, m))
        .filter((r, i) => {
          const k = JSON.stringify(r);
          const changed = prevZones.get(w.mechs[i]!.id) !== k;
          prevZones.set(w.mechs[i]!.id, k);
          return changed;
        });
      const ids = w.mechs.map((m) => m.id);
      const idx = (id: string | null) => ids.indexOf(id ?? "");
      const snap = {
        t: w.tick,
        c: 0,
        m: w.mechs.map((m, i) => mechRow(i, m)),
        z,
        p: w.projectiles.map(projRow),
        e: encodeEvents(w.events, idx),
      };
      // Wire format is msgpack (Colyseus); plus this player's own-state message.
      bytes += pack(snap).length + pack(ownState(w.mechs[0]!, w.tick, idx)).length + 8;
      snaps++;
    }
    const perSecond = (bytes / snaps) * NET_TICK_RATE;
    expect(perSecond).toBeLessThan(20_000);
    expect(perSecond).toBeGreaterThan(1000); // sanity: the measurement saw real traffic
  });
});

describe("prediction", () => {
  it("predictMotion matches the server step for a lone mech", () => {
    const dt = 1 / NET_TICK_RATE;
    let server = world([mech("p", OPEN.x, OPEN.z)]);
    let predicted = find(server, "p");
    for (let i = 0; i < 80; i++) {
      const f = input(find(server, "p"), {
        throttleAxis: 1,
        legTurn: i < 40 ? 0.5 : -0.3,
        aimYaw: 0.4,
        jump: i > 20 && i < 40,
      });
      server = step(server, { p: f }, dt);
      predicted = predictMotion(predicted, f, dt, "tide_flats");
    }
    const s = find(server, "p");
    expect(predicted.pos.x).toBeCloseTo(s.pos.x, 6);
    expect(predicted.pos.y).toBeCloseTo(s.pos.y, 6);
    expect(predicted.pos.z).toBeCloseTo(s.pos.z, 6);
    expect(predicted.legYaw).toBeCloseTo(s.legYaw, 9);
    expect(predicted.torsoTwist).toBeCloseTo(s.torsoTwist, 9);
    expect(predicted.jumpFuel).toBeCloseTo(s.jumpFuel, 9);
  });

  it("doesn't mutate its input", () => {
    const a = createMech({ id: "a", defId: "gull", name: "a", kind: "player", x: 0, z: 0, yaw: 0 });
    const before = JSON.stringify(a);
    predictMotion(a, { ...idleInput(a), throttleAxis: 1 }, 0.05, "tide_flats");
    expect(JSON.stringify(a)).toBe(before);
  });
});
