// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import { generateSigningKey, signResult, trustedKeys } from "@alleyrunner/jetsam";
import { rank, urlMatchesSubject, type Entry } from "../src/board";
import { LeaderboardStore, RECHECK_MS } from "../src/service";

const e = (
  who: string,
  score: number,
  distance: number,
  finishedAt: string,
  period = "2026-11-27",
): Entry => ({
  url: `https://${who}.pod.example/public/alleyrunner/daily-${period}.jsonld`,
  subject: `https://${who}.pod.example/profile/card#me`,
  displayName: who,
  mode: "daily",
  period,
  score,
  distance,
  finishedAt,
  checkedAt: 0,
});

describe("ranking", () => {
  const entries = [
    e("ana", 3000, 900, "2026-11-27T10:00:00Z"),
    e("bo", 5000, 1200, "2026-11-27T11:00:00Z"),
    e("cy", 5000, 400, "2026-11-27T09:00:00Z"),
    e("di", 9000, 1200, "2026-11-27T08:00:00Z"),
    e("old", 99_999, 99_999, "2026-11-26T08:00:00Z", "2026-11-26"),
  ];
  it("distance board: farthest first, ties to whoever set it first; only that day's runs", () => {
    const rows = rank(entries, { period: "2026-11-27", board: "distance" });
    expect(rows.map((r) => [r.rank, r.displayName, r.value])).toEqual([
      [1, "di", 1200],
      [2, "bo", 1200],
      [3, "ana", 900],
      [4, "cy", 400],
    ]);
  });
  it("score board: highest first, ties to the earlier", () => {
    const rows = rank(entries, { period: "2026-11-27", board: "score" });
    expect(rows.map((r) => r.displayName)).toEqual(["di", "cy", "bo", "ana"]);
  });
  it("friends only", () => {
    const rows = rank(entries, {
      period: "2026-11-27",
      board: "score",
      friends: new Set(["https://ana.pod.example/profile/card#me"]),
    });
    expect(rows.map((r) => r.displayName)).toEqual(["ana"]);
  });
  it("a result counts only from the player's own pod's public Alley Runner folder", () => {
    const me = "https://a.pod.example/profile/card#me";
    expect(urlMatchesSubject("https://a.pod.example/public/alleyrunner/x.jsonld", me)).toBe(true);
    expect(urlMatchesSubject("https://evil.example/public/alleyrunner/x.jsonld", me)).toBe(false);
    expect(urlMatchesSubject("https://a.pod.example/private/x.jsonld", me)).toBe(false);
  });
});

describe("the service: publish, verify, unpublish", async () => {
  const key = await generateSigningKey();
  const ME = "https://ana.pod.example/profile/card#me";
  const URL1 = "https://ana.pod.example/public/alleyrunner/daily-2026-11-27.jsonld";
  const doc = await signResult(
    {
      subject: ME,
      mode: "daily",
      period: "2026-11-27",
      seed: 1,
      score: 4000,
      distance: 812,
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
    const URL2 = "https://bo.pod.example/public/alleyrunner/daily-2026-11-27.jsonld";
    pod.set(URL2, { ...doc, distance: 99_999 });
    expect(await store.submit(URL2)).toEqual({ ok: false, error: "not_valid" });
    pod.set(URL2, doc);
    expect(await store.submit(URL2)).toEqual({ ok: false, error: "not_valid" });
    expect(store.entries.size).toBe(1);

    expect(await store.withdraw(URL1)).toBe(false);
    pod.delete(URL1);
    expect(await store.withdraw(URL1)).toBe(true);
    expect(store.entries.size).toBe(0);

    pod.set(URL1, doc);
    await store.submit(URL1);
    pod.delete(URL1);
    now += RECHECK_MS + 1;
    expect(await store.recheck()).toEqual({ dropped: 1 });
    expect(store.entries.size).toBe(0);
  });
});
