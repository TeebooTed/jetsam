// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { WEAPONS, type WeaponId } from "../constants/weapons";
import { ZONE_IDS, type ZoneId } from "../constants/zones";
import type {
  InputFrame,
  MatchState,
  MechState,
  Projectile,
  SimEvent,
  Vec3,
  WorldState,
} from "../types";

/**
 * Compact match snapshots (architecture.md: under 20 KB/s per client). Pure data transforms
 * shared by server and client; the transport lives in packages/server and packages/client.
 * Numbers are quantized to integers: positions to decimeters, angles to milliradians.
 */

export const NET_TICK_RATE = 20;
const WEAPON_IDS = Object.keys(WEAPONS) as WeaponId[];
const q = (v: number, s: number) => Math.round(v * s);

/** Sent when someone joins or leaves: who is in the match and what they pilot. */
export interface RosterEntry {
  i: number;
  id: string;
  name: string;
  kind: MechState["kind"];
  team: 0 | 1 | null;
  defId: string;
  config: MechState["config"];
  /** Paint scheme (cosmetic; validated by the hangar when it was saved). */
  paint: {
    primary: string;
    secondary: string;
    accent: string;
    pattern: string;
    callsign: string;
    emblem: string;
  } | null;
}

/** Per-mech public state, quantized: [i, x, y, z, legYaw, twist, pitch, speed, flags, heat%, throttle%]. */
export type MechRow = [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];
/** Zones: [i, ...armor×10 and structure×10 for each zone in ZONE_IDS order]. Only sent on change. */
export type ZoneRow = number[];
/** Projectile: [id, x, y, z, weaponIndex]. */
export type ProjRow = [number, number, number, number, number];

export interface Snapshot {
  /** Server tick. */
  t: number;
  /** Match clock, seconds × 10. */
  c: number;
  m: MechRow[];
  z?: ZoneRow[];
  p: ProjRow[];
  /** Events, encoded by encodeEvents. */
  e?: number[][];
  /** Objectives: [owner (−1 none), progress × 100]. */
  o?: [number, number][];
  /** Scores [i, kills, deaths] and respawn timers [i, s×10]; sent when they change. */
  s?: [number, number, number][];
  r?: [number, number][];
  ended?: boolean;
  winner?: number | null;
  /** Survival: [wave, phase (0 intermission, 1 fighting), next wave in s × 10, waves cleared]. */
  sv?: [number, number, number, number];
}

/**
 * The receiving player's own details (per-client): last input processed, heat, jets, weapons,
 * lock. Packed as [ack, heat×10, shutdown×10, jumpFuel×100, vy×100, flags, chainBits, lockIdx,
 * lockTime×100, targetIdx, ...per weapon (cooldown×100, charge×100, ammo or −1)].
 */
export type OwnState = number[];
const q100 = (v: number) => Math.round(v * 100);

const FLAGS = ["destroyed", "grounded", "jetting", "inWater", "overriding"] as const;

export function mechRow(i: number, m: MechState): MechRow {
  let flags = 0;
  FLAGS.forEach((f, b) => {
    if (m[f]) flags |= 1 << b;
  });
  if (m.shutdown > 0) flags |= 1 << 5;
  return [
    i,
    q(m.pos.x, 10),
    q(m.pos.y, 10),
    q(m.pos.z, 10),
    q(m.legYaw, 1000),
    q(m.torsoTwist, 1000),
    q(m.torsoPitch, 1000),
    q(m.speed, 10),
    flags,
    q(m.heat, 10),
    q(m.throttle, 100),
  ];
}

export function zoneRow(i: number, m: MechState): ZoneRow {
  const row = [i];
  for (const z of ZONE_IDS) row.push(q(m.zones[z].armor, 10), q(m.zones[z].structure, 10));
  return row;
}

export function projRow(p: Projectile): ProjRow {
  return [p.id, q(p.pos.x, 10), q(p.pos.y, 10), q(p.pos.z, 10), WEAPON_IDS.indexOf(p.weapon)];
}

/** Apply a mech row onto a client-side copy of the mech. */
export function applyMechRow(m: MechState, r: MechRow): void {
  m.pos = { x: r[1] / 10, y: r[2] / 10, z: r[3] / 10 };
  m.legYaw = r[4] / 1000;
  m.torsoTwist = r[5] / 1000;
  m.torsoPitch = r[6] / 1000;
  m.speed = r[7] / 10;
  const f = r[8];
  FLAGS.forEach((name, b) => {
    (m as unknown as Record<string, boolean>)[name] = (f & (1 << b)) !== 0;
  });
  m.shutdown = f & (1 << 5) ? Math.max(m.shutdown, 0.1) : 0;
  m.heat = r[9] / 10;
  m.throttle = r[10] / 100;
}

