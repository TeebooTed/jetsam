// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 5185,
    strictPort: true,
    // The game server and the leaderboard behind the same address, so phones on the Wi-Fi reach them too.
    proxy: {
      "/ws": { target: "ws://localhost:5186", ws: true },
      "/api": "http://localhost:5186",
      "/auth": "http://localhost:5186",
      "/lb": { target: "http://localhost:5187", rewrite: (p) => p.replace(/^\/lb/, "") },
    },
  },
  // Relative paths, so a build works from any folder (or a hosted page).
  base: "./",
  build: { target: "es2022" },
});
