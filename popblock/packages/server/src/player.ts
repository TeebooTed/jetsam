// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { Session } from "@inrupt/solid-client-authn-node";
import {
  PodError,
  achievementsFile,
  ageAllowsPublishing,
  appendAchievements,
  appendEntitlements,
  entitlementsFile,
  publishResult,
  readFriends,
  readJson,
  readOwnEntitlements,
  readPlayer,
  readSettings,
  readStateFile,
  resultName,
  resultsFolder,
  setupPod,
  signAchievement,
  signEntitlement,
  signResult,
  signSave,
  trustedKeys,
  unpublishResult,
  verifyEntitlement,
  verifyResult,
  verifySave,
  writeAgeAffirmed,
  writePrivateResult,
  writeSettings,
  writeStateFile,
  type AgeBracket,
  type Friend,
  type GameSettings,
  type GameStateDoc,
  type PodLocations,
  type ResultDoc,
  type SaveCounterStore,
  type SaveRejection,
} from "@popblock/jetsam";
import {
  STARTER_THEME_IDS,
  THEME_IDS,
  UNLOCKS,
  applyRun,
  newSave,
  type SavePayload,
  type ThemeId,
  type UnlockId,
} from "@popblock/shared";
import type { Config } from "./config";
import type { Finished } from "./runs";

export type SaveStatus =
  | { kind: "loaded" }
  | { kind: "new" }
  | { kind: "rejected"; reason: SaveRejection }
  | { kind: "pending"; reason: "pod_unreachable" }
  | { kind: "revoked" };

/** Stable achievement codes for the unlocks (never change once shipped: other games may read them). */
export const ACHIEVEMENT_CODES: Record<UnlockId, { code: string; name: string }> = {
  first_board_clear: { code: "first-board-clear", name: "Into the void: cleared the whole board" },
  big_fold: { code: "perfect-fold", name: "Perfect fold: 4 lines with one piece" },
  speed_5000: { code: "speed-5000", name: "High score rush: 5,000 points in under 60 seconds" },
  hot_streak: { code: "hot-streak", name: "Hot streak: 10 clearing placements in a row" },
  daily_7: { code: "daily-7", name: "Regular at the shore: Daily Dash on 7 days" },
};
export const lookCode = (look: ThemeId) => `look-${look}`;

export interface RunReceipt {
  saved: "saved" | "pending" | "failed";
  newBest: boolean;
  fasterSplits: number[];
  unlocks: ThemeId[];
  /** A ranked result was signed and kept in the player's pod (it can be published). */
  signedResult: boolean;
}

/**
 * One logged-in player. Holds the Solid session, pod locations and the current save in memory
 * only; everything is dropped on logout or idle timeout (CLAUDE.md rule 3).
 */
export class PlayerSession {
  loc: PodLocations | null = null;
  age: AgeBracket | null = null;
  name: string | null = null;
  save: SavePayload | null = null;
  seq = 0;
  etag: string | null = null;
  status: SaveStatus = { kind: "new" };
  signed: GameStateDoc | null = null;
  settings: GameSettings | null = null;
  /** Looks held: the starters, plus verified entitlement receipts from the pod. */
  looks = new Set<ThemeId>(STARTER_THEME_IDS);
  /** Published results (mode-period keys), as known this session. */
  published = new Set<string>();
  friends: Friend[] | null = null;
  notice: string | null = null;
  lastSeen = Date.now();
  private queue: Promise<unknown> = Promise.resolve();

  constructor(
    readonly session: Session,
    private cfg: Config,
    private counter: SaveCounterStore,
  ) {}

  get webId(): string {
    return this.session.info.webId!;
  }
  private get f(): typeof fetch {
    return this.session.fetch as typeof fetch;
  }

  /** Serialize work per player so saves never interleave. */
  run<T>(fn: () => Promise<T>): Promise<T> {
    const next = this.queue.then(fn, fn);
    this.queue = next.catch(() => undefined);
    return next;
  }

  /** Steps 5–8 of the login flow: pod setup, age gate, settings, save, looks. */
  async open(): Promise<void> {
    this.loc = await setupPod(this.webId, this.f);
    const p = await readPlayer(this.loc, this.webId, this.f);
    this.age = p.ageAffirmed;
    this.name = p.name;
    this.settings = await readSettings(this.loc, this.f).catch(() => null);
    if (this.age) await this.load();
    if (this.settings?.importFriends) await this.importFriends();
  }

