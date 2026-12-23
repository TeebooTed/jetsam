// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import js from "@eslint/js";
import tseslint from "typescript-eslint";

// Built-in math that can differ between browsers (docs/game-plan.md › Tech approach, Determinism).
const NONDETERMINISTIC_MATH = [
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "atan2",
  "sinh",
  "cosh",
  "tanh",
  "asinh",
  "acosh",
  "atanh",
  "exp",
  "expm1",
  "log",
  "log1p",
  "log2",
  "log10",
  "pow",
  "cbrt",
  "hypot",
  "random",
].map((property) => ({
  object: "Math",
  property,
  message:
    "Not deterministic across browsers: the simulation must replay exactly. Use the fixed versions in fixedmath.ts.",
}));

export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/node_modules/**",
      ".server-data/**",
      ".pod-data/**",
      "**/public/basis/**",
    ],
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
    // The simulation is pure and replayable: no rendering, DOM, network, clock or browser-dependent math.
    files: ["packages/shared/**/*.ts"],
    rules: {
      "no-restricted-imports": ["error", { patterns: ["three", "three/*"] }],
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
        ...NONDETERMINISTIC_MATH,
        {
          object: "Date",
          property: "now",
          message: "Time comes from the fixed timestep, not the clock.",
        },
        { object: "Math", property: "random", message: "Use the seeded generator." },
      ],
      // `x ** y` is Math.pow under another name.
      "no-restricted-syntax": [
        "error",
        {
          selector: "BinaryExpression[operator='**']",
          message: "Use multiplication: ** is not deterministic for every input.",
        },
      ],
    },
  },
  {
    files: ["**/*.cjs", "**/*.mjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        require: "readonly",
        __dirname: "readonly",
        module: "readonly",
        process: "readonly",
        console: "readonly",
        fetch: "readonly",
        setTimeout: "readonly",
        window: "readonly",
        document: "readonly",
        navigator: "readonly",
        URL: "readonly",
        Buffer: "readonly",
        setInterval: "readonly",
        clearTimeout: "readonly",
      },
    },
  },
  { files: ["**/*.mjs"], languageOptions: { sourceType: "module" } },
  { files: ["**/*.cjs"], rules: { "@typescript-eslint/no-require-imports": "off" } },
);
