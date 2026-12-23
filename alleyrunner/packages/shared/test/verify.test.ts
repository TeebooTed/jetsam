// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { INPUT, TICK_HZ, checkRun, newRun, step, type TimedInput } from "../src";
import { autopilot } from "./run.test";

/** Play a run with the autopilot for `seconds`, stamping each input at the moment it's made. */
function play(
  seed: number,
  seconds: number,
  lag = 0.08,
): { inputs: TimedInput[]; end: { tick: number; at: number }; score: number; distance: number } {
  const run = newRun(seed);
  const inputs: TimedInput[] = [];
  let lastSwipe = -1e9;
  while (!run.over && run.tick < seconds * TICK_HZ) {
    // Human-paced: at most one swipe per 100 ms (strike taps can be quicker).
    let input = autopilot(run);
    if (input & ~INPUT.STRIKE) {
      if (run.tick - lastSwipe < 6) input &= INPUT.STRIKE;
      else lastSwipe = run.tick;
    }
    if (input) inputs.push({ tick: run.tick, input, at: run.tick / TICK_HZ + lag });
    step(run, input);
  }
  return {
    inputs,
    end: { tick: run.tick, at: run.tick / TICK_HZ + lag },
    score: run.score,
    distance: run.z,
  };
}

describe("checking a run on the server", () => {
  it("a fair run replays to the device's score and is ranked", () => {
    const g = play(20261127, 40);
    const r = checkRun(20261127, g.inputs, g.end);
    expect(r.ranked).toBe(true);
    expect(r.score).toBe(g.score);
    expect(r.distance).toBe(g.distance);
  });

  it("the server's replay decides the score: a different seed gives a different run", () => {
    const g = play(1, 30);
    expect(checkRun(2, g.inputs, g.end).score).not.toBe(g.score);
  });

  it("a sped-up clock (inputs ahead of real time) isn't ranked", () => {
    const g = play(3, 30);
    const fast = g.inputs.map((x) => ({ ...x, at: x.at * 0.6 }));
    expect(checkRun(3, fast, { ...g.end, at: g.end.at * 0.6 })).toMatchObject({
      ranked: false,
      reason: "clock_ahead",
    });
  });

  it("a slowed-down game (far behind the server's clock) isn't ranked", () => {
    const g = play(4, 60);
    const slow = g.inputs.map((x) => ({ ...x, at: x.at * 1.5 }));
    expect(checkRun(4, slow, { ...g.end, at: g.end.at * 1.5 })).toMatchObject({
      ranked: false,
      reason: "clock_behind",
    });
  });

  it("network jitter is fine", () => {
    const g = play(5, 40);
    const jitter = g.inputs.map((x, i) => ({ ...x, at: x.at + ((i * 37) % 11) / 20 }));
    expect(checkRun(5, jitter, g.end).ranked).toBe(true);
  });

  it("swipes faster than a human can make aren't ranked; quick strike taps are fine", () => {
    const g = play(6, 20);
    const bot = Array.from({ length: 30 }, (_, i) => ({
      tick: 100 + i * 2,
      input: i % 2 ? INPUT.LEFT : INPUT.RIGHT,
      at: (100 + i * 2) / TICK_HZ,
    }));
    expect(checkRun(6, bot, g.end)).toMatchObject({ ranked: false, reason: "too_fast" });
    const taps = Array.from({ length: 30 }, (_, i) => ({
      tick: 100 + i * 2,
      input: INPUT.STRIKE,
      at: (100 + i * 2) / TICK_HZ,
    }));
    expect(checkRun(6, taps, g.end).ranked).toBe(true);
  });

  it("the look-ahead autopilot itself (pressing every tick) is caught as a bot", () => {
    const run = newRun(9);
    const inputs: TimedInput[] = [];
    while (!run.over && run.tick < 30 * TICK_HZ) {
      const input = autopilot(run);
      if (input) inputs.push({ tick: run.tick, input, at: run.tick / TICK_HZ });
      step(run, input);
    }
    expect(checkRun(9, inputs, { tick: run.tick, at: run.tick / TICK_HZ }).reason).toBe("too_fast");
  });

  it("garbled inputs aren't ranked", () => {
    const g = play(7, 10);
    expect(checkRun(7, [{ tick: 50, input: 99, at: 1 }], g.end).reason).toBe("bad_inputs");
    expect(
      checkRun(
        7,
        [
          { tick: 50, input: 1, at: 1 },
          { tick: 40, input: 2, at: 1 },
        ],
        g.end,
      ).reason,
    ).toBe("bad_inputs");
  });
});
