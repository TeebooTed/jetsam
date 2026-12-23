// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { settings } from "./settings";

/**
 * Phone haptics through the Vibration API (Android browsers; iOS Safari ignores it, so iPhones
 * get sound only until the app is wrapped natively).
 */
function buzz(p: number | number[]): void {
  if (!settings.haptics || !("vibrate" in navigator)) return;
  try {
    navigator.vibrate(p);
  } catch {
    /* some browsers throw before the first tap */
  }
}

export const haptics = {
  /** Picking up a piece. */
  tap: () => buzz(8),
  /** Placing a piece. */
  place: () => buzz(14),
  /** A line clear, a little stronger per line. */
  clear: (lines: number) => buzz(Math.min(60, 18 + lines * 10)),
  /** Board clear: a strong buzz. */
  big: () => buzz([60, 40, 120]),
  over: () => buzz([30, 60, 30]),
};
