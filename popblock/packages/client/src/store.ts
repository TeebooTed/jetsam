// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * Browser storage that never throws: some frames (embedded pages, private modes) refuse it, and
 * the game must still run, just without remembering anything.
 */
export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}
export function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* not remembered on this device */
  }
}
