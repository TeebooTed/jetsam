// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { Client, type Room } from "@colyseus/sdk";
import {
  NET_TICK_RATE,
  getMapDef,
  applyMechRow,
  applyOwnState,
  applyZoneRow,
  createMatchState,
  createMech,
  decodeEvents,
  decodeProj,
  packInput,
  predictMotion,
  type InputFrame,
  type MatchResult,
  type MechRow,
  type MechState,
  type OwnState,
  type PingMessage,
  type Projectile,
  type RosterEntry,
  type SimEvent,
  type Snapshot,
  type WorldState,
} from "@steelmerc/shared";
import type { Ping } from "../hud/pings";
import { partyCode } from "../party";
import type { Input } from "../input/input";
import type { Debrief, GameFrame, GameSource } from "./source";

const TICK = 1 / NET_TICK_RATE;
/** Other mechs are drawn this far in the past, between two snapshots (architecture.md). */
const INTERP_DELAY_MS = 100;
/** Dev-only simulated latency (?lag=150) to check prediction at the 150 ms RTT target. */
const LAG_MS = import.meta.env.DEV
  ? Number(new URLSearchParams(location.search).get("lag")) || 0
  : 0;

interface Welcome {
  mode: "ffa" | "team" | "survival";
  map: string;
  phase: "lobby" | "live" | "ended";
  lobbyLeft: number;
  you: string | null;
  roster: RosterEntry[];
  zones: number[][];
  tick: number;
}

/**
 * Online play (architecture.md › Client from M4): the server is authoritative. This client sends
 * one input per server tick, predicts its own mech's motion and replays unacknowledged inputs on
 * each snapshot, and shows everyone else 100 ms in the past.
 */
export class NetSource implements GameSource {
  rosterVersion = 0;
  playerId = "";
  mode: "ffa" | "team" | "survival";
  room!: Room;
  private phase: "connecting" | "lobby" | "live" | "ended" = "connecting";
  private lobbyText = "Connecting…";
  private roster: RosterEntry[] = [];
  private base: WorldState;
  private snaps: { at: number; rows: Map<number, MechRow> }[] = [];
  private events: SimEvent[] = [];
  private projectiles: Projectile[] = [];
  private seq = 0;
  private pending: { seq: number; frame: InputFrame }[] = [];
  private predicted: MechState | null = null;
  private predictedPrev: MechState | null = null;
  private acc = 0;
  private serverOwn: OwnState | null = null;
  private error: string | null = null;
  private result: Debrief | null = null;

  debrief(): Debrief | null {
    return this.result;
  }

  private constructor(
    mode: "ffa" | "team" | "survival",
    private mapId: string,
  ) {
    this.mode = mode;
    this.base = this.emptyWorld();
  }

  static async connect(mode: "ffa" | "team" | "survival", mapId: string): Promise<NetSource> {
    const src = new NetSource(mode, mapId);
    const t = (await (await fetch("/api/match/ticket", { method: "POST" })).json()) as {
      ticket?: string;
      matchUrl?: string;
      error?: string;
    };
    if (!t.ticket || !t.matchUrl) throw new Error(t.error ?? "no ticket");
    const params = new URLSearchParams(location.search);
    const duration = import.meta.env.DEV ? Number(params.get("duration")) || undefined : undefined;
    src.room = await new Client(new URL(t.matchUrl, location.href).href).joinOrCreate("match", {
      mode,
      map: mapId,
      party: partyCode(),
      ticket: t.ticket,
      duration,
    });
    src.listen();
    return src;
  }

  private emptyWorld(): WorldState {
    const map = getMapDef(this.mapId);
    return {
      mapId: map.id,
      tick: 0,
      time: 0,
      rng: 0,
      nextProjectileId: 1,
      mechs: [],
      projectiles: [],
      events: [],
      match: createMatchState(this.mode, [], undefined, map.objectives.length),
      cpu: {},
    };
  }

