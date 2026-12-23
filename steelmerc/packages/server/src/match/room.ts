// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { Room, type Client } from "@colyseus/core";
import {
  NET_TICK_RATE,
  MAPS,
  PING_INTERVAL,
  TEAM_SIZE,
  TIDE_FLATS,
  parsePartyCode,
  parsePing,
  createSurvivalWorld,
  createBrain,
  createFfaWorld,
  createMech,
  createTeamWorld,
  encodeEvents,
  idleInput,
  matchResultFor,
  mechRow,
  ownState,
  pickSpawn,
  projRow,
  respawnRows,
  scoreRows,
  step,
  unpackInput,
  zoneRow,
  type InputFrame,
  type RosterEntry,
  type Snapshot,
  type WorldState,
} from "@steelmerc/shared";
import { redeemTicket, type SeatInfo } from "./tickets";

/** Lobby: players gather for this long, then CPUs fill the empty seats. */
export const LOBBY_SECONDS = 8;
/** After the final whistle, results stay up this long before the room closes. */
const RESULTS_SECONDS = 30;
const MAX_QUEUED_INPUTS = 4;

interface Human {
  client: Client;
  seat: SeatInfo;
  mechId: string | null;
  queue: { seq: number; frame: InputFrame }[];
  last: InputFrame | null;
  ack: number;
  /** When this player last pinged, ms. */
  pingAt: number;
}

/**
 * One match (architecture.md › Server): authoritative simulation at 20 Hz, players first and
 * CPUs filling to 12. Clients only send inputs; hits and damage happen here. Everything is in
 * memory and dropped when the room closes (CLAUDE.md rule 3).
 */
export class MatchRoom extends Room {
  override maxClients = 12;
  private mode: "ffa" | "team" | "survival" = "ffa";
  private mapId = TIDE_FLATS.id;
  private mechIds = "";
  private phase: "lobby" | "live" | "ended" = "lobby";
  private lobbyLeft = LOBBY_SECONDS;
  private resultsLeft = RESULTS_SECONDS;
  private humans = new Map<string, Human>();
  private world: WorldState | null = null;
  private roster: RosterEntry[] = [];
  private prevZones = new Map<string, string>();
  private prevScores = "";
  private duration: number | undefined;
  private seq = 0;
  /** Friends share a code; "" is public matchmaking. In memory only. */
  private party = "";

  override onCreate(options: {
    mode?: string;
    map?: string;
    party?: string;
    duration?: number;
  }): void {
    this.party = parsePartyCode(options.party);
    this.mode = options.mode === "team" || options.mode === "survival" ? options.mode : "ffa";
    this.mapId = options.map && MAPS[options.map] ? options.map : TIDE_FLATS.id;
    // Dev-only short matches for automated checks.
    if (process.env.NODE_ENV !== "production" && Number.isFinite(options.duration))
      this.duration = Number(options.duration);
    this.publishPhase();
    this.onMessage("input", (client, packet) => {
      const h = this.humans.get(client.sessionId);
      const u = unpackInput(packet);
      if (!h || !u || u.seq <= (h.queue.at(-1)?.seq ?? h.ack)) return;
      h.queue.push(u);
      if (h.queue.length > MAX_QUEUED_INPUTS) h.queue.shift();
    });
    // Pings reach the sender's side only: their team, or their party in free-for-all.
    this.onMessage("ping", (client, packet) => {
      const h = this.humans.get(client.sessionId);
      const me = this.world?.mechs.find((m) => m.id === h?.mechId);
      const now = Date.now();
      if (!h || !me || this.phase !== "live" || now - h.pingAt < PING_INTERVAL * 1000) return;
      const p = parsePing(packet, MAPS[this.mapId]!.size, this.world!.mechs.length);
      if (!p) return;
      h.pingAt = now;
      for (const o of this.humans.values()) {
        const m = this.world!.mechs.find((x) => x.id === o.mechId);
        const friend = me.team === null ? o === h || this.party !== "" : m?.team === me.team;
        if (friend) o.client.send("ping", { ...p, from: me.id });
      }
    });
    // Anything else a client sends is ignored: clients never report hits or damage.
    this.onMessage("*", () => undefined);
    this.setSimulationInterval(() => this.tick(), 1000 / NET_TICK_RATE);
  }

  override onAuth(_client: Client, options: { ticket?: string }): SeatInfo {
    const seat = redeemTicket(options.ticket);
    if (!seat) throw new Error("invalid or expired match ticket");
    return seat;
  }

  override onJoin(client: Client, _options: unknown, seat: SeatInfo): void {
    const h: Human = { client, seat, mechId: null, queue: [], last: null, ack: 0, pingAt: 0 };
    this.humans.set(client.sessionId, h);
    if (this.phase === "live") this.takeOverCpu(h);
    this.sendWelcome(h);
    if (this.humans.size >= this.maxClients) void this.lock();
  }

