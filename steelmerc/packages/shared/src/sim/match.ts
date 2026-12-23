// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import {
  CAPTURE_MAX_MULTIPLIER,
  CAPTURE_TIME,
  FFA_DURATION,
  OBJECTIVE_RADIUS,
  RESPAWN_DELAY,
  SPAWN_CLEARANCE,
  TEAM_DURATION,
  TEAM_SIZE,
  SURVIVAL_FIRST_COUNTDOWN,
  SURVIVAL_FIRST_WAVE,
  SURVIVAL_INTERMISSION,
  survivalWaveDifficulty,
  survivalWaveTons,
} from "../constants/match";
import { getMapDef, type MapDef } from "../constants/maps";
import { MECH_LADDER, getMechDef, type MechId } from "../constants/mechs";
import type { MatchState, MechState, SimEvent, WorldState } from "../types";
import { createBrain } from "./ai";
import type { CpuDifficulty } from "../constants/ai";
import { baseConfig, type SuitConfig } from "./config";
import { createMech } from "./mech";
import { nextRandom } from "./rng";

/** Original CPU callsigns. */
export const CPU_CALLSIGNS = [
  "Brine",
  "Kestrel",
  "Tern",
  "Rivet",
  "Dredge",
  "Saltire",
  "Ballast",
  "Skerry",
  "Flint",
  "Gannet",
  "Shoal",
  "Wrack",
  "Corbel",
  "Undertow",
  "Plover",
  "Halyard",
];

export function createMatchState(
  mode: MatchState["mode"],
  mechIds: string[],
  duration = mode === "team" ? TEAM_DURATION : FFA_DURATION,
  objectiveCount = 0,
): MatchState {
  const scores: MatchState["scores"] = {};
  for (const id of mechIds) scores[id] = { kills: 0, deaths: 0 };
  return {
    mode,
    duration,
    timeLeft: duration,
    ended: false,
    scores,
    respawnIn: {},
    objectives: Array.from({ length: mode === "team" ? objectiveCount : 0 }, () => ({
      owner: null,
      progress: 0,
    })),
    winnerTeam: null,
    survival:
      mode === "survival"
        ? { wave: 0, phase: "intermission", nextIn: SURVIVAL_FIRST_COUNTDOWN, cleared: 0 }
        : null,
  };
}

/**
 * CPU suit for matchmaking: the ladder rung nearest the human players' average weight, sometimes
 * one rung either side for variety (game-design.md › Matchmaking with mixed weights).
 */
export function pickCpuChassis(avgTons: number | null, rand: () => number): MechId {
  if (avgTons === null) return MECH_LADDER[Math.floor(rand() * MECH_LADDER.length)]!;
  let best = 0;
  MECH_LADDER.forEach((id, i) => {
    if (
      Math.abs(getMechDef(id).tons - avgTons) <
      Math.abs(getMechDef(MECH_LADDER[best]!).tons - avgTons)
    )
      best = i;
  });
  const r = rand();
  const shift = r < 0.2 ? -1 : r > 0.8 ? 1 : 0;
  return MECH_LADDER[Math.max(0, Math.min(MECH_LADDER.length - 1, best + shift))]!;
}

export interface TeamSetup {
  /** Keep every player on one team (a party); CPUs take the other side. */
  together?: boolean;
  /** CPU skill (default Recruit). */
  difficulty?: CpuDifficulty;
  mapId: string;
  seed: number;
  /** Human players; their team is assigned to balance total tonnage. */
  players: { id: string; name: string; config: SuitConfig }[];
  duration?: number;
}

/** Split players into two teams, heaviest first onto the lighter side. */
export function balanceTeams(players: { id: string; tons: number }[]): Record<string, 0 | 1> {
  const out: Record<string, 0 | 1> = {};
  const tons = [0, 0];
  const count = [0, 0];
  for (const p of [...players].sort((a, b) => b.tons - a.tons || (a.id < b.id ? -1 : 1))) {
    const t: 0 | 1 =
      count[0]! >= TEAM_SIZE ? 1 : count[1]! >= TEAM_SIZE ? 0 : tons[0]! <= tons[1]! ? 0 : 1;
    out[p.id] = t;
    tons[t]! += p.tons;
    count[t]! += 1;
  }
  return out;
}

