// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["**/dist/**", "**/node_modules/**", ".pod-data/**", ".server-data/**"] },
  {
    // Browser-driven checks (scripts/*.cjs): Node, plus code that runs inside the page.
    files: ["**/*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        require: "readonly",
        module: "readonly",
        process: "readonly",
        console: "readonly",
        fetch: "readonly",
        setTimeout: "readonly",
        window: "readonly",
        document: "readonly",
        navigator: "readonly",
      },
    },
  },
  {
    // The service worker.
    files: ["packages/client/public/sw.js"],
    languageOptions: {
      globals: {
        self: "readonly",
        caches: "readonly",
        fetch: "readonly",
        location: "readonly",
        URL: "readonly",
      },
    },
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  {
    // Node scripts (dev keys, the local test pod).
    files: ["**/*.mjs"],
    languageOptions: {
      globals: {
        process: "readonly",
        console: "readonly",
        fetch: "readonly",
        setTimeout: "readonly",
        URL: "readonly",
      },
    },
  },
  {
    // The rules are pure and replayable: no rendering, DOM, network, clock or unseeded randomness.
    files: ["packages/shared/**/*.ts"],
    rules: {
      "no-restricted-imports": ["error", { patterns: ["pixi.js", "pixi.js/*"] }],
      "no-restricted-globals": [
        "error",
        "window",
        "document",
        "fetch",
        "localStorage",
        "performance",
        "requestAnimationFrame",
      ],
      "no-restricted-properties": [
        "error",
        { object: "Math", property: "random", message: "Use the seeded generator in the game." },
        { object: "Date", property: "now", message: "Time comes from the server, not the rules." },
      ],
    },
  },
  // After the TypeScript rules: CommonJS scripts load Playwright with require().
  { files: ["**/*.cjs"], rules: { "@typescript-eslint/no-require-imports": "off" } },
);
