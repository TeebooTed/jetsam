// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { OUTFITS, STRIKE_STYLES, UPGRADE_MAX, UPGRADE_PRICES } from "./constants";
import type { Upgrades } from "./run";

/**
 * The player's progress between runs (docs/game-plan.md › Rewards; › How it plugs into Jetsam):
 * the bottle-cap balance, best distance and score, owned and equipped outfits and strike styles,
 * and power-up upgrades. Kept in the browser until step 7, then signed into the player's pod by
 * the game server. Only these pure functions change it.
 */

export type OutfitId = (typeof OUTFITS)[number]["id"];
export type StyleId = (typeof STRIKE_STYLES)[number]["id"];

export interface SavePayload {
  caps: number;
  best: { distance: number; score: number };
  owned: { outfits: OutfitId[]; styles: StyleId[] };
  equipped: { runner: string; outfit: OutfitId; style: StyleId };
  upgrades: Upgrades;
  runs: number;
  /** Lifetime totals (for achievements). */
  totals: { distance: number; rats: number; thugs: number; muggers: number };
  /** Days the Daily Alley was played (step 6). */
  dailyDays: string[];
}

export function newSave(): SavePayload {
  return {
    caps: 0,
    best: { distance: 0, score: 0 },
    owned: { outfits: ["standard"], styles: ["fists"] },
    equipped: { runner: "cargo", outfit: "standard", style: "fists" },
    upgrades: { spring: 0, skate: 0, magnet: 0, whistle: 0 },
    runs: 0,
    totals: { distance: 0, rats: 0, thugs: 0, muggers: 0 },
    dailyDays: [],
  };
}

export function isSavePayload(p: unknown): p is SavePayload {
  if (!p || typeof p !== "object") return false;
  const s = p as SavePayload;
  const n = (v: unknown) => typeof v === "number" && Number.isFinite(v) && v >= 0;
  return (
    n(s.caps) &&
    n(s.best?.distance) &&
    n(s.best?.score) &&
    Array.isArray(s.owned?.outfits) &&
    Array.isArray(s.owned?.styles) &&
    typeof s.equipped?.outfit === "string" &&
    ["spring", "skate", "magnet", "whistle"].every((k) =>
      n((s.upgrades as unknown as Record<string, number>)?.[k]),
    ) &&
    n(s.runs) &&
    Array.isArray(s.dailyDays)
  );
}

export interface RunSummary {
  caps: number;
  score: number;
  distance: number;
  defeated: { rat: number; thug: number; mugger: number };
}

/** A finished run: caps carry over; bests and totals update. */
export function applyRun(
  save: SavePayload,
  r: RunSummary,
): { save: SavePayload; newBest: { distance: boolean; score: boolean } } {
  const s = structuredCopy(save);
  s.caps += Math.max(0, Math.floor(r.caps));
  const newBest = { distance: r.distance > s.best.distance, score: r.score > s.best.score };
  s.best.distance = Math.max(s.best.distance, Math.floor(r.distance));
  s.best.score = Math.max(s.best.score, Math.floor(r.score));
  s.runs++;
  s.totals.distance += Math.floor(r.distance);
  s.totals.rats += r.defeated.rat;
  s.totals.thugs += r.defeated.thug;
  s.totals.muggers += r.defeated.mugger;
  return { save: s, newBest };
}

export type ShopItem =
  | { kind: "outfit"; id: OutfitId }
  | { kind: "style"; id: StyleId }
  | { kind: "upgrade"; id: keyof Upgrades };

export type BuyError = "unknown" | "owned" | "maxed" | "too_few_caps";

/** The price of the next purchase of an item (null if it can't be bought). */
export function priceOf(save: SavePayload, item: ShopItem): number | null {
  if (item.kind === "outfit") {
    const o = OUTFITS.find((x) => x.id === item.id);
    return o && !save.owned.outfits.includes(o.id) ? o.price : null;
  }
  if (item.kind === "style") {
    const o = STRIKE_STYLES.find((x) => x.id === item.id);
    return o && !save.owned.styles.includes(o.id) ? o.price : null;
  }
  const lvl = save.upgrades[item.id];
  return lvl === undefined || lvl >= UPGRADE_MAX ? null : UPGRADE_PRICES[lvl]!;
}

/** Spend caps on an item. Outfits and styles are also equipped when bought. */
export function buy(
  save: SavePayload,
  item: ShopItem,
): { ok: true; save: SavePayload } | { ok: false; error: BuyError } {
  const known =
    item.kind === "outfit"
      ? OUTFITS.some((o) => o.id === item.id)
      : item.kind === "style"
        ? STRIKE_STYLES.some((o) => o.id === item.id)
        : item.id in save.upgrades;
  if (!known) return { ok: false, error: "unknown" };
  const price = priceOf(save, item);
  if (price === null) return { ok: false, error: item.kind === "upgrade" ? "maxed" : "owned" };
  if (save.caps < price) return { ok: false, error: "too_few_caps" };
  const s = structuredCopy(save);
  s.caps -= price;
  if (item.kind === "outfit") {
    s.owned.outfits.push(item.id);
    s.equipped.outfit = item.id;
  } else if (item.kind === "style") {
    s.owned.styles.push(item.id);
    s.equipped.style = item.id;
  } else s.upgrades[item.id]++;
  return { ok: true, save: s };
}

/** Wear an owned outfit or strike style, or pick a runner. */
export function equip(
  save: SavePayload,
  what: "outfit" | "style" | "runner",
  id: string,
): SavePayload {
  const s = structuredCopy(save);
  if (what === "outfit" && s.owned.outfits.includes(id as OutfitId))
    s.equipped.outfit = id as OutfitId;
  if (what === "style" && s.owned.styles.includes(id as StyleId)) s.equipped.style = id as StyleId;
  if (what === "runner" && (id === "cargo" || id === "joggers")) s.equipped.runner = id;
  return s;
}

const structuredCopy = <T>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