export function applyZoneRow(m: MechState, r: ZoneRow): void {
  ZONE_IDS.forEach((z: ZoneId, k) => {
    m.zones[z].armor = r[1 + k * 2]! / 10;
    m.zones[z].structure = r[2 + k * 2]! / 10;
  });
}

export function decodeProj(r: ProjRow): { id: number; pos: Vec3; weapon: WeaponId } {
  return {
    id: r[0],
    pos: { x: r[1] / 10, y: r[2] / 10, z: r[3] / 10 },
    weapon: WEAPON_IDS[r[4]] ?? "autocannon",
  };
}

export function ownState(
  m: MechState,
  ack: number,
  indexOf: (id: string | null) => number,
): OwnState {
  const flags = (m.overriding ? 1 : 0) | (m.grounded ? 2 : 0) | (m.lock.locked ? 4 : 0);
  const chain = m.groups.reduce((a, g, i) => a | (g.chain ? 1 << i : 0), 0);
  const out = [
    ack,
    q(m.heat, 10),
    q(m.shutdown, 10),
    q100(m.jumpFuel),
    q100(m.vy),
    flags,
    chain,
    indexOf(m.lock.targetId),
    q100(m.lock.time),
    indexOf(m.targetId),
  ];
  for (const w of m.weapons) out.push(q100(w.cooldown), q100(w.charge), w.ammo ?? -1);
  return out;
}

/** Apply own state onto the client's copy of its mech. Returns the acked input seq. */
export function applyOwnState(
  m: MechState,
  o: OwnState,
  idOf: (i: number) => string | null,
): number {
  m.heat = o[1]! / 10;
  m.shutdown = o[2]! / 10;
  m.jumpFuel = o[3]! / 100;
  m.vy = o[4]! / 100;
  m.overriding = (o[5]! & 1) !== 0;
  m.grounded = (o[5]! & 2) !== 0;
  m.groups.forEach((g, i) => (g.chain = (o[6]! & (1 << i)) !== 0));
  m.lock = { targetId: idOf(o[7]!), time: o[8]! / 100, locked: (o[5]! & 4) !== 0 };
  m.targetId = idOf(o[9]!);
  m.weapons.forEach((w, i) => {
    const b = 10 + i * 3;
    if (o[b] === undefined) return;
    w.cooldown = o[b]! / 100;
    w.charge = o[b + 1]! / 100;
    w.ammo = o[b + 2]! < 0 ? null : o[b + 2]!;
  });
  return o[0]!;
}

/**
 * Events as small integer arrays: [kind, ...]. Mech and weapon ids become indexes, points become
 * decimeters, and a shot's start point is dropped (the client puts it at the mech's muzzle).
 */
const EV = [
  "shot",
  "charge",
  "hit",
  "impact",
  "zone_destroyed",
  "mech_destroyed",
  "shutdown",
  "respawn",
  "match_end",
  "wave",
] as const;

export function encodeEvents(
  events: readonly SimEvent[],
  indexOf: (id: string | null) => number,
): number[][] {
  const v = (p: Vec3) => [q(p.x, 10), q(p.y, 10), q(p.z, 10)];
  const w = (id: WeaponId) => WEAPON_IDS.indexOf(id);
  const z = (id: ZoneId) => ZONE_IDS.indexOf(id);
  return events.map((e) => {
    const k = EV.indexOf(e.type);
    switch (e.type) {
      case "shot":
        return [k, indexOf(e.mechId), w(e.weapon), e.mount, ...v(e.to)];
      case "charge":
        return [k, indexOf(e.mechId), e.mount];
      case "hit":
        return [
          k,
          indexOf(e.mechId),
          z(e.zone),
          w(e.weapon),
          q(e.damage, 10),
          ...v(e.point),
          indexOf(e.by),
        ];
      case "impact":
        return [k, w(e.weapon), ...v(e.point)];
      case "zone_destroyed":
        return [k, indexOf(e.mechId), z(e.zone)];
      case "mech_destroyed":
        return [k, indexOf(e.mechId), indexOf(e.killerId)];
      case "shutdown":
      case "respawn":
        return [k, indexOf(e.mechId)];
      case "match_end":
        return [k];
      case "wave":
        return [k, e.wave];
    }
  });
}

