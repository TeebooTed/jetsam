// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { SPLIT_POINTS } from "@popblock/shared";
import type { ResultDoc } from "@popblock/jetsam";

/**
 * The leaderboard's ranking (docs/game-plan.md › Modes and the leaderboard): for Daily Dash and
 * Weekly Gauntlet, the fastest time to 1,000, 5,000, 10,000 and 25,000 points, and the best final
 * score. One entry per player per day or week (their published best). Ties go to whoever set the
 * time first. Pure: the service feeds it the entries it has verified.
 */

export type BoardId = "t1000" | "t5000" | "t10000" | "t25000" | "score";
export const BOARDS: readonly BoardId[] = [...SPLIT_POINTS.map((p) => `t${p}` as BoardId), "score"];

export interface Entry {
  /** Where the signed result lives (the player's public folder). */
  url: string;
  subject: string;
  displayName: string;
  mode: "daily" | "weekly";
  period: string;
  score: number;
  splits: { points: number; ms: number }[];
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
    mode: doc.mode,
    period: doc.period,
    score: doc.score,
    splits: doc.splits,
    finishedAt: doc.finishedAt,
    checkedAt: now,
  };
}

/** A result counts only from the player's own pod, in its public PopBlock folder. */
export function urlMatchesSubject(url: string, subject: string): boolean {
  try {
    const u = new URL(url);
    const s = new URL(subject);
    return (
      u.origin === s.origin && u.pathname.includes("/public/popblock/") && !u.search && !u.hash
    );
  } catch {
    return false;
  }
}

export function rank(
  entries: Iterable<Entry>,
  q: {
    mode: "daily" | "weekly";
    period: string;
    board: BoardId;
    friends?: ReadonlySet<string>;
    limit?: number;
  },
): Row[] {
  const rows: Omit<Row, "rank">[] = [];
  for (const e of entries) {
    if (e.mode !== q.mode || e.period !== q.period) continue;
    if (q.friends && !q.friends.has(e.subject)) continue;
    let value: number | undefined;
    if (q.board === "score") value = e.score;
    else value = e.splits.find((s) => `t${s.points}` === q.board)?.ms;
    if (value === undefined) continue;
    rows.push({ subject: e.subject, displayName: e.displayName, value, finishedAt: e.finishedAt });
  }
  const higherBetter = q.board === "score";
  rows.sort(
    (a, b) =>
      (higherBetter ? b.value - a.value : a.value - b.value) ||
      (a.finishedAt < b.finishedAt ? -1 : a.finishedAt > b.finishedAt ? 1 : 0),
  );
  return rows.slice(0, q.limit ?? 100).map((r, i) => ({ ...r, rank: i + 1 }));
}
