// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { defineConfig } from "vite";

const server = `http://localhost:${process.env.STEELMERC_SERVER_PORT ?? 3002}`;

export default defineConfig({
  // The Jetsam port serves the game under /play/steelmerc/ (scripts/bundle.mjs sets this).
  base: process.env.STEELMERC_BASE ?? "/",
  server: {
    port: 5173,
    open: false,
    // Login and the player API live on the Steelmerc server; same origin keeps the session cookie simple.
    proxy: { "/auth": server, "/api": server },
  },
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: {
        main: new URL("./index.html", import.meta.url).pathname,
        suits: new URL("./suits.html", import.meta.url).pathname,
      },
    },
  },
});
