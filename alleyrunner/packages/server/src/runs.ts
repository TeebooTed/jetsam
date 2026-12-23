// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { randomInt, randomUUID } from "node:crypto";
import {
  MAX_RUN_INPUTS,
  NO_UPGRADES,
  checkRun,
  type CheckedRun,
  type TimedInput,
  type Upgrades,
} from "@alleyrunner/shared";
import { periodFor, seedFor } from "./seeds";

/**
 * Runs in progress (the PopBlock way, docs/game-plan.md › Scoring and leaderboards): the server
 * deals the seed (the day's for the Daily Alley, a fresh one for Endless), stamps each input on
 * its own clock as it arrives, and replays the run when it ends. Memory only: a run is dropped
 * when it's checked, when its connection closes, or after RUN_IDLE_MS without an input.
 */

export const RUN_IDLE_MS = 10 * 60_000;
export const MAX_RUNS = 5000;
export type RunMode = "daily" | "endless";

interface Live {
  id: string;
  mode: RunMode;
  period: string;
  seed: number;
  upgrades: Upgrades;
  /** The server's clock (ms) when the run was dealt: tick 0. */
  t0: number;
  inputs: TimedInput[];
  lastSeen: number;
  owner: object;
}

export interface Started {
  runId: string;
  mode: RunMode;
  period: string;
  seed: number;
  /** Power-up upgrades this run uses (none in the Daily Alley: everyone the same). */
  upgrades: Upgrades;
}

export interface Finished extends CheckedRun {
  runId: string;
  mode: RunMode;
  period: string;
}

export class Runs {
  private runs = new Map<string, Live>();

  constructor(
    private secret: string,
    private clock: () => number = () => performance.now(),
    private today: () => Date = () => new Date(),
  ) {}

  get size(): number {
    return this.runs.size;
  }

  start(
    mode: RunMode,
    owner: object,
    upgrades: Upgrades = NO_UPGRADES,
  ): Started | { error: string } {
    this.sweep();
    if (this.runs.size >= MAX_RUNS) return { error: "busy" };
    const period = mode === "daily" ? periodFor("daily", this.today()) : "";
    const seed = mode === "daily" ? seedFor(this.secret, "daily", period) : randomInt(2 ** 32);
    // The Daily Alley ignores upgrades so everyone on the day's track has the same power-ups.
    const ups = mode === "daily" ? NO_UPGRADES : upgrades;
    const now = this.clock();
    const run: Live = {
      id: randomUUID(),
      mode,
      period,
      seed,
      upgrades: { ...ups },
      t0: now,
      inputs: [],
      lastSeen: now,
      owner,
    };
    this.runs.set(run.id, run);
    return { runId: run.id, mode, period, seed, upgrades: { ...ups } };
  }

  /** An input arrives: stamp it with the server's clock. */
  input(
    runId: string,
    tick: unknown,
    input: unknown,
    owner: object,
  ): { ok: true } | { ok: false; error: string } {
    const now = this.clock();
    const run = this.runs.get(runId);
    if (!run || run.owner !== owner) return { ok: false, error: "no_run" };
    if (!Number.isInteger(tick) || !Number.isInteger(input))
      return { ok: false, error: "bad_input" };
    if (run.inputs.length >= MAX_RUN_INPUTS) return { ok: false, error: "too_many_inputs" };
    run.inputs.push({ tick: tick as number, input: input as number, at: (now - run.t0) / 1000 });
    run.lastSeen = now;
    return { ok: true };
  }

  /** The run ends (out of hearts, or the player stopped): replay it and judge it. */
  end(runId: string, tick: unknown, owner: object): Finished | null {
    const now = this.clock();
    const run = this.runs.get(runId);
    if (!run || run.owner !== owner || !Number.isInteger(tick)) return null;
    this.runs.delete(run.id);
    const checked = checkRun(
      run.seed,
      run.inputs,
      { tick: tick as number, at: (now - run.t0) / 1000 },
      run.upgrades,
    );
    // Endless runs are checked the same way but never ranked on a leaderboard.
    return {
      ...checked,
      ranked: run.mode === "daily" && checked.ranked,
      runId: run.id,
      mode: run.mode,
      period: run.period,
    };
  }

  dropOwner(owner: object): void {
    for (const [id, r] of this.runs) if (r.owner === owner) this.runs.delete(id);
  }

  private sweep(): void {
    const now = this.clock();
    for (const [id, r] of this.runs) if (now - r.lastSeen > RUN_IDLE_MS) this.runs.delete(id);
  }
}
