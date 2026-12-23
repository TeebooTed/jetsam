// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  CORSAIR,
  CHAIN_FIRE_INTERVAL,
  WEAPONS,
  coneDirection,
  angleBetween,
  type MechState,
} from "../src";
import { DT, OPEN, find, input, mech, run, world } from "./helpers";

const fire1 = [true, false, false] as [boolean, boolean, boolean];
const fire2 = [false, true, false] as [boolean, boolean, boolean];

function shots(w: { events: { type: string }[] }): number {
  return w.events.filter((e) => e.type === "shot").length;
}

describe("default weapon groups", () => {
  it("energy → 1, ballistic → 2, missile → 3", () => {
    const m = mech();
    expect(m.weapons.map((w) => [w.weapon, w.group])).toEqual([
      ["pulse_laser", 0],
      ["pulse_laser", 0],
      ["autocannon", 1],
      ["missile_rack", 2],
    ]);
  });
});

describe("cooldowns", () => {
  it("a pulse laser fires once per 1.0 s while held", () => {
    const w = world([mech("p", OPEN.x, OPEN.z)]);
    let count = 0;
    run(
      w,
      3 - DT / 2,
      (w) => ({ p: input(find(w, "p"), { fire: fire1 }) }),
      (w) => (count += shots(w)),
    );
    expect(count).toBe(2 * 3); // two lasers × t = 0, 1, 2
  });

  it("an autocannon fires every 0.5 s", () => {
    const w = world([mech("p", OPEN.x, OPEN.z)]);
    let count = 0;
    run(
      w,
      2 - DT / 2,
      (w) => ({ p: input(find(w, "p"), { fire: fire2 }) }),
      (w) => (count += shots(w)),
    );
    expect(count).toBe(4);
  });

  it("cooldown counts down even when not firing", () => {
    let w = world([mech("p", OPEN.x, OPEN.z)]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { fire: fire2 }) }));
    const ac = () => find(w, "p").weapons[2]!;
    expect(ac().cooldown).toBeCloseTo(WEAPONS.autocannon.cooldown);
    w = run(w, 0.25, (w) => ({ p: input(find(w, "p")) }));
    expect(ac().cooldown).toBeCloseTo(0.25, 5);
  });
});

describe("ammo", () => {
  it("autocannon uses 1 shell per shot; missile rack 2 missiles per salvo", () => {
    let w = world([mech("p", OPEN.x, OPEN.z)]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { fire: [false, true, true] }) }));
    const m = find(w, "p");
    expect(m.weapons[2]!.ammo).toBe(119);
    expect(m.weapons[3]!.ammo).toBe(70);
    expect(w.projectiles.filter((p) => p.weapon === "missile_rack")).toHaveLength(2);
  });

  it("stops firing when empty; energy weapons need no ammo", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    p.weapons[2]!.ammo = 1;
    p.weapons[3]!.ammo = 1; // less than one salvo
    let w = world([p]);
    let count = 0;
    w = run(
      w,
      5,
      (w) => ({ p: input(find(w, "p"), { fire: [false, true, true] }) }),
      (w) => (count += shots(w)),
    );
    expect(count).toBe(1);
    expect(find(w, "p").weapons[2]!.ammo).toBe(0);
    expect(find(w, "p").weapons[3]!.ammo).toBe(1);
    expect(find(w, "p").weapons[0]!.ammo).toBeNull();
  });
});

describe("chain fire", () => {
  it("toggle switches the group to one weapon at a time", () => {
    let w = world([mech("p", OPEN.x, OPEN.z)]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { toggleChain: [true, false, false] }) }));
    expect(find(w, "p").groups[0]!.chain).toBe(true);
    const mounts: number[] = [];
    w = run(
      w,
      2,
      (w) => ({ p: input(find(w, "p"), { fire: fire1 }) }),
      (w) => w.events.forEach((e) => e.type === "shot" && mounts.push(e.mount)),
    );
    // Alternates left/right, never both on the same tick.
    expect(mounts.slice(0, 4)).toEqual([0, 1, 0, 1]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { toggleChain: [true, false, false] }) }));
    expect(find(w, "p").groups[0]!.chain).toBe(false);
  });

  it("waits at least the chain interval between weapons", () => {
    let w = world([mech("p", OPEN.x, OPEN.z)]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { toggleChain: [true, false, false] }) }));
    const times: number[] = [];
    run(
      w,
      1,
      (w) => ({ p: input(find(w, "p"), { fire: fire1 }) }),
      (w) => {
        if (shots(w) > 0) times.push(w.time);
      },
    );
    expect(times.length).toBeGreaterThanOrEqual(2);
    expect(times[1]! - times[0]!).toBeGreaterThanOrEqual(CHAIN_FIRE_INTERVAL - 1e-9);
  });
});

