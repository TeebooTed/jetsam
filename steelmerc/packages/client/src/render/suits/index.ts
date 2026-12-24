// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type * as THREE from "three";
import type { SuitBuilder, SuitPaint } from "./builder";
import type { SuitRig } from "./parts";
import { buildGull } from "./gull";
import { buildCorsair } from "./corsair";
import { buildBreakwater } from "./breakwater";
import { buildKraken } from "./kraken";

export interface SuitDef {
  id: "gull" | "corsair" | "breakwater" | "kraken";
  name: string;
  label: string;
  /** Uniform scale applied to the whole suit. Corsair is 1 and matches its hit boxes. */
  scale: number;
  paint: SuitPaint;
  /** Jump jet nozzles on the upper body, m (docs/game-design.md: Gull and Corsair have jets). */
  jets?: readonly (readonly [number, number, number])[];
  build: (b: SuitBuilder, legs: THREE.Group, torso: THREE.Group) => SuitRig;
}

/** Suit looks from the concept sheet. Cosmetic only; the paint bay replaces these in M3. */
export const SUITS: Record<SuitDef["id"], SuitDef> = {
  gull: {
    id: "gull",
    name: "Gull",
    label: "Light / 25 t",
    scale: 0.82,
    paint: {
      primary: "#2c2f34",
      secondary: "#c7cacc",
      accent: "#e8c21a",
      glow: "#38a8ff",
      tip: "#d0d3d6",
      number: "",
    },
    jets: [
      [-0.65, 5.3, 1.45],
      [0.3, 5.3, 1.45],
    ],
    build: buildGull,
  },
  corsair: {
    id: "corsair",
    name: "Corsair",
    label: "Medium / 45 t",
    scale: 1,
    paint: {
      primary: "#2f4f86",
      secondary: "#b3b8be",
      accent: "#e0762a",
      glow: "#3aa6ff",
      tip: "#c9cdd2",
      number: "07",
    },
    jets: [
      [-0.6, 5.9, 1.6],
      [0.6, 5.9, 1.6],
    ],
    build: buildCorsair,
  },
  breakwater: {
    id: "breakwater",
    name: "Breakwater",
    label: "Heavy / 70 t",
    scale: 1.12,
    paint: {
      primary: "#3b4935",
      secondary: "#5f6859",
      accent: "#d8742a",
      glow: "#3aa6ff",
      tip: "#cfcfcf",
      number: "03",
    },
    build: buildBreakwater,
  },
  kraken: {
    id: "kraken",
    name: "Kraken",
    label: "Assault / 95 t",
    scale: 1.22,
    paint: {
      primary: "#34373c",
      secondary: "#4b4f56",
      accent: "#a8322a",
      glow: "#3aa6ff",
      tip: "#d4382c",
      number: "01",
    },
    build: buildKraken,
  },
};

/** Target-range dummies: Corsair suits in a muted range-target scheme. */
export const DUMMY_PAINT: SuitPaint = {
  primary: "#6f6b58",
  secondary: "#8d8a7a",
  accent: "#e3c23a",
  glow: "#ff5a36",
  tip: "#b9b9b9",
  number: "",
};

export type { SuitPaint, SuitRig };

/** CPU paint variants so a lobby of the same suit doesn't look cloned. Cosmetic only. */
const CPU_SCHEMES: Pick<SuitPaint, "primary" | "secondary" | "accent">[] = [
  { primary: "#7a3b2e", secondary: "#a8a39a", accent: "#e2b33c" },
  { primary: "#2f5d5a", secondary: "#9fb0ac", accent: "#e46f2b" },
  { primary: "#4a4f6b", secondary: "#b6b2a6", accent: "#d64b3b" },
  { primary: "#6b6a3a", secondary: "#8e8b74", accent: "#f0d24a" },
  { primary: "#5a3550", secondary: "#a9a1a8", accent: "#55c2c9" },
  { primary: "#3b3f45", secondary: "#c9c3b6", accent: "#79b84a" },
];

export function cpuPaint(suitId: SuitDef["id"], mechId: string): SuitPaint {
  let h = 0;
  for (let i = 0; i < mechId.length; i++) h = (h * 31 + mechId.charCodeAt(i)) >>> 0;
  return { ...SUITS[suitId].paint, ...CPU_SCHEMES[h % CPU_SCHEMES.length]!, number: "" };
}