/** A team battle world: players balanced across two teams, CPUs filling each team to six. */
export function createTeamWorld(setup: TeamSetup): WorldState {
  const map = getMapDef(setup.mapId);
  let rng = setup.seed | 0;
  const rand = () => {
    const [v, s] = nextRandom(rng);
    rng = s;
    return v;
  };
  const teams: Record<string, 0 | 1> =
    setup.together && setup.players.length <= TEAM_SIZE
      ? Object.fromEntries(setup.players.map((p) => [p.id, 0 as const]))
      : balanceTeams(
          setup.players.map((p) => ({ id: p.id, tons: getMechDef(p.config.chassis).tons })),
        );
  const avg = setup.players.length
    ? setup.players.reduce((a, p) => a + getMechDef(p.config.chassis).tons, 0) /
      setup.players.length
    : null;
  const mechs: MechState[] = [];
  const used = [0, 0];
  for (const p of setup.players) {
    const t = teams[p.id]!;
    const s = map.teamSpawns[t][used[t]!++]!;
    mechs.push(
      createMech({
        id: p.id,
        defId: p.config.chassis,
        name: p.name,
        kind: "player",
        ...s,
        config: p.config,
        team: t,
      }),
    );
  }
  const names = [...CPU_CALLSIGNS];
  let n = 0;
  for (const t of [0, 1] as const) {
    while (used[t]! < TEAM_SIZE) {
      const s = map.teamSpawns[t][used[t]!++]!;
      const chassis = pickCpuChassis(avg, rand);
      const name = names.splice(Math.floor(rand() * names.length), 1)[0] ?? `CPU ${n + 1}`;
      mechs.push(
        createMech({
          id: `cpu-${++n}`,
          defId: chassis,
          name,
          kind: "cpu",
          ...s,
          config: baseConfig(chassis),
          team: t,
        }),
      );
    }
  }
  const cpu: WorldState["cpu"] = {};
  for (const m of mechs) if (m.kind === "cpu") cpu[m.id] = createBrain(m, rand, setup.difficulty);
  return {
    mapId: map.id,
    tick: 0,
    time: 0,
    rng,
    nextProjectileId: 1,
    mechs,
    projectiles: [],
    events: [],
    match: createMatchState(
      "team",
      mechs.map((m) => m.id),
      setup.duration ?? TEAM_DURATION,
      map.objectives.length,
    ),
    cpu,
  };
}

export interface FfaSetup {
  /** CPU skill (default Recruit). */
  difficulty?: CpuDifficulty;
  mapId: string;
  seed: number;
  player: { id: string; name: string; config: SuitConfig } | null;
  /** More human players (online matches). */
  players?: { id: string; name: string; config: SuitConfig }[];
  cpuCount: number;
  /** Match length in seconds; defaults to the free-for-all duration. */
  duration?: number;
}

/** A free-for-all world: the player (optional) plus Recruit CPUs on random ladder suits. */
export function createFfaWorld(setup: FfaSetup): WorldState {
  const map = getMapDef(setup.mapId);
  let rng = setup.seed | 0;
  const rand = () => {
    const [v, s] = nextRandom(rng);
    rng = s;
    return v;
  };
  const mechs: MechState[] = [];
  const spawns = [...map.spawns];
  let slot = 0;
  const humans = [...(setup.player ? [setup.player] : []), ...(setup.players ?? [])];
  for (const h of humans) {
    const s = spawns[slot++ % spawns.length]!;
    mechs.push(
      createMech({
        id: h.id,
        defId: h.config.chassis,
        name: h.name,
        kind: "player",
        ...s,
        config: h.config,
      }),
    );
  }
  const avgTons = humans.length
    ? humans.reduce((a, h) => a + getMechDef(h.config.chassis).tons, 0) / humans.length
    : null;
  const names = [...CPU_CALLSIGNS];
  for (let i = 0; i < setup.cpuCount; i++) {
    const s = spawns[slot++ % spawns.length]!;
    const chassis = pickCpuChassis(avgTons, rand);
    const name = names.splice(Math.floor(rand() * names.length), 1)[0] ?? `CPU ${i + 1}`;
    mechs.push(
      createMech({
        id: `cpu-${i + 1}`,
        defId: chassis,
        name,
        kind: "cpu",
        ...s,
        config: baseConfig(chassis),
      }),
    );
  }
  const cpu: WorldState["cpu"] = {};
  for (const m of mechs) if (m.kind === "cpu") cpu[m.id] = createBrain(m, rand, setup.difficulty);
  return {
    mapId: map.id,
    tick: 0,
    time: 0,
    rng,
    nextProjectileId: 1,
    mechs,
    projectiles: [],
    events: [],
    match: createMatchState(
      "ffa",
      mechs.map((m) => m.id),
      setup.duration ?? FFA_DURATION,
    ),
    cpu,
  };
}

