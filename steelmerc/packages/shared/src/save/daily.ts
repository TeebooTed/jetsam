// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  DAILY_COUNT,
  DAILY_POOL,
  LEVEL_BASE,
  LEVEL_STEP,
  PILOT_RANKS,
  PILOT_XP,
  type DailyDef,
  type DailyKind,
} from "../constants/daily";
import { nextRandom } from "../sim/rng";
import type { MatchResult } from "./results";
import type { SavePayload } from "./types";

/** The UTC day, e.g. "2026-12-23". Everyone's challenges change at midnight UTC. */
export function dayKey(now: Date): string {
  return now.toISOString().slice(0, 10);
}

/** The day's challenges: the same for every player, worked out from the date alone. */
export function dailyChallenges(day: string): DailyDef[] {
  let rng = 0;
  for (const ch of day) rng = (Math.imul(rng, 31) + ch.charCodeAt(0)) | 0;
  const pool = [...DAILY_POOL];
  const out: DailyDef[] = [];
  while (out.length < DAILY_COUNT && pool.length) {
    const [v, s] = nextRandom(rng);
    rng = s;
    const pick = pool[Math.floor(v * pool.length)]!;
    out.push(pick);
    for (let i = pool.length - 1; i >= 0; i--) if (pool[i]!.kind === pick.kind) pool.splice(i, 1);
  }
  return out;
}

/** Progress on the day's challenges, in order; zeros if the save's progress is from another day. */
export function dailyProgress(save: SavePayload, day: string): number[] {
  const list = dailyChallenges(day);
  const d = save.daily;
  return list.map((_, i) => (d?.day === day ? (d.progress[i] ?? 0) : 0));
}

/** Count a match toward the day's challenges and pay for those it finishes. Returns a new save. */
export function applyDaily(
  save: SavePayload,
  r: MatchResult,
  day: string,
): { save: SavePayload; completed: DailyDef[] } {
  const gain: Record<DailyKind, number> = {
    matches: 1,
    kills: r.kills,
    wins: r.won ? 1 : 0,
    survivals: r.survived ? 1 : 0,
    waves: r.mode === "survival" ? r.wavesCleared : 0,
  };
  const before = dailyProgress(save, day);
  const list = dailyChallenges(day);
  const progress = list.map((c, i) => Math.min(c.goal, before[i]! + gain[c.kind]));
  const completed = list.filter((c, i) => before[i]! < c.goal && progress[i]! >= c.goal);
  return {
    save: {
      ...save,
      commendations: save.commendations + completed.reduce((a, c) => a + c.reward, 0),
      daily: { day, progress },
    },
    completed,
  };
}

export interface PilotLevel {
  level: number;
  rank: string;
  /** Experience into this level, and what the level needs. */
  into: number;
  need: number;
}

export function pilotLevel(record: SavePayload["record"]): PilotLevel {
  let xp =
    record.matches * PILOT_XP.match + record.wins * PILOT_XP.win + record.kills * PILOT_XP.kill;
  let level = 1;
  let need = LEVEL_BASE;
  while (xp >= need) {
    xp -= need;
    level++;
    need = LEVEL_BASE + LEVEL_STEP * (level - 1);
  }
  const rank = [...PILOT_RANKS].reverse().find(([l]) => level >= l)![1];
  return { level, rank, into: xp, need };
}
