// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { isSavePayload, newSave, type SavePayload } from "@alleyrunner/shared";

/**
 * The player's progress (caps, bests, outfits, strike styles, upgrades), kept in this browser until
 * step 7 moves it into the player's pod as a save signed by the game server.
 */
const KEY = "alleyrunner.save";

export function loadSave(): SavePayload {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as unknown;
    if (isSavePayload(raw)) return { ...newSave(), ...raw };
  } catch {
    /* fresh save */
  }
  return newSave();
}

export function storeSave(s: SavePayload): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* not remembered on this device */
  }
}