/** Pick the spawn point farthest from every living mech (first that clears SPAWN_CLEARANCE wins ties). */
export function pickSpawn(
  map: MapDef,
  mechs: readonly MechState[],
  selfId: string,
): MapDef["spawns"][number] {
  let best = map.spawns[0]!;
  let bestD = -1;
  for (const s of map.spawns) {
    let d = Infinity;
    for (const m of mechs) {
      if (m.destroyed || m.id === selfId) continue;
      d = Math.min(d, Math.hypot(m.pos.x - s.x, m.pos.z - s.z));
    }
    if (d > bestD) {
      bestD = d;
      best = s;
    }
    if (bestD === Infinity) break;
  }
  void SPAWN_CLEARANCE;
  return best;
}

/**
 * Match bookkeeping after a step: kills and deaths from this step's destructions, respawn
 * timers, the match clock. Mutates the (already copied) world.
 */
export function updateMatch(world: WorldState, dt: number, rand: () => number): void {
  const match = world.match;
  if (!match || match.ended) return;
  const map = getMapDef(world.mapId);
  const events: SimEvent[] = world.events;

  for (const e of [...events]) {
    if (e.type !== "mech_destroyed") continue;
    const victim = match.scores[e.mechId];
    if (victim) victim.deaths += 1;
    if (e.killerId && e.killerId !== e.mechId) {
      const killer = match.scores[e.killerId];
      if (killer) killer.kills += 1;
    }
    // Free-for-all respawns; team battle is to the last mech standing (no respawns).
    if (match.mode === "ffa") match.respawnIn[e.mechId] = RESPAWN_DELAY;
  }

  if (match.mode === "survival") {
    updateSurvival(world, map, dt, rand);
    return; // no clock: survival lasts as long as the players do
  }

  if (match.mode === "team") {
    updateObjectives(world, map, dt);
    const alive = [0, 1].map((t) => world.mechs.some((m) => m.team === t && !m.destroyed));
    if (!alive[0] || !alive[1]) {
      match.ended = true;
      match.winnerTeam = alive[0] ? 0 : alive[1] ? 1 : null;
      events.push({ type: "match_end" });
      return;
    }
  }

  for (const [id, left] of Object.entries(match.respawnIn)) {
    const remaining = left - dt;
    if (remaining > 0) {
      match.respawnIn[id] = remaining;
      continue;
    }
    delete match.respawnIn[id];
    const i = world.mechs.findIndex((m) => m.id === id);
    const old = world.mechs[i];
    if (!old) continue;
    const s = pickSpawn(map, world.mechs, id);
    world.mechs[i] = createMech({
      id,
      defId: old.defId,
      name: old.name,
      kind: old.kind,
      ...s,
      config: old.config,
    });
    if (world.cpu[id]) world.cpu[id] = createBrain(world.mechs[i]!, rand, world.cpu[id].difficulty);
    events.push({ type: "respawn", mechId: id });
  }

  match.timeLeft = Math.max(0, match.timeLeft - dt);
  if (match.timeLeft <= 0) {
    match.ended = true;
    if (match.mode === "team") match.winnerTeam = teamOnTime(world);
    events.push({ type: "match_end" });
  }
}

/**
 * Capture points: a point moves toward the team that alone has living mechs inside it, faster
 * with more mechs (up to 3×). It flips owner at full progress; contested points don't move.
 */
export function updateObjectives(world: WorldState, map: MapDef, dt: number): void {
  const match = world.match!;
  map.objectives.forEach((o, i) => {
    const st = match.objectives[i];
    if (!st) return;
    const inside = [0, 0];
    for (const m of world.mechs) {
      if (m.destroyed || m.team === null) continue;
      if (Math.hypot(m.pos.x - o.x, m.pos.z - o.z) <= OBJECTIVE_RADIUS) inside[m.team]! += 1;
    }
    if (inside[0]! > 0 === inside[1]! > 0) return; // empty or contested
    const team = inside[0]! > 0 ? 0 : 1;
    const rate = (Math.min(inside[team]!, CAPTURE_MAX_MULTIPLIER) / CAPTURE_TIME) * dt;
    st.progress = Math.max(-1, Math.min(1, st.progress + (team === 0 ? rate : -rate)));
    if (st.progress >= 1) st.owner = 0;
    else if (st.progress <= -1) st.owner = 1;
    else if (st.owner !== null && Math.sign(st.progress) !== (st.owner === 0 ? 1 : -1))
      st.owner = null; // neutralized
  });
}

/** Time-up winner: more points held; tie → more mechs alive; still tied → draw. */
export function teamOnTime(world: WorldState): 0 | 1 | null {
  const held = [0, 1].map((t) => world.match!.objectives.filter((o) => o.owner === t).length);
  if (held[0] !== held[1]) return held[0]! > held[1]! ? 0 : 1;
  const alive = [0, 1].map((t) => world.mechs.filter((m) => m.team === t && !m.destroyed).length);
  if (alive[0] !== alive[1]) return alive[0]! > alive[1]! ? 0 : 1;
  return null;
}

