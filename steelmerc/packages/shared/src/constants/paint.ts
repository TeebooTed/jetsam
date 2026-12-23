// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** game-design.md › Paint. */
export const PATTERNS = ["solid", "split", "stripes", "camo"] as const;
export type Pattern = (typeof PATTERNS)[number];

/** The starter set of 8 original emblems. */
export const EMBLEMS = [
  "anchor",
  "gull",
  "trident",
  "compass",
  "wave",
  "star",
  "gear",
  "lighthouse",
] as const;
export type Emblem = (typeof EMBLEMS)[number];

export const CALLSIGN_MAX = 12;
export const MAX_SCHEMES_PER_MECH = 5;

/** Preset palettes offered in the paint bay (players can also pick any hex color). */
export const PRESET_PALETTES: readonly {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}[] = [
  { name: "Harbor", primary: "#2F4F86", secondary: "#B3B8BE", accent: "#E0762A" },
  { name: "Seafoam", primary: "#8FD4BC", secondary: "#C2A27A", accent: "#1E4A43" },
  { name: "Gull", primary: "#2C2F34", secondary: "#C7CACC", accent: "#E8C21A" },
  { name: "Kelp", primary: "#3B4935", secondary: "#5F6859", accent: "#D8742A" },
  { name: "Ironclad", primary: "#34373C", secondary: "#4B4F56", accent: "#A8322A" },
  { name: "Driftwood", primary: "#8A7458", secondary: "#D9CCB4", accent: "#3D5A6C" },
];
