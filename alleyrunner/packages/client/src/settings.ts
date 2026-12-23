// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * Player settings: sound, haptics and reduced motion, each with its own switch. Guests keep them in
 * this browser; logged-in players' come from the game's settings file in their pod (step 7), and
 * changes go back there. Reduced motion starts from the device's.
 */
export interface Settings {
  sound: boolean;
  haptics: boolean;
  reducedMotion: boolean;
}
const KEY = "alleyrunner.settings";

function load(): Settings {
  const base: Settings = {
    sound: true,
    haptics: true,
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
  };
  try {
    return { ...base, ...(JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Settings>) };
  } catch {
    return base;
  }
}

export const settings: Settings = load();

export function setSetting<K extends keyof Settings>(k: K, v: Settings[K]): void {
  settings[k] = v;
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    /* not remembered on this device */
  }
}

/** Settings from the player's pod replace this browser's. */
export function applySettings(from: Partial<Settings>): void {
  for (const k of ["sound", "haptics", "reducedMotion"] as const)
    if (typeof from[k] === "boolean") settings[k] = from[k]!;
}

export function buzz(pattern: number | number[]): void {
  if (!settings.haptics || !("vibrate" in navigator)) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    /* ignored */
  }
}
