// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { isSavePayload, type SavePayload } from "@alleyrunner/shared";
import {
  JETSAM_CONTEXT_URL,
  ALLEYRUNNER_ISSUER,
  signDocument,
  verifyDocument,
  type SigningKey,
} from "./signing";

/** Current Alley Runner save schema. Older versions are migrated forward when read. */
export const SCHEMA_VERSION = 1;

/** `alleyrunner/state.jsonld`: a jetsam:GameState with a Data Integrity proof (jetsam-platform.md). */
export interface GameStateDoc {
  "@context": string | string[];
  "@type": "jetsam:GameState";
  issuer: string;
  subject: string;
  schemaVersion: number;
  seq: number;
  savedAt: string;
  payload: SavePayload;
  sealed: null;
  proof?: Record<string, unknown>;
}

export const isoSeconds = (d: Date) => d.toISOString().replace(/\.\d{3}Z$/, "Z");

export async function signSave(
  payload: SavePayload,
  opts: { subject: string; seq: number; key: SigningKey; now?: Date },
): Promise<GameStateDoc> {
  const now = opts.now ?? new Date();
  const doc: GameStateDoc = {
    "@context": JETSAM_CONTEXT_URL,
    "@type": "jetsam:GameState",
    issuer: ALLEYRUNNER_ISSUER,
    subject: opts.subject,
    schemaVersion: SCHEMA_VERSION,
    seq: opts.seq,
    savedAt: isoSeconds(now),
    payload,
    sealed: null, // Alley Runner has no hidden information
  };
  return (await signDocument(doc, opts.key, now)) as GameStateDoc;
}

export type SaveRejection =
  | "not_json"
  | "bad_signature"
  | "wrong_issuer"
  | "wrong_type"
  | "wrong_subject"
  | "stale_seq"
  | "unknown_schema"
  | "bad_payload";

export type VerifiedSave =
  | { ok: true; payload: SavePayload; seq: number; doc: GameStateDoc }
  | { ok: false; reason: SaveRejection; detail?: string };

/**
 * Load-time checks (jetsam-platform.md › Login and load flow, step 8): a valid proof from a
 * trusted Alley Runner key, our issuer, the logged-in player as subject, and a seq no lower than the
 * server's counter. A save that fails is never loaded.
 */
export async function verifySave(
  raw: unknown,
  opts: {
    subject: string;
    minSeq: number | null;
    trustedKeys: { id: string; controller: string; publicKeyMultibase: string }[];
  },
): Promise<VerifiedSave> {
  let doc: GameStateDoc;
  try {
    doc = (typeof raw === "string" ? JSON.parse(raw) : raw) as GameStateDoc;
  } catch {
    return { ok: false, reason: "not_json" };
  }
  if (!doc || typeof doc !== "object") return { ok: false, reason: "not_json" };
  const sig = await verifyDocument(doc, opts.trustedKeys);
  if (!sig.verified) return { ok: false, reason: "bad_signature", detail: sig.error };
  if (doc.issuer !== ALLEYRUNNER_ISSUER) return { ok: false, reason: "wrong_issuer" };
  if (doc["@type"] !== "jetsam:GameState") return { ok: false, reason: "wrong_type" };
  if (doc.subject !== opts.subject) return { ok: false, reason: "wrong_subject" };
  if (!Number.isInteger(doc.seq) || (opts.minSeq !== null && doc.seq < opts.minSeq))
    return { ok: false, reason: "stale_seq" };
  const payload = migrate(doc.schemaVersion, doc.payload);
  if (!payload) return { ok: false, reason: "unknown_schema" };
  if (!isSavePayload(payload)) return { ok: false, reason: "bad_payload" };
  return { ok: true, payload, seq: doc.seq, doc };
}

/** Migrate a payload from an older schemaVersion. Only v1 exists so far. */
export function migrate(version: number, payload: unknown): SavePayload | null {
  if (version === SCHEMA_VERSION) return payload as SavePayload;
  return null;
}
