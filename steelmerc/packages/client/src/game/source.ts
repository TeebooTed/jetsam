// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { MatchResult, SimEvent, WorldState } from "@steelmerc/shared";

/** Match-end rewards from the server (online play only). */
export interface Debrief {
  result: MatchResult;
  guest: boolean;
  /** What happened to the save: still writing, written, kept for retry, or failed. */
  saved: "saving" | "saved" | "pending" | "failed" | "guest";
  achievements: { code: string; name: string }[];
}
import type { Input } from "../input/input";

/** What the renderer needs each frame, from a local simulation or a network match. */
export interface GameFrame {
  world: WorldState;
  /** Previous state for interpolation (same object as `world` when already interpolated). */
  prev: WorldState;
  alpha: number;
  /** Events since the last frame, in order. */
  events: SimEvent[];
}

export interface GameSource {
  readonly playerId: string;
  readonly mode: "range" | "ffa" | "team" | "survival";
  /** Bumps when the set of mechs changes (respawns are events; this is joins and leaves). */
  rosterVersion: number;
  /** Lobby or connection message to show instead of the match; null while playing. */
  status(): string | null;
  frame(frameDt: number, input: Input, inputEnabled: boolean): GameFrame | null;
  /** Cosmetic paint for a mech, if the source knows it. */
  paintOf(mechId: string): {
    primary: string;
    secondary: string;
    accent: string;
    pattern: string;
    callsign: string;
    emblem: string;
  } | null;
  leave(): void;
  /** Rewards for this match once the server has sent them. */
  debrief?(): Debrief | null;
}
