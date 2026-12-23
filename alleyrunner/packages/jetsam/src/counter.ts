// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";

// Loaded via require: bundlers used by the test runner don't know the newer node:sqlite built-in.
const { DatabaseSync } = createRequire(import.meta.url)(
  "node:sqlite",
) as typeof import("node:sqlite");

/**
 * The only thing a Jetsam server may persist: hash(salt + WebID) → highest save seq
 * (jetsam-platform.md › Principles). No WebIDs, names or anything else is stored.
 */
export class SaveCounterStore {
  private db: DatabaseSyncType;

  constructor(
    path: string,
    private salt: string,
  ) {
    if (!salt || salt.length < 16)
      throw new Error(
        "Save counter salt must be at least 16 characters (set ALLEYRUNNER_SAVE_COUNTER_SALT)",
      );
    this.db = new DatabaseSync(path);
    this.db.exec(
      "CREATE TABLE IF NOT EXISTS save_counter (player TEXT PRIMARY KEY, seq INTEGER NOT NULL)",
    );
  }

  key(webId: string): string {
    return createHash("sha256").update(this.salt).update("\0").update(webId).digest("hex");
  }

  get(webId: string): number | null {
    const row = this.db
      .prepare("SELECT seq FROM save_counter WHERE player = ?")
      .get(this.key(webId)) as { seq: number } | undefined;
    return row ? row.seq : null;
  }

  /** Raise the counter (never lowers it). */
  bump(webId: string, seq: number): void {
    this.db
      .prepare(
        "INSERT INTO save_counter (player, seq) VALUES (?, ?) ON CONFLICT(player) DO UPDATE SET seq = MAX(seq, excluded.seq)",
      )
      .run(this.key(webId), seq);
  }

  close(): void {
    this.db.close();
  }
}
