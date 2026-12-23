// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { generateSigningKey, signResult, trustedKeys } from "@popblock/jetsam";
import { rank, urlMatchesSubject, type Entry } from "../src/board";
import { LeaderboardStore, RECHECK_MS } from "../src/service";

const e = (
  who: string,
  score: number,
  t1000: number | null,
  finishedAt: string,
  period = "2026-11-27",
): Entry => ({
  url: `https://${who}.pod.example/public/popblock/daily-${period}.jsonld`,
  subject: `https://${who}.pod.example/profile/card#me`,
  displayName: who,
  mode: "daily",
  period,
  score,
  splits: t1000 === null ? [] : [{ points: 1000, ms: t1000 }],
  finishedAt,
  checkedAt: 0,
});

describe("ranking", () => {
  const entries = [
    e("ana", 3000, 30_000, "2026-11-27T10:00:00Z"),
    e("bo", 5000, 25_000, "2026-11-27T11:00:00Z"),
    e("cy", 5000, null, "2026-11-27T09:00:00Z"),
    e("di", 9000, 25_000, "2026-11-27T08:00:00Z"),
    e("old", 99_999, 1_000, "2026-11-26T08:00:00Z", "2026-11-26"),
  ];
  it("time boards: fastest first, ties to whoever set it first; only that day's runs", () => {
    const rows = rank(entries, { mode: "daily", period: "2026-11-27", board: "t1000" });
    expect(rows.map((r) => [r.rank, r.displayName, r.value])).toEqual([
      [1, "di", 25_000],
      [2, "bo", 25_000],
      [3, "ana", 30_000],
    ]);
  });
  it("final score board: highest first, ties to the earlier", () => {
    const rows = rank(entries, { mode: "daily", period: "2026-11-27", board: "score" });
    expect(rows.map((r) => r.displayName)).toEqual(["di", "cy", "bo", "ana"]);
  });
  it("friends only", () => {
    const rows = rank(entries, {
      mode: "daily",
      period: "2026-11-27",
      board: "score",
      friends: new Set(["https://ana.pod.example/profile/card#me"]),
    });
    expect(rows.map((r) => r.displayName)).toEqual(["ana"]);
  });
  it("a result counts only from the player's own pod's public PopBlock folder", () => {
    expect(
      urlMatchesSubject(
        "https://a.pod.example/public/popblock/x.jsonld",
        "https://a.pod.example/profile/card#me",
      ),
    ).toBe(true);
    expect(
      urlMatchesSubject(
        "https://evil.example/public/popblock/x.jsonld",
        "https://a.pod.example/profile/card#me",
      ),
    ).toBe(false);
    expect(
      urlMatchesSubject(
        "https://a.pod.example/private/x.jsonld",
        "https://a.pod.example/profile/card#me",
      ),
    ).toBe(false);
  });
});

describe("the service: publish, verify, unpublish", async () => {
  const key = await generateSigningKey();
  const ME = "https://ana.pod.example/profile/card#me";
  const URL1 = "https://ana.pod.example/public/popblock/daily-2026-11-27.jsonld";
  const doc = await signResult(
    {
      subject: ME,
      mode: "daily",
      period: "2026-11-27",
      seed: 1,
      score: 4000,
      splits: [{ points: 1000, ms: 20_000 }],
      displayName: "Ana",
    },
    key,
  );
  const pod = new Map<string, unknown>();
  const fakeFetch = (async (url: string) => {
    const body = pod.get(url);
    return body === undefined
      ? new Response("", { status: 404 })
      : new Response(JSON.stringify(body), { status: 200 });
  }) as unknown as typeof fetch;

  it("a valid published result is ranked; a tampered or misplaced one isn't", async () => {
    let now = 1_000_000;
    const store = new LeaderboardStore(trustedKeys(key), fakeFetch, null, () => now);
    pod.set(URL1, doc);
    expect((await store.submit(URL1)).ok).toBe(true);
    expect(store.entries.size).toBe(1);
    const URL2 = "https://bo.pod.example/public/popblock/daily-2026-11-27.jsonld";
    pod.set(URL2, { ...doc, score: 99_999 });
    expect(await store.submit(URL2)).toEqual({ ok: false, error: "not_valid" });
    // Someone else's signed result copied into another pod doesn't count either.
    pod.set(URL2, doc);
    expect(await store.submit(URL2)).toEqual({ ok: false, error: "not_valid" });
    expect(store.entries.size).toBe(1);

    // Unpublished: a withdraw while it's still there is ignored; once it's gone, it's dropped.
    expect(await store.withdraw(URL1)).toBe(false);
    pod.delete(URL1);
    expect(await store.withdraw(URL1)).toBe(true);
    expect(store.entries.size).toBe(0);

    // Unpublished without telling us: the regular re-check drops it.
    pod.set(URL1, doc);
    await store.submit(URL1);
    pod.delete(URL1);
    now += RECHECK_MS + 1;
    expect(await store.recheck()).toEqual({ dropped: 1 });
    expect(store.entries.size).toBe(0);
  });
});
