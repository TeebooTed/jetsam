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
  readOwnAchievements,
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
  verifyAchievement,
  verifyResult,
  verifySave,
  writeAgeAffirmed,
  writePrivateResult,
  writeSettings,
  writeStateFile,
  keepRejectedSave,
  type AgeBracket,
  type Friend,
  type GameSettings,
  type GameStateDoc,
  type PodLocations,
  type ResultDoc,
  type SaveCounterStore,
  type SaveRejection,
} from "@alleyrunner/jetsam";
import {
  OUTFITS,
  STRIKE_STYLES,
  applyRun,
  buy,
  equip,
  newSave,
  type SavePayload,
  type ShopItem,
} from "@alleyrunner/shared";
import type { Config } from "./config";
import type { Finished } from "./runs";

export type SaveStatus =
  | { kind: "loaded" }
  | { kind: "new" }
  | { kind: "rejected"; reason: SaveRejection }
  | { kind: "pending"; reason: "pod_unreachable" }
  | { kind: "revoked" };

/** Achievements (docs/game-plan.md › How it plugs into Jetsam). Codes are stable forever. */
export const ACHIEVEMENTS = {
  "first-mugger": "First mugger defeated",
  "run-5km": "Ran 5 km in one run",
  "multiplier-5": "Reached the ×5 multiplier",
} as const;
type AchievementCode = keyof typeof ACHIEVEMENTS;

export interface RunReceipt {
  saved: "saved" | "pending" | "failed";
  caps: number;
  newBest: { distance: boolean; score: boolean };
  achievements: { code: string; name: string }[];
  /** A Daily Alley result was signed and kept in the pod (it can be published). */
  signedResult: boolean;
}