  private pings: Ping[] = [];
  sendPing(p: Ping): void {
    const i = this.roster.findIndex((e) => e.id === p.targetId);
    this.room.send("ping", { ...p.pos, target: i < 0 ? null : i });
  }
  takePings(): Ping[] {
    return this.pings.splice(0);
  }

  private delayed(fn: () => void): void {
    if (LAG_MS > 0) setTimeout(fn, LAG_MS / 2);
    else fn();
  }

  private listen(): void {
    this.room.onMessage("welcome", (w: Welcome) => this.delayed(() => this.onWelcome(w)));
    this.room.onMessage("lobby", (l: { left: number; players: string[] }) =>
      this.delayed(
        () =>
          (this.lobbyText = `Waiting for players… ${l.left} s<br><span class="label">${partyCode() ? `Party ${partyCode()} · ` : ""}${l.players.join(" · ")} · CPUs fill the empty seats</span>`),
      ),
    );
    this.room.onMessage("roster", (r: RosterEntry[]) => this.delayed(() => this.applyRoster(r)));
    this.room.onMessage("snap", (s: Snapshot) => this.delayed(() => this.onSnap(s)));
    this.room.onMessage("own", (o: OwnState) => this.delayed(() => this.onOwn(o)));
    this.room.onMessage("result", (r: { result: MatchResult; guest: boolean }) => {
      this.result = {
        result: r.result,
        guest: r.guest,
        saved: r.guest ? "guest" : "saving",
        achievements: [],
        challenges: [],
      };
    });
    this.room.onMessage(
      "result_saved",
      (r: Pick<Debrief, "saved" | "achievements" | "challenges">) => {
        if (this.result) this.result = { ...this.result, ...r };
      },
    );
    this.room.onMessage("ping", (p: PingMessage & { from: string }) =>
      this.pings.push({
        from: p.from,
        pos: { x: p.x, y: p.y, z: p.z },
        targetId: p.target === null ? null : this.idOf(p.target),
      }),
    );
    this.room.onLeave(() => {
      if (this.phase !== "ended") this.error = "Disconnected from the match server.";
    });
  }

  private onWelcome(w: Welcome): void {
    this.phase = w.phase === "lobby" ? "lobby" : w.phase;
    if (w.you) this.playerId = w.you;
    if (w.roster.length) this.applyRoster(w.roster);
    for (const z of w.zones) {
      const m = this.base.mechs[z[0]!];
      if (m) applyZoneRow(m, z);
    }
    if (w.phase === "live" && !w.you) this.lobbyText = "The match is full. Watching…";
  }

  private applyRoster(r: RosterEntry[]): void {
    const old = new Map(this.base.mechs.map((m) => [m.id, m]));
    this.roster = r;
    this.base.mechs = r.map(
      (e) =>
        old.get(e.id) ??
        createMech({
          id: e.id,
          defId: e.defId,
          name: e.name,
          kind: e.kind,
          x: 0,
          z: 0,
          yaw: 0,
          config: e.config,
          team: e.team,
        }),
    );
    for (const m of this.base.mechs) {
      const e = r.find((x) => x.id === m.id)!;
      m.kind = e.kind;
      m.name = e.name;
    }
    for (const id of Object.keys(this.base.match!.scores))
      if (!r.some((e) => e.id === id)) delete this.base.match!.scores[id];
    for (const e of r) this.base.match!.scores[e.id] ??= { kills: 0, deaths: 0 };
    if (this.phase !== "ended") this.phase = "live";
    this.rosterVersion++;
  }

  private idOf = (i: number): string | null => this.roster[i]?.id ?? null;