  override onLeave(client: Client): void {
    const h = this.humans.get(client.sessionId);
    this.humans.delete(client.sessionId);
    if (!h?.mechId || !this.world || this.phase !== "live") return;
    // A CPU takes over the seat so the match stays full.
    const m = this.world.mechs.find((x) => x.id === h.mechId);
    if (m) {
      m.kind = "cpu";
      m.name = `${m.name} (CPU)`;
      this.world.cpu[m.id] = createBrain(m, Math.random, "veteran");
      this.rebuildRoster();
    }
  }

  /** Start the match: humans first, CPUs fill to 12. */
  private start(): void {
    const players = [...this.humans.values()].map((h, k) => ({
      id: `p${k + 1}-${h.client.sessionId}`,
      name: h.seat.name,
      config: h.seat.config,
    }));
    const seed = (Math.random() * 2 ** 31) | 0;
    // Online CPU fill flies at Veteran level (see open-questions.md).
    this.world =
      this.mode === "survival"
        ? createSurvivalWorld({ mapId: this.mapId, seed, players })
        : this.mode === "team"
          ? createTeamWorld({
              mapId: this.mapId,
              seed,
              players,
              duration: this.duration,
              difficulty: "veteran",
              together: this.party !== "",
            })
          : createFfaWorld({
              mapId: this.mapId,
              seed,
              player: null,
              players,
              cpuCount: this.maxClients - players.length,
              duration: this.duration,
              difficulty: "veteran",
            });
    [...this.humans.values()].forEach((h, k) => (h.mechId = players[k]!.id));
    this.phase = "live";
    this.publishPhase();
    this.rebuildRoster();
    for (const h of this.humans.values()) this.sendWelcome(h);
  }

  /** A late joiner takes a CPU's seat (same team in team battle; a living CPU if possible). */
  private takeOverCpu(h: Human): void {
    const w = this.world!;
    if (this.mode === "survival") {
      // Survival: join the players' team at the start line if there's a free seat.
      if (w.mechs.length >= this.maxClients) return;
      const id = `p${++this.seq}-${h.client.sessionId}`;
      const s = MAPS[this.mapId]!.teamSpawns[0][w.mechs.filter((m) => m.team === 0).length % 6]!;
      w.mechs.push(
        createMech({
          id,
          defId: h.seat.config.chassis,
          name: h.seat.name,
          kind: "player",
          ...s,
          config: h.seat.config,
          team: 0,
        }),
      );
      w.match!.scores[id] = { kills: 0, deaths: 0 };
      h.mechId = id;
      this.rebuildRoster();
      return;
    }
    const humansPerTeam = [0, 1].map(
      (t) => w.mechs.filter((m) => m.kind === "player" && m.team === t).length,
    );
    const together = this.party !== "" && humansPerTeam[0]! < TEAM_SIZE;
    const team =
      this.mode === "team" ? (together || humansPerTeam[0]! <= humansPerTeam[1]! ? 0 : 1) : null;
    const cpus = w.mechs.filter((m) => m.kind === "cpu" && (team === null || m.team === team));
    const seat = cpus.find((m) => !m.destroyed) ?? (this.mode === "ffa" ? cpus[0] : undefined);
    if (!seat) return; // no seat left: spectate
    const i = w.mechs.indexOf(seat);
    const id = `p${++this.seq}-${h.client.sessionId}`;
    const spot =
      this.mode === "ffa"
        ? pickSpawn(MAPS[this.mapId]!, w.mechs, seat.id)
        : { x: seat.pos.x, z: seat.pos.z, yaw: seat.legYaw };
    w.mechs[i] = createMech({
      id,
      defId: h.seat.config.chassis,
      name: h.seat.name,
      kind: "player",
      ...spot,
      config: h.seat.config,
      team: seat.team,
    });
    delete w.cpu[seat.id];
    delete w.match!.respawnIn[seat.id];
    w.match!.scores[id] = { kills: 0, deaths: 0 };
    h.mechId = id;
    this.rebuildRoster();
  }

  /** Matchmaking filters read these fields, so every one named in filterBy must stay set. */
  private publishPhase(): void {
    void this.setMetadata({
      mode: this.mode,
      map: this.mapId,
      party: this.party,
      phase: this.phase,
    });
  }

  private rebuildRoster(): void {
    const w = this.world!;
    const paintOf = new Map([...this.humans.values()].map((h) => [h.mechId, h.seat.paint]));
    this.roster = w.mechs.map((m, i) => ({
      i,
      id: m.id,
      name: m.name,
      kind: m.kind,
      team: m.team,
      defId: m.defId,
      config: m.config,
      paint: paintOf.get(m.id) ?? null,
    }));
    this.broadcast("roster", this.roster);
  }