/** One logged-in player: Solid session, pod locations and the save, in memory only. */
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
  achievements = new Set<string>();
  published = new Set<string>();
  /** The save that failed its check (kept aside on a fresh start). */
  private rejectedBody: string | null = null;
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

  run<T>(fn: () => Promise<T>): Promise<T> {
    const next = this.queue.then(fn, fn);
    this.queue = next.catch(() => undefined);
    return next;
  }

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
    try {
      const keys = trustedKeys(this.cfg.signingKey);
      for (const d of await readOwnAchievements(achievementsFile(this.loc!), this.f))
        if (await verifyAchievement(d, keys, this.webId)) this.achievements.add(d.code);
    } catch {
      // Unreadable achievements: they can be issued again (codes dedupe on write).
    }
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
      this.save = null;
      this.status = { kind: "rejected", reason: v.reason };
      this.rejectedBody = file.body;
      // The reason only (never who): enough to see what's going wrong.
      console.log(`a save failed its check: ${v.reason}`);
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
    this.save = { ...newSave(), ...v.payload };
    this.seq = v.seq;
    this.signed = v.doc;
    this.counter.bump(this.webId, v.seq);
    this.status = { kind: "loaded" };
  }

  async freshStart(): Promise<void> {
    // Keep the old save aside in the pod (the dialog promises it), then start a new one.
    if (this.rejectedBody) await keepRejectedSave(this.loc!, this.rejectedBody, this.f);
    this.rejectedBody = null;
    this.save = newSave();
    await this.persist();
  }

  async setSettings(patch: Partial<GameSettings>): Promise<void> {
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
    const tail = this.webId.split("/").filter(Boolean)[2] ?? "Runner";
    return tail.replace(/[^A-Za-z0-9 _-]/g, "").slice(0, 24) || "Runner";
  }

  /**
   * Shop purchases happen here, so what a player owns is signed: spend caps in the save, and for
   * outfits and strike styles append a portable receipt to the shared entitlements file.
   */
  async buy(item: ShopItem): Promise<{ ok: true } | { ok: false; error: string }> {
    if (!this.save) return { ok: false, error: "no_save" };
    const r = buy(this.save, item);
    if (!r.ok) return r;
    this.save = r.save;
    await this.persist();
    if (this.status.kind !== "loaded") return { ok: true };
    if (item.kind !== "upgrade") {
      const def =
        item.kind === "outfit"
          ? OUTFITS.find((o) => o.id === item.id)
          : STRIKE_STYLES.find((o) => o.id === item.id);
      const file = entitlementsFile(this.loc!);
      try {
        const doc = await signEntitlement(
          {
            file,
            code: `${item.kind}-${item.id}`,
            name: def?.name ?? item.id,
            subject: this.webId,
            kind: item.kind === "outfit" ? "outfit" : "strike-style",
          },
          this.cfg.signingKey,
        );
        await appendEntitlements(file, [doc], this.f);
      } catch (e) {
        console.error("writing a receipt failed:", (e as Error).message);
      }
    }
    return { ok: true };
  }

  async equip(what: "outfit" | "style" | "runner", id: string): Promise<void> {
    if (!this.save) return;
    this.save = equip(this.save, what, id);
    await this.persist();
  }

  /**
   * A run the server checked: caps, bests and totals into the signed save; new achievements; for a
   * ranked Daily Alley run, the day's best (score and distance) signed and kept for publishing.
   */
  async recordRun(r: Finished): Promise<RunReceipt> {
    const none: RunReceipt = {
      saved: "failed",
      caps: 0,
      newBest: { distance: false, score: false },
      achievements: [],
      signedResult: false,
    };
    if (!this.save || !this.loc) return none;
    // Impossible inputs or bot-speed swipes earn nothing. A run that only failed the clock check
    // (lag on a slow device, the app sent to the background) still counts for the player's own
    // save, but it gets no signed result, so it can't reach the leaderboard.
    if (r.reason === "bad_inputs" || r.reason === "too_fast") return none;
    const { save, newBest } = applyRun(this.save, {
      caps: r.caps,
      score: r.score,
      distance: r.distance,
      defeated: r.defeated,
    });
    if (r.mode === "daily" && !save.dailyDays.includes(r.period))
      save.dailyDays = [r.period, ...save.dailyDays].sort().reverse().slice(0, 60);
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
      caps: r.caps,
      newBest,
      achievements: [],
      signedResult: false,
    };
    if (saved !== "saved") return receipt;

    const earned: AchievementCode[] = [];
    if (r.defeated.mugger > 0) earned.push("first-mugger");
    if (r.distance >= 5000) earned.push("run-5km");
    if (r.maxMultiplier >= 5) earned.push("multiplier-5");
    const fresh = earned.filter((c) => !this.achievements.has(c));
    if (fresh.length) {
      try {
        const file = achievementsFile(this.loc);
        const now = new Date();
        const docs = await Promise.all(
          fresh.map((code) =>
            signAchievement(
              { file, code, name: ACHIEVEMENTS[code], subject: this.webId, earnedAt: now },
              this.cfg.signingKey,
            ),
          ),
        );
        await appendAchievements(file, docs, this.f);
        for (const c of fresh) this.achievements.add(c);
        receipt.achievements = fresh.map((code) => ({ code, name: ACHIEVEMENTS[code] }));
      } catch (e) {
        console.error("writing achievements failed:", (e as Error).message);
      }
    }

    if (r.mode === "daily" && r.ranked) {
      try {
        const name = resultName("daily", r.period);
        const prev = await readJson<ResultDoc>(`${resultsFolder(this.loc)}${name}`, this.f).catch(
          () => null,
        );
        const prevOk = prev
          ? (await verifyResult(prev, trustedKeys(this.cfg.signingKey))).ok
          : false;
        const score = Math.max(Math.floor(r.score), prevOk ? prev!.score : 0);
        const distance = Math.max(Math.floor(r.distance), prevOk ? prev!.distance : 0);
        if (!prevOk || score > prev!.score || distance > prev!.distance) {
          const doc = await signResult(
            {
              subject: this.webId,
              mode: "daily",
              period: r.period,
              seed: r.seed,
              score,
              distance,
              displayName: this.displayName(),
            },
            this.cfg.signingKey,
          );
          await writePrivateResult(this.loc, doc, this.f);
          if (this.published.has(r.period)) await this.publish(r.period);
        }
        receipt.signedResult = true;
      } catch (e) {
        console.error("writing the result failed:", (e as Error).message);
      }
    }
    return receipt;
  }

  /** Publish the day's signed result (opt-in): to the public folder, and tell the leaderboard. Not under 13. */
  async publish(period: string): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
    if (!ageAllowsPublishing(this.age)) return { ok: false, error: "under_13" };
    const doc = await readJson<ResultDoc>(
      `${resultsFolder(this.loc!)}${resultName("daily", period)}`,
      this.f,
    );
    if (!doc || !(await verifyResult(doc, trustedKeys(this.cfg.signingKey))).ok)
      return { ok: false, error: "no_result" };
    const url = await publishResult(this.loc!, doc, this.f);
    this.published.add(period);
    await this.tellLeaderboard("submit", url);
    return { ok: true, url };
  }

  async unpublish(period: string): Promise<void> {
    const url = await unpublishResult(this.loc!, "daily", period, this.f);
    this.published.delete(period);
    await this.tellLeaderboard("withdraw", url);
  }

  private async tellLeaderboard(action: "submit" | "withdraw", url: string): Promise<void> {
    try {
      await fetch(`${this.cfg.leaderboardUrl}/${action}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url }),
      });
    } catch {
      // The service re-checks published results on its own.
    }
  }

  /** The player's signed Daily Alley results (newest first), with whether each is published. */
  async results(): Promise<
    { period: string; score: number; distance: number; published: boolean }[]
  > {
    if (!this.save) return [];
    const out = [];
    for (const period of this.save.dailyDays.slice(0, 14)) {
      const doc = await readJson<ResultDoc>(
        `${resultsFolder(this.loc!)}${resultName("daily", period)}`,
        this.f,
      ).catch(() => null);
      if (!doc) continue;
      const pub = await fetch(
        `${this.loc!.storage}public/alleyrunner/${resultName("daily", period)}`,
        { method: "HEAD" },
      )
        .then((r) => r.ok)
        .catch(() => false);
      if (pub) this.published.add(period);
      out.push({ period, score: doc.score, distance: doc.distance, published: pub });
    }
    return out;
  }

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
          this.save = { ...newSave(), ...v.payload };
          this.seq = v.seq;
          this.etag = theirs!.etag;
          this.signed = v.doc;
          this.counter.bump(this.webId, v.seq);
          this.notice = "A newer save from another device was loaded; this change was dropped.";
          this.status = { kind: "loaded" };
          return;
        }
        const again = await writeStateFile(this.loc!, JSON.stringify(doc), theirs?.etag ?? null, f);
        if (!again.ok) throw new PodError(412, "Save conflict persisted");
        this.etag = again.etag;
      } else this.etag = w.etag;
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
      achievements: [...this.achievements],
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
