// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { step } from "../src";
import { DT, OPEN, find, input, mech, run, world } from "./helpers";

describe("step", () => {
  it("is pure: the input state is not modified", () => {
    const w0 = world([mech("p", OPEN.x, OPEN.z)]);
    const snapshot = JSON.stringify(w0);
    step(w0, { p: input(w0.mechs[0]!, { throttleAxis: 1, fire: [true, true, true] }) }, DT);
    expect(JSON.stringify(w0)).toBe(snapshot);
  });

  it("is deterministic for the same seed and inputs", () => {
    const play = () => {
      const p = mech("p", OPEN.x, OPEN.z);
      p.weapons[2]!.weapon = "scattergun";
      p.weapons[2]!.ammo = 40;
      let w = world([p, mech("d", OPEN.x, OPEN.z - 40, 0, "dummy")], 1234);
      w = run(w, 5, (w) => ({
        p: input(find(w, "p"), {
          throttleAxis: 0.3,
          legTurn: 0.2,
          fire: [true, true, true],
          aimPitch: -0.05,
        }),
      }));
      return JSON.stringify(w);
    };
    expect(play()).toBe(play());
  });
});
