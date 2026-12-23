// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * Player settings: sound, haptics and reduced motion, each with its own switch.
 * Kept in this browser for now (a client setting); in step 5 they move to the game's settings
 * file in the player's pod, and `reducedMotion` will come from the pod when spec v0.2 adds it.
 * Reduced motion starts from the device's own setting.
 */

export interface Settings {
  sound: boolean;
  haptics: boolean;
  reducedMotion: boolean;
  /** The look each run starts in (a theme id). */
  startLook: string;
}

import { load as loadStored, save } from "./store";

const KEY = "popblock.settings";

function load(): Settings {
  const base: Settings = {
    sound: true,
    haptics: true,
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    startLook: "sea-glass",
  };
  return { ...base, ...loadStored<Partial<Settings>>(KEY, {}) };
}

export const settings: Settings = load();
const listeners: (() => void)[] = [];

export function setSetting<K extends keyof Settings>(k: K, v: Settings[K]): void {
  settings[k] = v;
  save(KEY, settings);
  for (const l of listeners) l();
}
export function onSettings(fn: () => void): void {
  listeners.push(fn);
}
