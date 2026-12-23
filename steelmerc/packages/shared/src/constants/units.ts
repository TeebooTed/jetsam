// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** Design docs give speeds in km/h; code uses m/s. */
export const KMH_TO_MS = 1 / 3.6;
export const DEG = Math.PI / 180;

/** Fixed simulation timesteps (architecture.md). */
export const CLIENT_DT = 1 / 60;
export const SERVER_DT = 1 / 20;

export const GRAVITY = 9.81; // m/s²
