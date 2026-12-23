// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { randomBytes } from "node:crypto";
import type { MatchResult, RosterEntry, SuitConfig } from "@steelmerc/shared";

/** What a match seat is built from: decided by the API server, never by the client. */
export interface SeatInfo {
  name: string;
  config: SuitConfig;
  paint: RosterEntry["paint"];
  guest: boolean;
  /**
   * Logged-in players: apply a match result to the player's signed save and pod (a checkpoint).
   * A reference to the live session, held in memory only; guests have none.
   */
  onResult?: (r: MatchResult) => Promise<ResultReceipt>;
}

/** What happened to a result: saved to the pod, kept for retry, or not saved. */
export interface ResultReceipt {
  saved: "saved" | "pending" | "failed";
  commendations: number;
  achievements: { code: string; name: string }[];
  /** Daily challenges this match finished. */
  challenges: { text: string; reward: number }[];
}

const TICKET_TTL_MS = 60_000;
const tickets = new Map<string, { info: SeatInfo; expires: number }>();

/** One-use, short-lived entry ticket (memory only). */
export function issueTicket(info: SeatInfo): string {
  const id = randomBytes(18).toString("base64url");
  tickets.set(id, { info, expires: Date.now() + TICKET_TTL_MS });
  return id;
}

export function redeemTicket(id: unknown): SeatInfo | null {
  if (typeof id !== "string") return null;
  const t = tickets.get(id);
  tickets.delete(id);
  if (!t || t.expires < Date.now()) return null;
  return t.info;
}

setInterval(() => {
  const now = Date.now();
  for (const [id, t] of tickets) if (t.expires < now) tickets.delete(id);
}, 30_000).unref();