  async affirmAge(bracket: AgeBracket): Promise<void> {
    await writeAgeAffirmed(this.loc!, bracket, this.f);
    this.age = bracket;
    await this.load();
  }

  private async load(): Promise<void> {
    await this.loadLooks();
    const file = await readStateFile(this.loc!, this.f);
    if (!file) {
      this.save = newSave();
      this.seq = this.counter.get(this.webId) ?? 0;
      this.etag = null;
      this.status = { kind: "new" };
      return;
    }
    const v = await verifySave(file.body, {
      subject: this.webId,
      minSeq: this.counter.get(this.webId),
      trustedKeys: trustedKeys(this.cfg.signingKey),
    });
    this.etag = file.etag;
    if (!v.ok) {
      // Never load a save that fails; the player can start fresh.
      this.save = null;
      this.status = { kind: "rejected", reason: v.reason };
      try {
        const raw = JSON.parse(file.body) as { seq?: number };
        this.seq = Math.max(
          this.counter.get(this.webId) ?? 0,
          Number.isInteger(raw.seq) ? raw.seq! : 0,
        );
      } catch {
        this.seq = this.counter.get(this.webId) ?? 0;
      }
      return;
    }
    this.save = v.payload;
    this.seq = v.seq;
    this.signed = v.doc;
    this.counter.bump(this.webId, v.seq);
    this.status = { kind: "loaded" };
  }

  /** Looks from verified entitlement receipts (a receipt that fails verification is ignored). */
  private async loadLooks(): Promise<void> {
    try {
      const keys = trustedKeys(this.cfg.signingKey);
      for (const d of await readOwnEntitlements(entitlementsFile(this.loc!), this.f)) {
        const look = d.code.replace(/^look-/, "") as ThemeId;
        if (THEME_IDS.includes(look) && (await verifyEntitlement(d, keys, this.webId)))
          this.looks.add(look);
      }
    } catch {
      // Unreadable receipts: the player keeps the starter looks for now.
    }
  }

  async freshStart(): Promise<void> {
    this.save = newSave();
    await this.persist();
  }

  async setSettings(patch: Partial<GameSettings>): Promise<void> {
    if (patch.startLook !== undefined && !this.looks.has(patch.startLook as ThemeId))
      delete patch.startLook;
    await writeSettings(this.loc!, patch, this.f);
    this.settings = { ...(this.settings ?? (await readSettings(this.loc!, this.f))), ...patch };
    if (patch.importFriends === true) await this.importFriends();
    if (patch.importFriends === false) this.friends = null;
  }

  private async importFriends(): Promise<void> {
    try {
      this.friends = await readFriends(this.webId, this.f);
    } catch {
      this.friends = [];
    }
  }

  displayName(): string {
    if (this.name) return this.name.slice(0, 24);
    const tail = this.webId.split("/").filter(Boolean)[2] ?? "Player";
    return tail.replace(/[^A-Za-z0-9 _-]/g, "").slice(0, 24) || "Player";
  }

