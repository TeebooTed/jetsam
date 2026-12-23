// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { CALLSIGN_MAX } from "../constants/paint";

/**
 * Callsign filter (game-design.md › Paint: "Filter for offensive words"). Look-alike characters
 * are mapped to letters first. Two lists keep false positives down (no "Scunthorpe problem"):
 * STEMS are blocked anywhere, even inside a word or with letters stretched ("FUUUCK"); WORDS are
 * blocked only as a whole word or as the whole callsign with spaces removed ("S E X"). Short and
 * conservative; extend as reports come in.
 */
const STEMS = [
  "fuck",
  "shit",
  "cunt",
  "nigg",
  "bitch",
  "whore",
  "slut",
  "twat",
  "wank",
  "jizz",
  "hitler",
  "nazi",
  "molest",
  "faggot",
];
const WORDS = [
  "dick",
  "cock",
  "pussy",
  "penis",
  "vagina",
  "anal",
  "anus",
  "rape",
  "rapist",
  "kkk",
  "fag",
  "fags",
  "retard",
  "spic",
  "chink",
  "kike",
  "wetback",
  "tranny",
  "porn",
  "sex",
  "sexy",
  "tits",
  "titty",
  "cum",
  "arse",
  "ass",
  "asshole",
  "bastard",
  "bollocks",
  "pedo",
  "nonce",
  "boob",
  "boobs",
  "dildo",
  "milf",
  "negro",
];

const LEET: Record<string, string> = {
  "0": "o",
  "1": "i",
  "!": "i",
  "3": "e",
  "4": "a",
  "@": "a",
  "5": "s",
  $: "s",
  "7": "t",
  "8": "b",
  "9": "g",
};

export function normalizeCallsign(raw: string): string {
  return raw.trim().replace(/\s+/g, " ").toUpperCase();
}

const deleet = (s: string) => [...s.toLowerCase()].map((c) => LEET[c] ?? c).join("");
const collapse = (s: string) => s.replace(/(.)\1+/g, "$1");

function offensive(callsign: string): boolean {
  const letters = deleet(callsign).replace(/[^a-z]/g, "");
  const stretched = collapse(letters);
  if (STEMS.some((w) => letters.includes(w) || stretched.includes(collapse(w)))) return true;
  const words = deleet(callsign)
    .split(/[^a-z]+/)
    .filter(Boolean);
  return [...words, letters].some((w) => WORDS.includes(w) || WORDS.includes(collapse(w)));
}

export type CallsignError = "empty" | "too_long" | "bad_characters" | "offensive";

/** Allowed: letters, digits, space, hyphen, period, up to 12 characters. */
export function checkCallsign(raw: string): CallsignError | null {
  const c = normalizeCallsign(raw);
  if (!c) return "empty";
  if (c.length > CALLSIGN_MAX) return "too_long";
  if (!/^[A-Z0-9 .-]+$/.test(c)) return "bad_characters";
  if (offensive(c)) return "offensive";
  return null;
}
