// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Which pod to reconnect to. Kept apart from pod.js so games load no pod code until it's needed.
export const REMEMBER = "jetsam:pod"; // { webId, issuer, games }, never tokens

export function remembered() {
  try {
    return JSON.parse(localStorage.getItem(REMEMBER));
  } catch {
    return null;
  }
}
