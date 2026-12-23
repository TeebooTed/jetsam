// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** Party codes and pings. In memory only: a party is just a code friends share. */
export const PARTY_CODE_LENGTH = 5;
/** No vowels or look-alikes, so codes never spell words and are easy to read out. */
const ALPHABET = "BCDFGHJKMNPQRTVWXZ346789";

export function newPartyCode(random: () => number): string {
  let s = "";
  for (let i = 0; i < PARTY_CODE_LENGTH; i++) s += ALPHABET[Math.floor(random() * ALPHABET.length)];
  return s;
}

/** A clean party code, or "" (public matchmaking) if it isn't one. */
export function parsePartyCode(v: unknown): string {
  if (typeof v !== "string") return "";
  const s = v.trim().toUpperCase();
  return s.length === PARTY_CODE_LENGTH && [...s].every((c) => ALPHABET.includes(c)) ? s : "";
}

/** A ping: a spot, or a suit (by roster index). Server → client adds who sent it. */
export interface PingMessage {
  x: number;
  y: number;
  z: number;
  target: number | null;
}
export const PING_INTERVAL = 0.8; // s between one player's pings
export const PING_LIFE = 6; // s on screen

export function parsePing(v: unknown, mapSize: number, seats: number): PingMessage | null {
  const p = v as PingMessage | null;
  if (!p || typeof p !== "object") return null;
  const lim = mapSize / 2;
  if (![p.x, p.y, p.z].every((n) => typeof n === "number" && Number.isFinite(n))) return null;
  if (Math.abs(p.x) > lim || Math.abs(p.z) > lim || Math.abs(p.y) > 300) return null;
  const t = p.target;
  const target = Number.isInteger(t) && t! >= 0 && t! < seats ? t : null;
  return { x: p.x, y: p.y, z: p.z, target };
}
