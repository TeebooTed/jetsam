// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { Session } from "@inrupt/solid-client-authn-node";
import {
  PodError,
  achievementsFile,
  ageAllowsPlay,
  appendAchievements,
  readFriends,
  readOwnAchievements,
  readSettings,
  signAchievement,
  verifyAchievement,
  readPlayer,
  readStateFile,
  setupPod,
  signSave,
  trustedKeys,
  verifySave,
  writeAgeAffirmed,
  writeSettings,
  type Friend,
  writeStateFile,
  type AgeBracket,
  type GameStateDoc,
  type PodLocations,
  type SaveCounterStore,
  type SaveRejection,
} from "@steelmerc/jetsam";
import {
  ACHIEVEMENTS,
  applyHangarAction,
  applyDaily,
  applyMatchResult,
  dayKey,
  earnedAchievements,
  newSavePayload,
  type HangarAction,
  type MatchResult,
  type SavePayload,
} from "@steelmerc/shared";
import type { Config } from "./config";
import type { ResultReceipt } from "./match/tickets";

export type SaveStatus =
  | { kind: "loaded" }
  | { kind: "new" }
  | { kind: "rejected"; reason: SaveRejection }
  | { kind: "pending"; reason: "pod_unreachable" }
  | { kind: "revoked" };

/**
 * One logged-in player. Holds the Solid session, pod locations and the current save in memory
 * only; everything is dropped on logout or idle timeout (CLAUDE.md rule 3).
 */
export class PlayerSession {
  loc: PodLocations | null = null;
  age: AgeBracket | null = null;
  save: SavePayload | null = null;
  seq = 0;
  etag: string | null = null;
  status: SaveStatus = { kind: "new" };
  /** The latest signed save, for the client's local backup and downloads. */
  signed: GameStateDoc | null = null;
  notice: string | null = null;
  /** Imported friends (memory only), or null when the player hasn't approved the import. */
  friends: Friend[] | null = null;
  friendsError = false;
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

  /** Serialize work per player so saves never interleave. */
  run<T>(fn: () => Promise<T>): Promise<T> {
    const next = this.queue.then(fn, fn);
    this.queue = next.catch(() => undefined);
    return next;
  }

  /** Steps 5–8 of the login flow: pod setup, age gate, load and verify the save. */
  async open(): Promise<void> {
    const f = this.session.fetch;
    this.loc = await setupPod(this.webId, f);
    this.age = (await readPlayer(this.loc, this.webId, f)).ageAffirmed;
    if (this.age && ageAllowsPlay(this.age)) await this.load();
    try {
      if ((await readSettings(this.loc, f)).importFriends) await this.importFriends();
    } catch {
      // Settings are optional; the game works fully without friends.
    }
  }

  private async importFriends(): Promise<void> {
    try {
      this.friends = await readFriends(this.webId, this.session.fetch);
      this.friendsError = false;
    } catch {
      this.friends = [];
      this.friendsError = true;
    }
  }

  /** The player approves importing friends (remembered in their pod's settings), or stops it. */
  async setFriendsImport(approve: boolean): Promise<void> {
    await writeSettings(this.loc!, { importFriends: approve }, this.session.fetch);
    if (approve) await this.importFriends();
    else {
      this.friends = null;
      this.friendsError = false;
    }
  }

  async affirmAge(bracket: AgeBracket): Promise<void> {
    await writeAgeAffirmed(this.loc!, bracket, this.session.fetch);
    this.age = bracket;
    if (ageAllowsPlay(bracket)) await this.load();
  }