function withWeapon(m: MechState, slot: number, weapon: "beam_cannon" | "scattergun"): MechState {
  const w = m.weapons[slot]!;
  w.weapon = weapon;
  w.ammo = WEAPONS[weapon].ammo;
  return m;
}

describe("beam cannon", () => {
  it("charges 1.0 s, then fires (heat on fire), then 3.0 s cooldown", () => {
    const p = withWeapon(mech("p", OPEN.x, OPEN.z), 0, "beam_cannon");
    p.weapons[1]!.group = 1; // keep the other laser out of group 1
    let w = world([p]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { fire: fire1 }) }));
    expect(w.events.some((e) => e.type === "charge")).toBe(true);
    expect(find(w, "p").heat).toBe(0);
    let fireTime = -1;
    w = run(
      w,
      2,
      (w) => ({ p: input(find(w, "p")) }),
      (w) => {
        if (shots(w) > 0 && fireTime < 0) fireTime = w.time;
      },
    );
    expect(fireTime).toBeCloseTo(1.0 + DT, 2);
    const beam = find(w, "p").weapons[0]!;
    expect(beam.cooldown).toBeCloseTo(3.0 - (w.time - fireTime), 5);
  });

  it("loses its charge if the arm is destroyed mid-charge", () => {
    const p = withWeapon(mech("p", OPEN.x, OPEN.z), 0, "beam_cannon");
    let w = world([p]);
    w = run(w, DT, (w) => ({ p: input(find(w, "p"), { fire: fire1 }) }));
    find(w, "p").zones.left_arm.structure = 0;
    let count = 0;
    w = run(
      w,
      2,
      (w) => ({ p: input(find(w, "p")) }),
      (w) => (count += w.events.filter((e) => e.type === "shot" && e.mount === 0).length),
    );
    expect(count).toBe(0);
    expect(find(w, "p").weapons[0]!.charge).toBe(0);
  });
});

describe("scattergun", () => {
  it("fires 8 pellets of 1.5 within the cone and reaches only 150 m", () => {
    const p = withWeapon(mech("p", OPEN.x, OPEN.z), 2, "scattergun");
    const near = mech("d", OPEN.x, OPEN.z - 30, Math.PI, "dummy");
    let w = world([p, near]);
    w = run(w, 0.3, (w) => ({
      p: input(find(w, "p"), {
        aimPitch: Math.atan2(CORSAIR.zones.center_torso.center[1] - CORSAIR.eye[1], 29),
      }),
    }));
    w = run(w, DT, (w) => ({
      p: input(find(w, "p"), {
        aimPitch: Math.atan2(CORSAIR.zones.center_torso.center[1] - CORSAIR.eye[1], 29),
        fire: fire2,
      }),
    }));
    const pellets = w.events.filter((e) => e.type === "shot");
    expect(pellets).toHaveLength(8);
    const hits = w.events.filter((e) => e.type === "hit");
    expect(hits.length).toBeGreaterThan(4);
    for (const h of hits) if (h.type === "hit") expect(h.damage).toBe(1.5);
    for (const s of pellets) {
      if (s.type !== "shot") continue;
      expect(Math.hypot(s.to.x - OPEN.x, s.to.z - OPEN.z)).toBeLessThan(151);
    }
  });

  it("cone directions stay within the spread", () => {
    const axis = { x: 0, y: 0, z: -1 };
    for (let i = 0; i < 50; i++) {
      const d = coneDirection(axis, 0.07, (i * 0.37) % 1, (i * 0.61) % 1);
      expect(angleBetween(axis, d)).toBeLessThanOrEqual(0.07 + 1e-9);
    }
  });
});

describe("hitscan range", () => {
  it("a pulse laser can't hit beyond 400 m", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    let w = world([p, mech("d", OPEN.x, OPEN.z - 420, Math.PI, "dummy")]);
    w = run(w, 0.2, (w) => ({ p: input(find(w, "p"), { aimPitch: Math.atan2(-2.2, 419) }) }));
    w = run(w, DT, (w) => ({
      p: input(find(w, "p"), { aimPitch: Math.atan2(-2.2, 419), fire: fire1 }),
    }));
    expect(w.events.filter((e) => e.type === "hit")).toHaveLength(0);
  });
});
