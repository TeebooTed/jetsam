// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { mergeBest } from "../src/player";

describe("a period's best result", () => {
  it("keeps the best score and each total's fastest time across checked runs", () => {
    const first = {
      score: 6000,
      splits: [
        { points: 1000, ms: 30_000 },
        { points: 5000, ms: 120_000 },
      ],
    };
    const second = { score: 2500, splits: [{ points: 1000, ms: 22_000 }] };
    expect(mergeBest(second, first)).toEqual({
      score: 6000,
      splits: [
        { points: 1000, ms: 22_000 },
        { points: 5000, ms: 120_000 },
      ],
      changed: true,
    });
    expect(mergeBest({ score: 100, splits: [] }, first).changed).toBe(false);
    expect(mergeBest(first, null)).toMatchObject({ score: 6000, changed: true });
  });
});
