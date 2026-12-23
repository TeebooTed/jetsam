// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { JUMP_FUEL_SECONDS, JUMP_RECHARGE_SECONDS } from "../src";
import { DT, OPEN, find, input, mech, run, world } from "./helpers";

describe("jump jets", () => {
  it("3 s of fuel clears a 15 m ledge from a standstill", () => {
    const w = world([mech("p", OPEN.x, OPEN.z)]);
    let peak = 0;
    run(
      w,
      6,
      (w) => ({ p: input(find(w, "p"), { jump: true }) }),
      (w) => (peak = Math.max(peak, find(w, "p").pos.y)),
    );
    expect(peak).toBeGreaterThan(15);
    expect(peak).toBeLessThan(25);
  });

  it("burns fuel only while jetting and never below zero", () => {
    let w = world([mech("p", OPEN.x, OPEN.z)]);
    w = run(w, 1, (w) => ({ p: input(find(w, "p"), { jump: true }) }));
    expect(find(w, "p").jumpFuel).toBeCloseTo(JUMP_FUEL_SECONDS - 1, 5);
    w = run(w, 3, (w) => ({ p: input(find(w, "p"), { jump: true }) }));
    expect(find(w, "p").jumpFuel).toBe(0);
    expect(find(w, "p").jetting).toBe(false);
  });

  it("doesn't recharge in the air; fully recharges in 6 s on the ground", () => {
    let w = world([mech("p", OPEN.x, OPEN.z)]);
    w = run(w, 3, (w) => ({ p: input(find(w, "p"), { jump: true }) }));
    expect(find(w, "p").jumpFuel).toBe(0);
    expect(find(w, "p").grounded).toBe(false);
    // Fall until landed.
    let airborneTicks = 0;
    while (!find(w, "p").grounded) {
      w = run(w, DT, (w) => ({ p: input(find(w, "p")) }));
      airborneTicks++;
      if (!find(w, "p").grounded) expect(find(w, "p").jumpFuel).toBe(0);
    }
    expect(airborneTicks).toBeGreaterThan(0);
    w = run(w, JUMP_RECHARGE_SECONDS / 2, (w) => ({ p: input(find(w, "p")) }));
    expect(find(w, "p").jumpFuel).toBeCloseTo(JUMP_FUEL_SECONDS / 2, 1);
    w = run(w, JUMP_RECHARGE_SECONDS / 2 + 0.1, (w) => ({ p: input(find(w, "p")) }));
    expect(find(w, "p").jumpFuel).toBe(JUMP_FUEL_SECONDS);
  });

  it("can land on top of a rock", () => {
    // Rock at (30, −90) radius 6, height 9. Start on top of it.
    const p = mech("p", 30, -90);
    p.pos.y = 9;
    let w = world([p]);
    w = run(w, 1, (w) => ({ p: input(find(w, "p")) }));
    expect(find(w, "p").pos.y).toBe(9);
    expect(find(w, "p").grounded).toBe(true);
  });

  it("can't jet while shut down", () => {
    const p = mech("p", OPEN.x, OPEN.z);
    p.shutdown = 3;
    let w = world([p]);
    w = run(w, 1, (w) => ({ p: input(find(w, "p"), { jump: true }) }));
    expect(find(w, "p").pos.y).toBe(0);
    expect(find(w, "p").jumpFuel).toBe(JUMP_FUEL_SECONDS);
  });
});