  /**
   * A run the server checked (verification steps 4–6): apply it to the save, sign and write it;
   * issue achievements and look receipts for new unlocks; for a ranked run, sign the result and
   * keep it in the pod so the player can publish it. One checkpoint per run.
   */
  async recordRun(r: Finished): Promise<RunReceipt> {
    const none: RunReceipt = {
      saved: "failed",
      newBest: false,
      fasterSplits: [],
      unlocks: [],
      signedResult: false,
    };
    if (!this.save || !this.loc) return none;
    const now = new Date();
    const at = now.toISOString().replace(/\.\d{3}Z$/, "Z");
    const { save, report } = applyRun(this.save, r.mode, r.period, r, at, this.looks);
    if (save === this.save)
      return { ...none, saved: this.status.kind === "pending" ? "pending" : "saved" };
    this.save = save;
    await this.persist();
    const saved =
      this.status.kind === "loaded"
        ? "saved"
        : this.status.kind === "pending"
          ? "pending"
          : "failed";
    const receipt: RunReceipt = {
      saved,
      newBest: report.newBest,
      fasterSplits: report.fasterSplits,
      unlocks: [],
      signedResult: false,
    };
    if (saved !== "saved") return receipt;
    // New unlocks: an achievement (readable by every Jetsam game) and a portable look receipt.
    if (report.unlocks.length) {
      try {
        const aFile = achievementsFile(this.loc);
        const eFile = entitlementsFile(this.loc);
        const key = this.cfg.signingKey;
        const achievements = await Promise.all(
          report.unlocks.map((u) =>
            signAchievement(
              { file: aFile, ...ACHIEVEMENT_CODES[u.id], subject: this.webId, earnedAt: now },
              key,
            ),
          ),
        );
        const receipts = await Promise.all(
          report.unlocks.map((u) =>
            signEntitlement(
              {
                file: eFile,
                code: lookCode(u.look),
                name: UNLOCKS.find((x) => x.look === u.look)!.title,
                subject: this.webId,
                earnedAt: now,
              },
              key,
            ),
          ),
        );
        await appendAchievements(aFile, achievements, this.f);
        await appendEntitlements(eFile, receipts, this.f);
        for (const u of report.unlocks) this.looks.add(u.look);
        receipt.unlocks = report.unlocks.map((u) => u.look);
      } catch (e) {
        console.error("writing unlocks failed:", (e as Error).message);
      }
    }
    // Ranked: keep the signed result (the best of the day or week) for publishing.
    if (r.ranked && r.mode !== "classic") {
      try {
        const name = resultName(r.mode, r.period);
        const prev = await readJson<ResultDoc>(`${resultsFolder(this.loc)}${name}`, this.f).catch(
          () => null,
        );
        const prevOk = prev
          ? (await verifyResult(prev, trustedKeys(this.cfg.signingKey))).ok
          : false;
        // The period's best on every board: best score, and each total's fastest time, across
        // all the runs the server checked this day or week (each value is from a real checked run).
        const best = mergeBest(r, prevOk ? prev : null);
        if (best.changed) {
          const doc = await signResult(
            {
              subject: this.webId,
              mode: r.mode,
              period: r.period,
              seed: r.seed,
              score: best.score,
              splits: best.splits,
              displayName: this.displayName(),
              finishedAt: now,
            },
            this.cfg.signingKey,
          );
          await writePrivateResult(this.loc, doc, this.f);
          // Already published for this period: keep the public copy up to date.
          if (this.published.has(`${r.mode}-${r.period}`)) await this.publish(r.mode, r.period);
        }
        receipt.signedResult = true;
      } catch (e) {
        console.error("writing the result failed:", (e as Error).message);
      }
    }
    return receipt;
  }