  private sendWelcome(h: Human): void {
    h.client.send("welcome", {
      mode: this.mode,
      map: this.mapId,
      phase: this.phase,
      lobbyLeft: this.lobbyLeft,
      you: h.mechId,
      roster: this.roster,
      zones: this.world ? this.world.mechs.map((m, i) => zoneRow(i, m)) : [],
      tick: this.world?.tick ?? 0,
    });
  }

  private tick(): void {
    if (this.phase === "lobby") {
      this.lobbyLeft -= 1 / NET_TICK_RATE;
      if (this.humans.size === 0) return;
      if (this.lobbyLeft <= 0 || this.humans.size >= this.maxClients) this.start();
      else if (Math.round(this.lobbyLeft * NET_TICK_RATE) % NET_TICK_RATE === 0)
        this.broadcast("lobby", {
          left: Math.ceil(this.lobbyLeft),
          players: [...this.humans.values()].map((x) => x.seat.name),
        });
      return;
    }
    const w = this.world!;
    if (this.phase === "ended") {
      this.resultsLeft -= 1 / NET_TICK_RATE;
      if (this.resultsLeft <= 0) void this.disconnect();
      return;
    }

    // One input per player per tick; if none arrived, repeat the last held controls (edges cleared).
    const inputs: Record<string, InputFrame> = {};
    for (const h of this.humans.values()) {
      if (!h.mechId) continue;
      const next = h.queue.shift();
      if (next) {
        h.ack = next.seq;
        h.last = next.frame;
        inputs[h.mechId] = next.frame;
      } else if (h.last) {
        inputs[h.mechId] = { ...h.last, toggleChain: [false, false, false] };
      } else {
        const m = w.mechs.find((x) => x.id === h.mechId);
        if (m) inputs[h.mechId] = idleInput(m);
      }
    }
    this.world = step(w, inputs, 1 / NET_TICK_RATE);
    this.broadcastSnapshot();
    if (this.world.match?.ended) {
      this.phase = "ended";
      this.publishPhase();
      void this.lock();
      this.sendResults();
    }
  }

  /**
   * Match results (jetsam-platform.md › Match results): each player still connected at the end
   * gets a result from the server's own simulation; logged-in players' results are applied to
   * their signed save and pod. Players who left earlier get nothing.
   */
  private sendResults(): void {
    for (const h of this.humans.values()) {
      if (!h.mechId) continue;
      const result = matchResultFor(this.world!, h.mechId);
      if (!result) continue;
      h.client.send("result", { result, guest: h.seat.guest });
      if (!h.seat.onResult) continue;
      h.seat
        .onResult(result)
        .then((receipt) => h.client.send("result_saved", receipt))
        .catch((e: Error) => {
          console.error("saving a match result failed:", e.message);
          h.client.send("result_saved", {
            saved: "failed",
            commendations: 0,
            achievements: [],
            challenges: [],
          });
        });
    }
  }

  private broadcastSnapshot(): void {
    const w = this.world!;
    const idList = w.mechs.map((m) => m.id);
    const indexOf = (id: string | null) => (id === null ? -1 : idList.indexOf(id));
    // Respawns and new survival waves change who is in the match.
    const ids = w.mechs.map((m) => m.id).join(",");
    if (ids !== this.mechIds || w.events.some((e) => e.type === "respawn")) {
      this.mechIds = ids;
      this.rebuildRoster();
    }
    const z = w.mechs
      .map((m, i) => zoneRow(i, m))
      .filter((row, i) => {
        const k = row.join(",");
        const changed = this.prevZones.get(idList[i]!) !== k;
        this.prevZones.set(idList[i]!, k);
        return changed;
      });
    const m = w.match!;
    const scores = scoreRows(m, indexOf);
    const scoreKey = JSON.stringify(scores);
    const snap: Snapshot = {
      t: w.tick,
      c: Math.ceil(m.timeLeft * 10),
      m: w.mechs.map((x, i) => mechRow(i, x)),
      p: w.projectiles.map(projRow),
    };
    if (z.length) snap.z = z;
    if (w.events.length) snap.e = encodeEvents(w.events, indexOf);
    if (m.objectives.length)
      snap.o = m.objectives.map((o) => [o.owner ?? -1, Math.round(o.progress * 100)]);
    if (scoreKey !== this.prevScores) {
      snap.s = scores;
      this.prevScores = scoreKey;
    }
    const r = respawnRows(m, indexOf);
    if (r.length) snap.r = r;
    if (m.survival)
      snap.sv = [
        m.survival.wave,
        m.survival.phase === "fighting" ? 1 : 0,
        Math.ceil(m.survival.nextIn * 10),
        m.survival.cleared,
      ];
    if (m.ended) {
      snap.ended = true;
      snap.winner = m.winnerTeam;
    }
    this.broadcast("snap", snap);
    for (const h of this.humans.values()) {
      const me = h.mechId ? w.mechs.find((x) => x.id === h.mechId) : undefined;
      if (me) h.client.send("own", ownState(me, h.ack, indexOf));
    }
  }
}
