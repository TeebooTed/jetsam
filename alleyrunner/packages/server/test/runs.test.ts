// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { INPUT, TICK_HZ, newRun, step } from "@alleyrunner/shared";
import { Runs } from "../src/runs";

describe("runs on the server", () => {
  const make = () => {
    let t = 1000;
    const runs = new Runs(
      "test-key",
      () => t,
      () => new Date("2026-11-27T10:00:00Z"),
    );
    return { runs, wait: (ms: number) => (t += ms) };
  };

  it("everyone gets the same Daily Alley seed today, no upgrades; Endless gets a fresh one with yours", () => {
    const { runs } = make();
    const a = runs.start("daily", {}, { spring: 3, skate: 3, magnet: 3, whistle: 3 });
    const b = runs.start("daily", {});
    if (!("seed" in a) || !("seed" in b)) throw new Error("no start");
    expect(a.seed).toBe(b.seed);
    expect(a.period).toBe("2026-11-27");
    expect(a.upgrades).toEqual({ spring: 0, skate: 0, magnet: 0, whistle: 0 });
    const e = runs.start("endless", {}, { spring: 2, skate: 0, magnet: 0, whistle: 0 });
    if (!("seed" in e)) throw new Error("no start");
    expect(e.upgrades.spring).toBe(2);
  });

  it("inputs stamped on the server's clock replay to the device's run; a Daily run is ranked", () => {
    const { runs, wait } = make();
    const me = {};
    const s = runs.start("daily", me);
    if (!("seed" in s)) throw new Error("no start");
    const device = newRun(s.seed);
    // The device plays in real time, swiping left and right now and then; the server stamps each input.
    for (let i = 0; i < 20 * TICK_HZ && !device.over; i++) {
      const input =
        i % 90 === 30 ? INPUT.LEFT : i % 90 === 75 ? INPUT.RIGHT : i % 45 === 10 ? INPUT.JUMP : 0;
      if (input) runs.input(s.runId, device.tick, input, me);
      step(device, input);
      wait(1000 / TICK_HZ);
    }
    const r = runs.end(s.runId, device.tick, me)!;
    expect(r.ranked).toBe(true);
    expect(r.score).toBe(device.score);
    expect(r.distance).toBe(device.z);
    expect(runs.size).toBe(0);
  });

  it("a run sped up against the server's clock isn't ranked; others can't touch your run", () => {
    const { runs, wait } = make();
    const me = {};
    const s = runs.start("daily", me);
    if (!("seed" in s)) throw new Error("no start");
    expect(runs.input(s.runId, 0, INPUT.JUMP, {})).toEqual({ ok: false, error: "no_run" });
    wait(2000); // 2 s on the server's clock…
    const r = runs.end(s.runId, 30 * TICK_HZ, me)!; // …but the device claims 30 s
    expect(r).toMatchObject({ ranked: false, reason: "clock_ahead" });
  });

  it("Endless runs are checked but never ranked; closing the connection drops runs", () => {
    const { runs, wait } = make();
    const me = {};
    const s = runs.start("endless", me);
    if (!("seed" in s)) throw new Error("no start");
    wait(5000);
    expect(runs.end(s.runId, 5 * TICK_HZ, me)?.ranked).toBe(false);
    runs.start("daily", me);
    runs.dropOwner(me);
    expect(runs.size).toBe(0);
  });
});
