// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  CLOCK_AHEAD_S,
  CLOCK_BEHIND_S,
  CLOCK_BEHIND_SHARE,
  HUMAN_MIN_GAP_TICKS,
  MAX_FAST_INPUTS,
  MAX_RUN_INPUTS,
  MAX_RUN_TICKS,
  TICK_HZ,
} from "./constants";
import { INPUT, NO_UPGRADES, newRun, step, type InputRecord, type Upgrades } from "./run";

/**
 * Checking a run (docs/game-plan.md › Scoring and leaderboards, as PopBlock does it): the device
 * sends its inputs as it plays (each with the run's tick); the server stamps each one on its own
 * clock as it arrives, then replays the whole run from its seed with the shared simulation. The
 * score is the replay's, never the device's. A run isn't ranked if:
 * - an input arrives before its tick could have happened (a sped-up clock), or the run's clock
 *   falls far behind the server's (a slowed-down game, for easy reactions);
 * - inputs come faster than a human can swipe (a bot);
 * - the inputs don't make a valid run (out of order, too many).
 */

export interface TimedInput extends InputRecord {
  /** Seconds since the run started, on the server's clock, when the input arrived. */
  at: number;
}

export type NotRankedReason = "bad_inputs" | "clock_ahead" | "clock_behind" | "too_fast";

export interface CheckedRun {
  seed: number;
  distance: number;
  score: number;
  caps: number;
  defeated: { rat: number; thug: number; mugger: number };
  ticks: number;
  /** The run ended (out of hearts) rather than being stopped. */
  over: boolean;
  /** Highest multiplier reached, and whether a mugger was beaten (for achievements). */
  maxMultiplier: number;
  ranked: boolean;
  reason?: NotRankedReason;
}

/** Replay a run and judge whether it can be ranked. `endTick` and `endAt` come from the end message. */
export function checkRun(
  seed: number,
  inputs: readonly TimedInput[],
  end: { tick: number; at: number },
  upgrades: Upgrades = NO_UPGRADES,
): CheckedRun {
  let reason: NotRankedReason | undefined;
  const okShape =
    inputs.length <= MAX_RUN_INPUTS &&
    end.tick >= 0 &&
    end.tick <= MAX_RUN_TICKS &&
    inputs.every(
      (x, i) =>
        Number.isInteger(x.tick) &&
        Number.isInteger(x.input) &&
        x.input > 0 &&
        x.input < 32 &&
        x.tick >= 0 &&
        x.tick <= end.tick &&
        (i === 0 || x.tick >= inputs[i - 1]!.tick),
    );
  if (!okShape) reason = "bad_inputs";

  // The run's clock against the server's.
  const stamps = [...inputs.map((x) => ({ tick: x.tick, at: x.at })), end];
  for (const st of stamps) {
    const runT = st.tick / TICK_HZ;
    if (runT > st.at + CLOCK_AHEAD_S) reason ??= "clock_ahead";
    if (runT < st.at - CLOCK_BEHIND_S - CLOCK_BEHIND_SHARE * st.at) reason ??= "clock_behind";
  }

  // Faster than a human can swipe (strike taps can come quicker; lane, jump and slide can't).
  let fast = 0;
  let last = -1e9;
  for (const x of inputs) {
    if (!(x.input & (INPUT.LEFT | INPUT.RIGHT | INPUT.JUMP | INPUT.SLIDE))) continue;
    if (x.tick - last < HUMAN_MIN_GAP_TICKS) fast++;
    last = x.tick;
  }
  if (fast > MAX_FAST_INPUTS) reason ??= "too_fast";

  // The replay: the server's score.
  const run = newRun(seed, upgrades);
  let maxMultiplier = 1;
  let i = 0;
  const limit = okShape ? end.tick : 0;
  while (!run.over && run.tick < limit) {
    let input = 0;
    while (i < inputs.length && inputs[i]!.tick === run.tick) input |= inputs[i++]!.input;
    step(run, input);
    if (run.multiplier > maxMultiplier) maxMultiplier = run.multiplier;
  }
  return {
    seed,
    distance: run.z,
    score: run.score,
    caps: run.caps,
    defeated: { ...run.defeated },
    ticks: run.tick,
    over: run.over,
    maxMultiplier,
    ranked: reason === undefined,
    reason,
  };
}