  private onSnap(s: Snapshot): void {
    const w = this.base;
    const m = w.match!;
    w.tick = s.t;
    w.time = s.t * TICK;
    m.timeLeft = s.c / 10;
    const rows = new Map(s.m.map((r) => [r[0], r]));
    for (const [i, r] of rows) {
      const mech = w.mechs[i];
      if (mech) applyMechRow(mech, r);
    }
    for (const z of s.z ?? []) {
      const mech = w.mechs[z[0]!];
      if (mech) applyZoneRow(mech, z);
    }
    if (s.o)
      m.objectives = s.o.map(([owner, p]) => ({
        owner: owner < 0 ? null : (owner as 0 | 1),
        progress: p / 100,
      }));
    if (s.s)
      for (const [i, k, d] of s.s)
        if (this.idOf(i)) m.scores[this.idOf(i)!] = { kills: k, deaths: d };
    m.respawnIn = {};
    for (const [i, t] of s.r ?? []) if (this.idOf(i)) m.respawnIn[this.idOf(i)!] = t / 10;
    if (s.sv && m.survival) {
      m.survival = {
        wave: s.sv[0],
        phase: s.sv[1] ? "fighting" : "intermission",
        nextIn: s.sv[2] / 10,
        cleared: s.sv[3],
      };
    }
    if (s.ended) {
      m.ended = true;
      m.winnerTeam = (s.winner ?? null) as 0 | 1 | null;
      this.phase = "ended";
    }
    // Projectiles: positions from the server; direction from their last two positions.
    const prev = new Map(this.projectiles.map((p) => [p.id, p]));
    this.projectiles = s.p.map((row) => {
      const d = decodeProj(row);
      const old = prev.get(d.id);
      const dx = old ? d.pos.x - old.pos.x : 0;
      const dy = old ? d.pos.y - old.pos.y : 0;
      const dz = old ? d.pos.z - old.pos.z : -1;
      const len = Math.hypot(dx, dy, dz) || 1;
      return {
        id: d.id,
        ownerId: "",
        weapon: d.weapon,
        pos: d.pos,
        dir: { x: dx / len, y: dy / len, z: dz / len },
        speed: 0,
        damage: 0,
        rangeLeft: 0,
        homingTargetId: null,
        turnRate: 0,
      };
    });
    if (s.e) this.events.push(...decodeEvents(s.e, this.idOf));
    this.snaps.push({ at: performance.now(), rows });
    if (this.snaps.length > 30) this.snaps.shift();
  }

  /** Reconciliation: take the server's own state, drop acknowledged inputs, replay the rest. */
  private onOwn(o: OwnState): void {
    this.serverOwn = o;
    const me = this.base.mechs.find((m) => m.id === this.playerId);
    if (!me) return;
    const ack = applyOwnState(me, o, this.idOf);
    this.pending = this.pending.filter((p) => p.seq > ack);
    let m: MechState = structuredClone(me);
    for (const p of this.pending) m = predictMotion(m, p.frame, TICK, this.base.mapId);
    this.predictedPrev = this.predicted ? { ...this.predicted, pos: { ...this.predicted.pos } } : m;
    this.predicted = m;
  }

  status(): string | null {
    if (this.error) return this.error;
    if (this.phase === "connecting" || this.phase === "lobby") return this.lobbyText;
    if (!this.playerId && this.phase === "live") return this.lobbyText;
    return null;
  }

