// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { ResultDoc } from "@alleyrunner/jetsam";

/**
 * The leaderboard's ranking (docs/game-plan.md › Scoring and the leaderboard): Daily Alley boards
 * for the farthest distance and the highest score on that day's track. One entry per player per
 * day (their published best). Ties go to whoever set it first. Pure: the service feeds it the
 * entries it has verified.
 */

export type BoardId = "distance" | "score";
export const BOARDS: readonly BoardId[] = ["distance", "score"];

export interface Entry {
  /** Where the signed result lives (the player's public folder). */
  url: string;
  subject: string;
  displayName: string;
  mode: "daily";
  period: string;
  score: number;
  distance: number;
  finishedAt: string;
  /** When the service last confirmed it is still published (ms since epoch). */
  checkedAt: number;
}

export interface Row {
  rank: number;
  subject: string;
  displayName: string;
  value: number;
  finishedAt: string;
}

export function entryFromDoc(url: string, doc: ResultDoc, now: number): Entry {
  return {
    url,
    subject: doc.subject,
    displayName: String(doc.displayName ?? "Player").slice(0, 24),
    mode: "daily",
    period: doc.period,
    score: doc.score,
    distance: doc.distance,
    finishedAt: doc.finishedAt,
    checkedAt: now,
  };
}

/** A result counts only from the player's own pod, in its public Alley Runner folder. */
export function urlMatchesSubject(url: string, subject: string): boolean {
  try {
    const u = new URL(url);
    const s = new URL(subject);
    return (
      u.origin === s.origin && u.pathname.includes("/public/alleyrunner/") && !u.search && !u.hash
    );
  } catch {
    return false;
  }
}

export function rank(
  entries: Iterable<Entry>,
  q: { period: string; board: BoardId; friends?: ReadonlySet<string>; limit?: number },
): Row[] {
  const rows: Omit<Row, "rank">[] = [];
  for (const e of entries) {
    if (e.period !== q.period) continue;
    if (q.friends && !q.friends.has(e.subject)) continue;
    const value = q.board === "score" ? e.score : e.distance;
    rows.push({ subject: e.subject, displayName: e.displayName, value, finishedAt: e.finishedAt });
  }
  rows.sort(
    (a, b) =>
      b.value - a.value || (a.finishedAt < b.finishedAt ? -1 : a.finishedAt > b.finishedAt ? 1 : 0),
  );
  return rows.slice(0, q.limit ?? 100).map((r, i) => ({ ...r, rank: i + 1 }));
}
