// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 5180,
    strictPort: true,
    // The game server (packages/server) behind the same address, so phones on the Wi-Fi reach it too.
    proxy: {
      "/ws": { target: "ws://localhost:5181", ws: true },
      "/api": "http://localhost:5181",
      "/auth": "http://localhost:5181",
      "/lb": { target: "http://localhost:5182", rewrite: (p) => p.replace(/^\/lb/, "") },
    },
  },
  // Relative paths, so a build works from any folder (or a hosted page).
  base: "./",
  // ES2022: top-level await starts PixiJS; every current phone browser supports it.
  build: { target: "es2022" },
});
