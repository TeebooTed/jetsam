// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { createHmac } from "node:crypto";

/**
 * Daily Alley seeds (docs/game-plan.md › Scoring and leaderboards): one per UTC day, the same for
 * everyone, so everyone runs the same track and meets the same enemies. From a secret key, so
 * nobody can work out tomorrow's track. (The ISO week is kept for a weekly mode later.)
 */

export type RankedMode = "daily" | "weekly";

/** The day ("2026-11-27") or ISO week ("2026-W48") a time falls in, in UTC. */
export function periodFor(mode: RankedMode, at: Date): string {
  if (mode === "daily") return at.toISOString().slice(0, 10);
  // ISO week: the week containing Thursday decides the year.
  const d = new Date(Date.UTC(at.getUTCFullYear(), at.getUTCMonth(), at.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const year = d.getUTCFullYear();
  const week = Math.ceil(((d.getTime() - Date.UTC(year, 0, 1)) / 86_400_000 + 1) / 7);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

/** The seed for a mode and period, from the secret key. */
export function seedFor(secret: string, mode: RankedMode, period: string): number {
  return createHmac("sha256", secret)
    .update(`alleyrunner:${mode}:${period}`)
    .digest()
    .readUInt32BE(0);
}