/** Decode events. A shot's `from` is set to its `to`; the client replaces it with the muzzle. */
export function decodeEvents(
  rows: readonly number[][],
  idOf: (i: number) => string | null,
): SimEvent[] {
  const out: SimEvent[] = [];
  const v = (r: readonly number[], o: number): Vec3 => ({
    x: r[o]! / 10,
    y: r[o + 1]! / 10,
    z: r[o + 2]! / 10,
  });
  const wid = (i: number) => WEAPON_IDS[i] ?? "autocannon";
  const zid = (i: number) => ZONE_IDS[i] ?? "center_torso";
  for (const r of rows) {
    const kind = EV[r[0]!];
    const mech = idOf(r[1] ?? -1) ?? "";
    switch (kind) {
      case "shot": {
        const to = v(r, 4);
        out.push({ type: "shot", mechId: mech, weapon: wid(r[2]!), mount: r[3]!, from: to, to });
        break;
      }
      case "charge":
        out.push({ type: "charge", mechId: mech, mount: r[2]! });
        break;
      case "hit":
        out.push({
          type: "hit",
          mechId: mech,
          zone: zid(r[2]!),
          weapon: wid(r[3]!),
          damage: r[4]! / 10,
          point: v(r, 5),
          by: idOf(r[8] ?? -1),
        });
        break;
      case "impact":
        out.push({ type: "impact", weapon: wid(r[1]!), point: v(r, 2) });
        break;
      case "zone_destroyed":
        out.push({ type: "zone_destroyed", mechId: mech, zone: zid(r[2]!) });
        break;
      case "mech_destroyed":
        out.push({ type: "mech_destroyed", mechId: mech, killerId: idOf(r[2]!) });
        break;
      case "shutdown":
      case "respawn":
        out.push({ type: kind, mechId: mech });
        break;
      case "match_end":
        out.push({ type: "match_end" });
        break;
      case "wave":
        out.push({ type: "wave", wave: r[1]! });
        break;
    }
  }
  return out;
}

/** Kept for local (non-network) use: trims Vec3 precision. */
export function compactEvents(events: readonly SimEvent[]): SimEvent[] {
  const r = (v: Vec3) => ({
    x: Math.round(v.x * 10) / 10,
    y: Math.round(v.y * 10) / 10,
    z: Math.round(v.z * 10) / 10,
  });
  return events.map((e) => {
    if (e.type === "shot") return { ...e, from: r(e.from), to: r(e.to) };
    if (e.type === "hit" || e.type === "impact") return { ...e, point: r(e.point) };
    return e;
  });
}

/** Input upload: one frame per server tick, booleans packed into a bitmask. */
export type InputPacket = [
  seq: number,
  throttleAxis: number,
  legTurn: number,
  aimYaw: number,
  aimPitch: number,
  bits: number,
];

export function packInput(seq: number, f: InputFrame): InputPacket {
  let bits = 0;
  const flags = [
    f.fire[0],
    f.fire[1],
    f.fire[2],
    f.toggleChain[0],
    f.toggleChain[1],
    f.toggleChain[2],
    f.jump,
    f.override,
    f.zeroThrottle,
  ];
  flags.forEach((v, b) => {
    if (v) bits |= 1 << b;
  });
  return [
    seq,
    Math.round(f.throttleAxis),
    Math.round(f.legTurn * 100) / 100,
    Math.round(f.aimYaw * 10000) / 10000,
    Math.round(f.aimPitch * 10000) / 10000,
    bits,
  ];
}

/** Decode and sanitize an input packet from a client (never trust it beyond the input ranges). */
export function unpackInput(p: unknown): { seq: number; frame: InputFrame } | null {
  if (
    !Array.isArray(p) ||
    p.length !== 6 ||
    !p.every((v) => typeof v === "number" && Number.isFinite(v))
  )
    return null;
  const [seq, thr, turn, yaw, pitch, bits] = p as InputPacket;
  const b = (n: number) => (bits & (1 << n)) !== 0;
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  return {
    seq: Math.floor(seq),
    frame: {
      throttleAxis: clamp(Math.round(thr), -1, 1),
      legTurn: clamp(turn, -1, 1),
      aimYaw: yaw,
      aimPitch: clamp(pitch, -Math.PI / 2, Math.PI / 2),
      fire: [b(0), b(1), b(2)],
      toggleChain: [b(3), b(4), b(5)],
      jump: b(6),
      override: b(7),
      zeroThrottle: b(8),
    },
  };
}

/** Score and respawn rows. */
export function scoreRows(
  match: MatchState,
  indexOf: (id: string) => number,
): [number, number, number][] {
  return Object.entries(match.scores).map(([id, s]) => [indexOf(id), s.kills, s.deaths]);
}

export function respawnRows(
  match: MatchState,
  indexOf: (id: string) => number,
): [number, number][] {
  return Object.entries(match.respawnIn).map(([id, s]) => [indexOf(id), Math.ceil(s * 10)]);
}

export type { WorldState };