/** Standings: most kills first, then fewest deaths, then id for a stable order. */
export function standings(match: MatchState): { id: string; kills: number; deaths: number }[] {
  return Object.entries(match.scores)
    .map(([id, s]) => ({ id, ...s }))
    .sort((a, b) => b.kills - a.kills || a.deaths - b.deaths || (a.id < b.id ? -1 : 1));
}

export interface SurvivalSetup {
  mapId: string;
  seed: number;
  players: { id: string; name: string; config: SuitConfig }[];
}

/** Survival: the players on one team (team 0); waves of CPU mechs arrive as team 1. */
export function createSurvivalWorld(setup: SurvivalSetup): WorldState {
  const map = getMapDef(setup.mapId);
  const mechs = setup.players.map((p, i) => {
    const s = map.teamSpawns[0][i % 6]!;
    return createMech({
      id: p.id,
      defId: p.config.chassis,
      name: p.name,
      kind: "player",
      ...s,
      config: p.config,
      team: 0,
    });
  });
  return {
    mapId: map.id,
    tick: 0,
    time: 0,
    rng: setup.seed | 0,
    nextProjectileId: 1,
    mechs,
    projectiles: [],
    events: [],
    match: createMatchState(
      "survival",
      mechs.map((m) => m.id),
      0,
    ),
    cpu: {},
  };
}

/**
 * Survival rules: a wave ends when every enemy is down; after an intermission the next, bigger
 * and harder wave arrives, and every player comes back fully repaired. Game over when all
 * players are down during a wave.
 */
export function updateSurvival(
  world: WorldState,
  map: MapDef,
  dt: number,
  rand: () => number,
): void {
  const match = world.match!;
  const sv = match.survival!;
  const players = world.mechs.filter((m) => m.kind === "player");
  if (sv.phase === "fighting") {
    if (players.length > 0 && players.every((m) => m.destroyed)) {
      match.ended = true;
      match.winnerTeam = 1;
      world.events.push({ type: "match_end" });
      return;
    }
    if (world.mechs.filter((m) => m.team === 1).every((m) => m.destroyed)) {
      sv.cleared = sv.wave;
      sv.phase = "intermission";
      sv.nextIn = SURVIVAL_INTERMISSION;
    }
    return;
  }
  sv.nextIn -= dt;
  if (sv.nextIn > 0) return;
  startWave(world, map, rand);
}

/** Clear the old wave, repair and return every player, and send in the next wave. */
export function startWave(world: WorldState, map: MapDef, rand: () => number): void {
  const match = world.match!;
  const sv = match.survival!;
  sv.wave += 1;
  sv.phase = "fighting";
  sv.nextIn = 0;
  // Old enemies (wrecks) leave; players are rebuilt where they stand, or at the start if they fell.
  for (const m of world.mechs) if (m.team === 1) delete world.cpu[m.id];
  const players = world.mechs.filter((m) => m.team !== 1);
  world.mechs = players.map((m, i) => {
    const spot = m.destroyed
      ? map.teamSpawns[0][i % 6]!
      : { x: m.pos.x, z: m.pos.z, yaw: m.legYaw };
    const fresh = createMech({
      id: m.id,
      defId: m.defId,
      name: m.name,
      kind: m.kind,
      ...spot,
      config: m.config,
      team: 0,
    });
    if (!m.destroyed) {
      fresh.pos.y = m.pos.y;
      fresh.torsoTwist = m.torsoTwist;
    }
    world.events.push({ type: "respawn", mechId: m.id });
    return fresh;
  });
  const count = Math.max(1, Math.min(SURVIVAL_FIRST_WAVE + sv.wave - 1, 12 - world.mechs.length));
  const difficulty = survivalWaveDifficulty(sv.wave);
  const spots = [...map.teamSpawns[1], ...map.spawns.filter((s) => s.z < 0)];
  for (let i = 0; i < count; i++) {
    const s = spots[i % spots.length]!;
    const chassis = pickCpuChassis(survivalWaveTons(sv.wave), rand);
    const id = `w${sv.wave}-${i + 1}`;
    const m = createMech({
      id,
      defId: chassis,
      name: `${CPU_CALLSIGNS[(sv.wave * 3 + i) % CPU_CALLSIGNS.length]}`,
      kind: "cpu",
      ...s,
      config: baseConfig(chassis),
      team: 1,
    });
    world.mechs.push(m);
    world.cpu[id] = createBrain(m, rand, difficulty);
    match.scores[id] = { kills: 0, deaths: 0 };
  }
  // Scores of departed wrecks go with them.
  for (const id of Object.keys(match.scores))
    if (!world.mechs.some((m) => m.id === id)) delete match.scores[id];
  world.events.push({ type: "wave", wave: sv.wave });
}