  private async load(): Promise<void> {
    const file = await readStateFile(this.loc!, this.session.fetch);
    if (!file) {
      this.save = newSavePayload(this.defaultCallsign());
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

  private defaultCallsign(): string {
    const tail = this.webId.split("/").filter(Boolean)[2] ?? "PILOT";
    return (
      tail
        .replace(/[^A-Za-z0-9]/g, "")
        .slice(0, 12)
        .toUpperCase() || "PILOT"
    );
  }

  /** Throw away a rejected save and start over with a new one (signed, seq above everything seen). */
  async freshStart(): Promise<void> {
    this.save = newSavePayload(this.defaultCallsign());
    await this.persist();
  }

  /** Apply a hangar action, sign and write it (a checkpoint). */
  async act(action: HangarAction): Promise<{ ok: true } | { ok: false; error: string }> {
    if (!this.save) return { ok: false, error: "no_save" };
    if (action.type === "dev_grant" && !this.cfg.dev) return { ok: false, error: "dev_only" };
    const r = applyHangarAction(this.save, action);
    if (!r.ok) return { ok: false, error: r.error };
    this.save = r.save;
    await this.persist();
    return { ok: true };
  }

  /**
   * Match end (jetsam-platform.md › Match results): apply the server's result to the save, sign
   * and write it, then append newly earned achievements (signed) to the shared achievements file
   * in the same checkpoint. Achievements already held (verified) aren't issued again.
   */
  async recordMatch(r: MatchResult): Promise<ResultReceipt> {
    if (!this.save || !this.loc)
      return { saved: "failed", commendations: 0, achievements: [], challenges: [] };
    const f = this.session.fetch;
    const file = achievementsFile(this.loc);
    const keys = trustedKeys(this.cfg.signingKey);
    let held = new Set<string>();
    try {
      const mine = await readOwnAchievements(file, f);
      const ok = await Promise.all(mine.map((d) => verifyAchievement(d, keys, this.webId)));
      held = new Set(mine.filter((_, i) => ok[i]).map((d) => d.code));
    } catch {
      // Unreadable achievements: issue from the save record's view only (none are lost; codes dedupe on write).
    }
    const codes = earnedAchievements(r, held);
    const daily = applyDaily(applyMatchResult(this.save, r), r, dayKey(new Date()));
    this.save = daily.save;
    const challenges = daily.completed.map((c) => ({ text: c.text, reward: c.reward }));
    await this.persist();
    const saved = this.status.kind === "loaded" ? "saved" : "pending";
    const achievements = codes.map((code) => ({ code, name: ACHIEVEMENTS[code] }));
    if (saved === "saved" && codes.length) {
      const now = new Date();
      const docs = await Promise.all(
        achievements.map((a) =>
          signAchievement(
            { file, code: a.code, name: a.name, subject: this.webId, earnedAt: now },
            this.cfg.signingKey,
          ),
        ),
      );
      try {
        await appendAchievements(file, docs, f);
      } catch (e) {
        console.error("writing achievements failed:", (e as Error).message);
        return { saved, commendations: r.commendations, achievements: [], challenges };
      }
    }
    return { saved, commendations: r.commendations, achievements, challenges };
  }

  /**
   * Saving (jetsam-platform.md › Saving): seq = last + 1, sign, conditional PUT, then bump the
   * counter. ETag conflict: reload and keep the higher seq. Pod unreachable: keep the signed
   * save for the client to back up and retry. Access revoked: offer a download.
   */
  async persist(): Promise<void> {
    const f = this.session.fetch;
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
          // A newer save was written elsewhere; keep it and drop ours.
          this.save = v.payload;
          this.seq = v.seq;
          this.etag = theirs!.etag;
          this.signed = v.doc;
          this.counter.bump(this.webId, v.seq);
          this.notice =
            "A newer save from another session was loaded; your last change was dropped.";
          this.status = { kind: "loaded" };
          return;
        }
        // Ours is newer (or theirs is invalid): write over it with the fresh ETag.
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

  /** Retry a pending write (client backoff). */
  async retry(): Promise<void> {
    if (this.status.kind !== "pending" || !this.save) return;
    this.seq -= 1;
    await this.persist();
  }

  view() {
    return {
      loggedIn: true,
      webId: this.webId,
      age: this.age,
      needsAge: this.age === null,
      blocked: this.age !== null && !ageAllowsPlay(this.age),
      status: this.status,
      save: this.save,
      seq: this.seq,
      signed: this.status.kind === "pending" || this.status.kind === "revoked" ? this.signed : null,
      notice: this.takeNotice(),
      friends: this.friends,
      friendsError: this.friendsError,
      dev: this.cfg.dev,
    };
  }

  private takeNotice(): string | null {
    const n = this.notice;
    this.notice = null;
    return n;
  }
}
