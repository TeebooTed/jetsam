// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { universalAccess } from "@inrupt/solid-client";
import { PodError, type PodLocations } from "./pod";
import {
  JETSAM_CONTEXT_URL,
  POPBLOCK_CONTEXT_URL,
  POPBLOCK_ISSUER,
  signDocument,
  verifyDocument,
  type SigningKey,
} from "./signing";

type Fetch = typeof fetch;

/**
 * Signed ranked results (docs/game-plan.md › How a leaderboard time is verified, steps 6–7).
 * The game server signs a checked Daily Dash or Weekly Gauntlet result and writes it to the
 * player's pod (`popblock/results/`). If the player opts in, a copy goes to their public folder
 * (`public/popblock/`), readable by anyone, where the leaderboard service reads and verifies it.
 * Only the game server holds the signing key, so an edited result fails verification.
 */
export interface ResultDoc {
  "@context": string | string[];
  "@type": "RankedResult";
  issuer: string;
  subject: string;
  mode: "daily" | "weekly";
  period: string;
  seed: number;
  score: number;
  /** Split times: [{ points, ms }] from the first piece placed, on the server's clock. */
  splits: { points: number; ms: number }[];
  finishedAt: string;
  displayName: string;
  proof?: Record<string, unknown>;
}

const isoSeconds = (d: Date) => d.toISOString().replace(/\.\d{3}Z$/, "Z");

export async function signResult(
  r: Omit<ResultDoc, "@context" | "@type" | "issuer" | "finishedAt" | "proof"> & {
    finishedAt?: Date;
  },
  key: SigningKey,
): Promise<ResultDoc> {
  const at = r.finishedAt ?? new Date();
  const doc: ResultDoc = {
    "@context": [JETSAM_CONTEXT_URL, POPBLOCK_CONTEXT_URL],
    "@type": "RankedResult",
    issuer: POPBLOCK_ISSUER,
    subject: r.subject,
    mode: r.mode,
    period: r.period,
    seed: r.seed,
    score: r.score,
    splits: r.splits,
    finishedAt: isoSeconds(at),
    displayName: r.displayName,
  };
  return (await signDocument(doc, key, at)) as ResultDoc;
}

export async function verifyResult(
  doc: unknown,
  trusted: { id: string; controller: string; publicKeyMultibase: string }[],
): Promise<{ ok: true; doc: ResultDoc } | { ok: false; error: string }> {
  const d = doc as ResultDoc;
  if (!d || typeof d !== "object" || d["@type"] !== "RankedResult")
    return { ok: false, error: "not_a_result" };
  if (d.issuer !== POPBLOCK_ISSUER) return { ok: false, error: "wrong_issuer" };
  const v = await verifyDocument(d, trusted);
  return v.verified ? { ok: true, doc: d } : { ok: false, error: v.error ?? "bad_signature" };
}

/** The file for one mode and period: one best result each (a better run replaces it). */
export const resultName = (mode: string, period: string) => `${mode}-${period}.jsonld`;
export const resultsFolder = (loc: Pick<PodLocations, "gameFolder">) => `${loc.gameFolder}results/`;
export const publicFolder = (loc: Pick<PodLocations, "storage">) =>
  `${loc.storage}public/popblock/`;

async function ensureContainer(url: string, f: Fetch): Promise<void> {
  const res = await f(url, { method: "HEAD" });
  if (res.ok) return;
  const put = await f(url, { method: "PUT", headers: { "content-type": "text/turtle" } });
  if (!put.ok && put.status !== 409)
    throw new PodError(put.status, `Creating ${url} failed (${put.status})`);
}

export async function readJson<T>(url: string, f: Fetch): Promise<T | null> {
  const res = await f(url, { headers: { accept: "application/ld+json" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new PodError(res.status, `Reading ${url} failed (${res.status})`);
  return (await res.json()) as T;
}

async function putJson(url: string, body: unknown, f: Fetch): Promise<void> {
  const res = await f(url, {
    method: "PUT",
    headers: { "content-type": "application/ld+json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new PodError(res.status, `Writing ${url} failed (${res.status})`);
}

/** Keep the signed result in the player's own (private) results folder. */
export async function writePrivateResult(
  loc: PodLocations,
  doc: ResultDoc,
  f: Fetch,
): Promise<string> {
  const folder = resultsFolder(loc);
  await ensureContainer(folder, f);
  const url = `${folder}${resultName(doc.mode, doc.period)}`;
  await putJson(url, doc, f);
  return url;
}

/** Publish: copy the signed result to the public folder and make it readable by anyone. */
export async function publishResult(loc: PodLocations, doc: ResultDoc, f: Fetch): Promise<string> {
  const storagePublic = `${loc.storage}public/`;
  await ensureContainer(storagePublic, f);
  const folder = publicFolder(loc);
  await ensureContainer(folder, f);
  const url = `${folder}${resultName(doc.mode, doc.period)}`;
  await putJson(url, doc, f);
  await universalAccess.setPublicAccess(
    url,
    { read: true, append: false, write: false },
    { fetch: f },
  );
  return url;
}

/** Unpublish: delete the public copy (the leaderboard drops it once it notices, within 24 hours). */
export async function unpublishResult(
  loc: PodLocations,
  mode: string,
  period: string,
  f: Fetch,
): Promise<string> {
  const url = `${publicFolder(loc)}${resultName(mode, period)}`;
  const res = await f(url, { method: "DELETE" });
  if (!res.ok && res.status !== 404)
    throw new PodError(res.status, `Unpublishing failed (${res.status})`);
  return url;
}
