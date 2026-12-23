// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { SAVE_DAILY_DAYS, SAVE_HISTORY, SPLIT_POINTS } from "./constants";
import { dailyUnlocked, UNLOCKS, type UnlockId } from "./unlocks";
import type { RunResult } from "./verify";
import type { ThemeId } from "./themes";

/**
 * PopBlock's save (the payload of `popblock/state.jsonld`, a signed jetsam:GameState): best
 * scores and personal best split times per mode, Daily Dash days played, and recent checked runs.
 * Only the game server changes it, and only from runs it checked itself (`applyRun`).
 */

export type SaveMode = "classic" | "daily" | "weekly";
export const SAVE_MODES: readonly SaveMode[] = ["classic", "daily", "weekly"];

export interface RunRecord {
  mode: SaveMode;
  /** The day or week (ranked modes); "" for Classic. */
  period: string;
  seed: number;
  score: number;
  splits: { points: number; ms: number }[];
  ranked: boolean;
  /** When the server finished checking it (ISO, seconds). */
  finishedAt: string;
}

export interface SavePayload {
  best: Record<SaveMode, number>;
  /** Personal best time (ms) to each split total, per mode. */
  bestSplits: Record<SaveMode, Record<string, number>>;
  dailyDays: string[];
  history: RunRecord[];
}

export function newSave(): SavePayload {
  return {
    best: { classic: 0, daily: 0, weekly: 0 },
    bestSplits: { classic: {}, daily: {}, weekly: {} },
    dailyDays: [],
    history: [],
  };
}

/** Shape check for a payload read from a pod (after its signature is verified). */
export function isSavePayload(p: unknown): p is SavePayload {
  if (!p || typeof p !== "object") return false;
  const s = p as SavePayload;
  const num = (v: unknown) => typeof v === "number" && Number.isFinite(v) && v >= 0;
  return (
    SAVE_MODES.every((m) => num(s.best?.[m])) &&
    SAVE_MODES.every(
      (m) =>
        s.bestSplits?.[m] &&
        typeof s.bestSplits[m] === "object" &&
        Object.values(s.bestSplits[m]).every(num),
    ) &&
    Array.isArray(s.dailyDays) &&
    s.dailyDays.every((d) => typeof d === "string") &&
    Array.isArray(s.history)
  );
}

export interface RunReport {
  newBest: boolean;
  /** Split totals this run set a personal best on. */
  fasterSplits: number[];
  /** Looks this run unlocked (including Tidepool from Daily Dash days). */
  unlocks: { id: UnlockId; look: ThemeId }[];
}

/**
 * Apply a run the server checked. Unranked ranked-mode runs (illegal moves, bots, bad times)
 * change nothing. Classic runs are checked too (server-dealt seed, server clock), just never
 * ranked on a leaderboard, so they count for best score, splits and unlocks.
 */
export function applyRun(
  save: SavePayload,
  mode: SaveMode,
  period: string,
  r: RunResult,
  finishedAt: string,
  held: ReadonlySet<ThemeId>,
): { save: SavePayload; report: RunReport } {
  const report: RunReport = { newBest: false, fasterSplits: [], unlocks: [] };
  const counts = r.ranked || (mode === "classic" && r.reason === undefined);
  if (!counts) return { save, report };
  const s: SavePayload = structuredClone(save);
  if (r.score > s.best[mode]) {
    s.best[mode] = r.score;
    report.newBest = true;
  }
  for (const sp of r.splits) {
    const k = String(sp.points);
    const old = s.bestSplits[mode][k];
    if (old === undefined || sp.ms < old) {
      s.bestSplits[mode][k] = sp.ms;
      report.fasterSplits.push(sp.points);
    }
  }
  if (mode === "daily" && !s.dailyDays.includes(period))
    s.dailyDays = [period, ...s.dailyDays].sort().reverse().slice(0, SAVE_DAILY_DAYS);
  const ids = new Set<UnlockId>(r.unlocks);
  if (dailyUnlocked(s.dailyDays)) ids.add("daily_7");
  for (const u of UNLOCKS)
    if (ids.has(u.id) && !held.has(u.look)) report.unlocks.push({ id: u.id, look: u.look });
  s.history = [
    {
      mode,
      period,
      seed: r.seed,
      score: r.score,
      splits: r.splits.filter((x) => (SPLIT_POINTS as readonly number[]).includes(x.points)),
      ranked: r.ranked,
      finishedAt,
    },
    ...s.history,
  ].slice(0, SAVE_HISTORY);
  return { save: s, report };
}