  frame(frameDt: number, input: Input, inputEnabled: boolean): GameFrame | null {
    if (this.phase === "connecting" || this.phase === "lobby" || this.base.mechs.length === 0)
      return null;
    const me = this.base.mechs.find((m) => m.id === this.playerId);

    // Send one input per server tick and predict it locally.
    this.acc += frameDt;
    while (this.acc >= TICK) {
      this.acc -= TICK;
      if (!me || !this.predicted || me.destroyed || this.phase !== "live") continue;
      const f = inputEnabled
        ? input.frame(this.predicted)
        : {
            ...input.frame(this.predicted),
            fire: [false, false, false] as [boolean, boolean, boolean],
            throttleAxis: 0,
            legTurn: 0,
            jump: false,
          };
      const seq = ++this.seq;
      this.pending.push({ seq, frame: f });
      if (this.pending.length > 60) this.pending.shift();
      const packet = packInput(seq, f);
      if (LAG_MS > 0) setTimeout(() => this.room.send("input", packet), LAG_MS / 2);
      else this.room.send("input", packet);
      this.predictedPrev = this.predicted;
      this.predicted = predictMotion(this.predicted, f, TICK, this.base.mapId);
    }
    if (me && !this.predicted) this.predicted = this.predictedPrev = structuredClone(me);
    if (me?.destroyed) this.predicted = this.predictedPrev = structuredClone(me);

    // Everyone else: interpolate 100 ms in the past.
    const view: WorldState = {
      ...this.base,
      mechs: this.base.mechs.map((m) => ({ ...m, pos: { ...m.pos } })),
      projectiles: this.projectiles,
      events: [],
    };
    const t = performance.now() - INTERP_DELAY_MS - LAG_MS / 2;
    let a = this.snaps[0];
    let b = this.snaps[0];
    for (let k = 0; k < this.snaps.length - 1; k++) {
      if (this.snaps[k]!.at <= t && this.snaps[k + 1]!.at >= t) {
        a = this.snaps[k];
        b = this.snaps[k + 1];
        break;
      }
      if (this.snaps[k + 1]!.at < t) a = b = this.snaps[k + 1];
    }
    if (a && b) {
      const u = b.at > a.at ? Math.min(1, Math.max(0, (t - a.at) / (b.at - a.at))) : 1;
      const ang = (x: number, y: number) => x + Math.atan2(Math.sin(y - x), Math.cos(y - x)) * u;
      view.mechs.forEach((m, i) => {
        if (m.id === this.playerId) return;
        const ra = a!.rows.get(i);
        const rb = b!.rows.get(i);
        if (!ra || !rb || ra[8] !== rb[8]) return; // keep latest on state flips (death, respawn)
        m.pos = {
          x: (ra[1] + (rb[1] - ra[1]) * u) / 10,
          y: (ra[2] + (rb[2] - ra[2]) * u) / 10,
          z: (ra[3] + (rb[3] - ra[3]) * u) / 10,
        };
        m.legYaw = ang(ra[4] / 1000, rb[4] / 1000);
        m.torsoTwist = (ra[5] + (rb[5] - ra[5]) * u) / 1000;
        m.torsoPitch = (ra[6] + (rb[6] - ra[6]) * u) / 1000;
      });
    }

    // Own mech: between the last two predicted ticks.
    const i = view.mechs.findIndex((m) => m.id === this.playerId);
    if (i >= 0 && this.predicted && this.predictedPrev && !me!.destroyed) {
      const p0 = this.predictedPrev;
      const p1 = this.predicted;
      const u = Math.min(1, this.acc / TICK);
      const own = view.mechs[i]!;
      const lerp = (x: number, y: number) => x + (y - x) * u;
      own.pos = {
        x: lerp(p0.pos.x, p1.pos.x),
        y: lerp(p0.pos.y, p1.pos.y),
        z: lerp(p0.pos.z, p1.pos.z),
      };
      own.legYaw =
        p0.legYaw +
        Math.atan2(Math.sin(p1.legYaw - p0.legYaw), Math.cos(p1.legYaw - p0.legYaw)) * u;
      own.torsoTwist = lerp(p0.torsoTwist, p1.torsoTwist);
      own.torsoPitch = lerp(p0.torsoPitch, p1.torsoPitch);
      own.speed = p1.speed;
      own.throttle = p1.throttle;
      own.grounded = p1.grounded;
      own.jetting = p1.jetting;
      own.jumpFuel = p1.jumpFuel;
      own.inWater = p1.inWater;
    }
    const events = this.events;
    this.events = [];
    return { world: view, prev: view, alpha: 1, events };
  }

  paintOf(mechId: string): RosterEntry["paint"] {
    return this.roster.find((e) => e.id === mechId)?.paint ?? null;
  }

  leave(): void {
    void this.room?.leave();
  }

  get ownState(): OwnState | null {
    return this.serverOwn;
  }

  /** The latest server state as received (for dev checks). */
  get current(): WorldState {
    return this.base;
  }

  /** Inputs sent but not yet acknowledged by the server. */
  get unacked(): number {
    return this.pending.length;
  }
}
