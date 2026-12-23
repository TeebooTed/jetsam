// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { readFileSync, writeFileSync, renameSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { verifyResult } from "@alleyrunner/jetsam";
import { entryFromDoc, urlMatchesSubject, type Entry } from "./board";

type Trusted = { id: string; controller: string; publicKeyMultibase: string }[];

/**
 * The leaderboard service's store: only results players chose to publish (spec proposal P2, as
 * described in docs/game-plan.md). Every entry is re-read from the player's pod and its signature
 * checked before it's ranked, and re-checked regularly: anything unpublished (gone, or no longer
 * readable) is dropped within RECHECK_MS, well inside the 24 hours P2 requires.
 */
export const RECHECK_MS = 6 * 60 * 60 * 1000;
export const MAX_ENTRIES = 200_000;

export class LeaderboardStore {
  readonly entries = new Map<string, Entry>();

  constructor(
    private trusted: Trusted,
    private fetcher: typeof fetch = fetch,
    private file: string | null = null,
    private now: () => number = () => Date.now(),
  ) {
    if (file) this.loadFile();
  }

  /** Read a published result from the player's pod and verify it. Null when it isn't valid. */
  private async fetchVerified(url: string): Promise<Entry | null | "gone"> {
    let res: Response;
    try {
      res = await this.fetcher(url, { headers: { accept: "application/ld+json" } });
    } catch {
      return null; // unreachable right now: neither confirmed nor gone
    }
    if (res.status === 404 || res.status === 401 || res.status === 403 || res.status === 410)
      return "gone";
    if (!res.ok) return null;
    let body: unknown;
    try {
      body = await res.json();
    } catch {
      return "gone";
    }
    const v = await verifyResult(body, this.trusted);
    if (!v.ok) return "gone";
    if (!urlMatchesSubject(url, v.doc.subject)) return "gone";
    return entryFromDoc(url, v.doc, this.now());
  }

  /** A player published (the game server tells us; we check it ourselves). */
  async submit(url: string): Promise<{ ok: true; entry: Entry } | { ok: false; error: string }> {
    if (!/^https?:\/\//.test(url) || url.length > 500) return { ok: false, error: "bad_url" };
    if (this.entries.size >= MAX_ENTRIES && !this.entries.has(url))
      return { ok: false, error: "full" };
    const e = await this.fetchVerified(url);
    if (e === null) return { ok: false, error: "unreachable" };
    if (e === "gone") {
      this.drop(url);
      return { ok: false, error: "not_valid" };
    }
    this.entries.set(url, e);
    this.saveFile();
    return { ok: true, entry: e };
  }

  /** A player unpublished: confirm it's gone (anyone can ask, so we check), then drop it now. */
  async withdraw(url: string): Promise<boolean> {
    if (!this.entries.has(url)) return false;
    const e = await this.fetchVerified(url);
    if (e === "gone") {
      this.drop(url);
      return true;
    }
    if (e) this.entries.set(url, e);
    return false;
  }

  /** Re-check every entry not confirmed within RECHECK_MS; unreachable ones get one day's grace. */
  async recheck(): Promise<{ dropped: number }> {
    let dropped = 0;
    const now = this.now();
    for (const [url, old] of [...this.entries]) {
      if (now - old.checkedAt < RECHECK_MS) continue;
      const e = await this.fetchVerified(url);
      if (e === "gone" || (e === null && now - old.checkedAt > 24 * 60 * 60 * 1000 - RECHECK_MS)) {
        this.entries.delete(url);
        dropped++;
      } else if (e) this.entries.set(url, e);
    }
    if (dropped) this.saveFile();
    return { dropped };
  }

  private drop(url: string): void {
    if (this.entries.delete(url)) this.saveFile();
  }

  private loadFile(): void {
    try {
      const list = JSON.parse(readFileSync(this.file!, "utf8")) as Entry[];
      for (const e of list) this.entries.set(e.url, e);
    } catch {
      // First start: nothing published yet.
    }
  }

  private saveFile(): void {
    if (!this.file) return;
    mkdirSync(dirname(this.file), { recursive: true });
    const tmp = `${this.file}.tmp`;
    writeFileSync(tmp, JSON.stringify([...this.entries.values()]));
    renameSync(tmp, this.file);
  }
}