  /**
   * Publish (verification step 7, opt-in): copy the signed result to the player's public folder
   * and tell the leaderboard service, which verifies it itself. Players under 13 can't publish.
   */
  async publish(
    mode: "daily" | "weekly",
    period: string,
  ): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
    if (!ageAllowsPublishing(this.age)) return { ok: false, error: "under_13" };
    const doc = await readJson<ResultDoc>(
      `${resultsFolder(this.loc!)}${resultName(mode, period)}`,
      this.f,
    );
    if (!doc || !(await verifyResult(doc, trustedKeys(this.cfg.signingKey))).ok)
      return { ok: false, error: "no_result" };
    const url = await publishResult(this.loc!, doc, this.f);
    this.published.add(`${mode}-${period}`);
    await this.tellLeaderboard("submit", url);
    return { ok: true, url };
  }

  async unpublish(mode: "daily" | "weekly", period: string): Promise<void> {
    const url = await unpublishResult(this.loc!, mode, period, this.f);
    this.published.delete(`${mode}-${period}`);
    await this.tellLeaderboard("withdraw", url);
  }

  /** Best-effort: the leaderboard also re-checks every published URL on its own. */
  private async tellLeaderboard(action: "submit" | "withdraw", url: string): Promise<void> {
    try {
      await fetch(`${this.cfg.leaderboardUrl}/${action}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url }),
      });
    } catch {
      // The service is down: it finds the change on its next re-check.
    }
  }

  /** The player's signed results for a mode (for the "My results" list and publishing). */
  async results(): Promise<
    {
      mode: string;
      period: string;
      score: number;
      splits: { points: number; ms: number }[];
      published: boolean;
    }[]
  > {
    if (!this.save) return [];
    const seen = new Set<string>();
    const out = [];
    for (const h of this.save.history) {
      if (h.mode === "classic" || !h.ranked) continue;
      const k = `${h.mode}-${h.period}`;
      if (seen.has(k)) continue;
      seen.add(k);
      const doc = await readJson<ResultDoc>(
        `${resultsFolder(this.loc!)}${resultName(h.mode, h.period)}`,
        this.f,
      ).catch(() => null);
      if (!doc) continue;
      const pub = await fetch(
        `${this.loc!.storage}public/popblock/${resultName(h.mode, h.period)}`,
        { method: "HEAD" },
      )
        .then((r) => r.ok)
        .catch(() => false);
      if (pub) this.published.add(k);
      out.push({
        mode: h.mode,
        period: h.period,
        score: doc.score,
        splits: doc.splits,
        published: pub,
      });
    }
    return out;
  }

  /**
   * Saving (jetsam-platform.md › Saving): seq = last + 1, sign, conditional PUT, then bump the
   * counter. ETag conflict: reload and keep the higher seq. Pod unreachable: keep the signed
   * save for the client to back up and retry. Access revoked: offer a download.
   */
  async persist(): Promise<void> {
    const f = this.f;
    const seq = this.seq + 1;
    const doc = await signSave(this.save!, { subject: this.webId, seq, key: this.cfg.signingKey });
    this.signed = doc;
    try {
      const w = await writeStateFile(this.loc!, JSON.stringify(doc), this.etag, f);
      if (!w.ok) {
        const theirs = await readStateFile(this.loc!, f);
        const v = theirs
          ? await verifySave(theirs.body, {
              subject: this.webId,
              minSeq: null,
              trustedKeys: trustedKeys(this.cfg.signingKey),
            })
          : null;
        if (v?.ok && v.seq >= seq) {
          this.save = v.payload;
          this.seq = v.seq;
          this.etag = theirs!.etag;
          this.signed = v.doc;
          this.counter.bump(this.webId, v.seq);
          this.notice =
            "A newer save from another device was loaded; this run's change was dropped.";
          this.status = { kind: "loaded" };
          return;
        }
        const again = await writeStateFile(this.loc!, JSON.stringify(doc), theirs?.etag ?? null, f);
        if (!again.ok) throw new PodError(412, "Save conflict persisted");
        this.etag = again.etag;
      } else {
        this.etag = w.etag;
      }
      this.seq = seq;
      this.counter.bump(this.webId, seq);
      this.status = { kind: "loaded" };
    } catch (e) {
      const status = e instanceof PodError ? e.status : 0;
      this.seq = seq;
      this.status =
        status === 401 || status === 403
          ? { kind: "revoked" }
          : { kind: "pending", reason: "pod_unreachable" };
    }
  }

  async retry(): Promise<void> {
    if (this.status.kind !== "pending" || !this.save) return;
    this.seq -= 1;
    await this.persist();
  }

  view() {
    return {
      loggedIn: true,
      webId: this.webId,
      name: this.displayName(),
      age: this.age,
      needsAge: this.age === null,
      canPublish: ageAllowsPublishing(this.age),
      status: this.status,
      save: this.save,
      settings: this.settings,
      looks: [...this.looks],
      friends: this.friends,
      signed: this.status.kind === "pending" || this.status.kind === "revoked" ? this.signed : null,
      notice: this.takeNotice(),
      dev: this.cfg.dev,
    };
  }

  private takeNotice(): string | null {
    const n = this.notice;
    this.notice = null;
    return n;
  }
}

/** Merge a checked run into the period's best (best score; fastest time to each total). */
export function mergeBest(
  r: { score: number; splits: { points: number; ms: number }[] },
  prev: { score: number; splits: { points: number; ms: number }[] } | null,
): { score: number; splits: { points: number; ms: number }[]; changed: boolean } {
  if (!prev) return { score: r.score, splits: r.splits, changed: true };
  const byPoints = new Map(prev.splits.map((s) => [s.points, s.ms]));
  let changed = r.score > prev.score;
  for (const s of r.splits) {
    const old = byPoints.get(s.points);
    if (old === undefined || s.ms < old) {
      byPoints.set(s.points, s.ms);
      changed = true;
    }
  }
  const splits = [...byPoints].sort((a, b) => a[0] - b[0]).map(([points, ms]) => ({ points, ms }));
  return { score: Math.max(r.score, prev.score), splits, changed };
}
