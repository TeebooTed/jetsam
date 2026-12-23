// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { COMMENDATIONS, SURVIVAL_WIN_WAVES, type AchievementCode } from "../constants/progression";
import { standings } from "../sim/match";
import type { WorldState } from "../types";
import type { SavePayload } from "./types";

/**
 * One player's match result, decided by the server from its own simulation at match end
 * (game-design.md › Earning commendations). Only players still connected at the end get one.
 */
export interface MatchResult {
  mode: NonNullable<WorldState["match"]>["mode"];
  kills: number;
  deaths: number;
  survived: boolean;
  won: boolean;
  wavesCleared: number;
  commendations: number;
  breakdown: { finish: number; kills: number; survive: number; win: number };
}

export function matchResultFor(world: WorldState, mechId: string): MatchResult | null {
  const match = world.match;
  const me = world.mechs.find((m) => m.id === mechId);
  if (!match?.ended || !me) return null;
  const score = match.scores[mechId] ?? { kills: 0, deaths: 0 };
  const wavesCleared = match.survival?.cleared ?? 0;
  const won =
    match.mode === "survival"
      ? wavesCleared >= SURVIVAL_WIN_WAVES
      : match.mode === "team"
        ? me.team !== null && match.winnerTeam === me.team
        : standings(match)[0]?.id === mechId;
  const survived = !me.destroyed;
  const breakdown = {
    finish: COMMENDATIONS.finish,
    kills: score.kills * COMMENDATIONS.perKill,
    survive: survived ? COMMENDATIONS.survive : 0,
    win: won ? COMMENDATIONS.win : 0,
  };
  return {
    mode: match.mode,
    kills: score.kills,
    deaths: score.deaths,
    survived,
    won,
    wavesCleared,
    commendations: breakdown.finish + breakdown.kills + breakdown.survive + breakdown.win,
    breakdown,
  };
}

/** Apply a result to a save: commendations and the service record. Pure; returns a new save. */
export function applyMatchResult(save: SavePayload, r: MatchResult): SavePayload {
  return {
    ...save,
    commendations: save.commendations + r.commendations,
    record: {
      matches: save.record.matches + 1,
      wins: save.record.wins + (r.won ? 1 : 0),
      kills: save.record.kills + r.kills,
      deaths: save.record.deaths + r.deaths,
    },
  };
}

/** Achievements this result earns that the player doesn't hold yet. */
export function earnedAchievements(r: MatchResult, held: ReadonlySet<string>): AchievementCode[] {
  const out: AchievementCode[] = ["first-match"];
  if (r.kills > 0) out.push("first-kill");
  if (r.won) out.push("first-win");
  if (r.mode === "survival" && r.wavesCleared >= SURVIVAL_WIN_WAVES) out.push("held-the-line");
  return out.filter((c) => !held.has(c));
}
