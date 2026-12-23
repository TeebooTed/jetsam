// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import type { HangarAction, SavePayload } from "@steelmerc/shared";

export type SaveStatus =
  | { kind: "loaded" }
  | { kind: "new" }
  | { kind: "rejected"; reason: string }
  | { kind: "pending"; reason: string }
  | { kind: "revoked" };

export interface PlayerView {
  loggedIn: true;
  webId: string;
  age: string | null;
  needsAge: boolean;
  blocked: boolean;
  status: SaveStatus;
  save: SavePayload | null;
  seq: number;
  signed: object | null;
  notice: string | null;
  dev: boolean;
  /** Imported Podsta friends, or null until the player approves the import. */
  friends: { webId: string; name: string | null }[] | null;
  friendsError: boolean;
  error?: string;
}
export type MeView = PlayerView | { loggedIn: false; dev: boolean };

async function post(path: string, body?: unknown): Promise<PlayerView> {
  const res = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = (await res.json()) as PlayerView;
  if (!res.ok && !json.loggedIn) throw new Error(json.error ?? `HTTP ${res.status}`);
  return json;
}

/** The Steelmerc server's player API (packages/server). */
export const api = {
  async me(): Promise<MeView> {
    const res = await fetch("/api/me");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as MeView;
  },
  async providers(): Promise<{ name: string; issuer: string }[]> {
    return (
      (await (await fetch("/auth/providers")).json()) as {
        providers: { name: string; issuer: string }[];
      }
    ).providers;
  },
  age: (bracket: string) => post("/api/age", { bracket }),
  hangar: (action: HangarAction) => post("/api/hangar", { action }),
  freshStart: () => post("/api/save/fresh-start"),
  retry: () => post("/api/save/retry"),
  friends: (approve: boolean) => post("/api/friends", { approve }),
  async logout(): Promise<void> {
    await fetch("/auth/logout", { method: "POST" });
  },
};
