// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { Parser, type Quad } from "n3";
import { PodError, type PodLocations } from "./pod";
import {
  JETSAM_CONTEXT_URL,
  ALLEYRUNNER_ISSUER,
  signDocument,
  verifyDocument,
  type SigningKey,
} from "./signing";

type Fetch = typeof fetch;

/**
 * jetsam:Achievement records (jetsam-platform.md › Shared vocabulary). Each one is signed by the
 * issuing game as a JSON-LD document with an eddsa-rdfc-2022 proof, and stored as Turtle in the
 * issuer's file under the pod's achievements container (`shared/achievements/alleyrunner.ttl`).
 * Any Jetsam game can read them all and verify the ones whose issuer key it trusts.
 */
export interface AchievementDoc {
  "@context": string | string[];
  id: string;
  type: "Achievement";
  issuer: string;
  subject: string;
  code: string;
  "schema:name": string;
  earnedAt: string;
  proof?: {
    type: string;
    cryptosuite: string;
    verificationMethod: string;
    proofPurpose: string;
    created: string;
    proofValue: string;
  };
}

const DI_CONTEXT_URL = "https://w3id.org/security/data-integrity/v2";

const NS = {
  rdf: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  jetsam: "https://jetsam.world/ns#",
  schema: "https://schema.org/",
  sec: "https://w3id.org/security#",
  dcterms: "http://purl.org/dc/terms/",
  xsd: "http://www.w3.org/2001/XMLSchema#",
};

/** The file this game's achievements live in. */
export const achievementsFile = (loc: Pick<PodLocations, "achievements">, game = "alleyrunner") =>
  `${loc.achievements}${game}.ttl`;

const isoSeconds = (d: Date) => d.toISOString().replace(/\.\d{3}Z$/, "Z");

export async function signAchievement(
  a: { file: string; code: string; name: string; subject: string; earnedAt?: Date },
  key: SigningKey,
): Promise<AchievementDoc> {
  const at = a.earnedAt ?? new Date();
  const doc: AchievementDoc = {
    "@context": JETSAM_CONTEXT_URL,
    id: `${a.file}#${a.code}`,
    type: "Achievement",
    issuer: ALLEYRUNNER_ISSUER,
    subject: a.subject,
    code: a.code,
    "schema:name": a.name,
    earnedAt: isoSeconds(at),
  };
  return (await signDocument(doc, key, at)) as AchievementDoc;
}

/** Verify one achievement: a trusted issuer key, the expected subject (if given), a valid proof. */
export async function verifyAchievement(
  doc: AchievementDoc,
  trusted: { id: string; controller: string; publicKeyMultibase: string }[],
  subject?: string,
): Promise<boolean> {
  if (subject && doc.subject !== subject) return false;
  return (await verifyDocument(doc, trusted)).verified;
}

const lit = (s: string) =>
  `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r")}"`;
const iri = (s: string) => {
  if (/[\s<>"{}|\\^`]/.test(s)) throw new Error(`Not a usable IRI: ${s}`);
  return `<${s}>`;
};

/** Serialize signed achievements as Turtle: the achievement and its proof as two resources. */
export function achievementsToTurtle(docs: AchievementDoc[]): string {
  const out = [
    `@prefix jetsam: <${NS.jetsam}> .`,
    `@prefix schema: <${NS.schema}> .`,
    `@prefix sec: <${NS.sec}> .`,
    `@prefix dcterms: <${NS.dcterms}> .`,
    `@prefix xsd: <${NS.xsd}> .`,
    "",
  ];
  for (const d of docs) {
    const p = d.proof!;
    const proofId = `${d.id}-proof`;
    out.push(
      `${iri(d.id)} a jetsam:Achievement ;`,
      `  jetsam:issuer ${iri(d.issuer)} ;`,
      `  jetsam:subject ${iri(d.subject)} ;`,
      `  jetsam:code ${lit(d.code)} ;`,
      `  schema:name ${lit(d["schema:name"])} ;`,
      `  jetsam:earnedAt ${lit(d.earnedAt)}^^xsd:dateTime ;`,
      `  sec:proof ${iri(proofId)} .`,
      `${iri(proofId)} a sec:${p.type} ;`,
      `  sec:cryptosuite ${lit(p.cryptosuite)} ;`,
      `  sec:verificationMethod ${iri(p.verificationMethod)} ;`,
      `  sec:proofPurpose sec:${p.proofPurpose} ;`,
      `  dcterms:created ${lit(p.created)}^^xsd:dateTime ;`,
      `  sec:proofValue ${lit(p.proofValue)} .`,
      "",
    );
  }
  return out.join("\n");
}

/** Parse an achievements file back into signed documents (unverified). Unreadable entries are skipped. */
export function parseAchievements(turtle: string, baseIRI: string): AchievementDoc[] {
  let quads: Quad[];
  try {
    quads = new Parser({ baseIRI }).parse(turtle);
  } catch {
    return [];
  }
  const props = new Map<string, Map<string, string>>();
  for (const q of quads) {
    const s = q.subject.value;
    if (!props.has(s)) props.set(s, new Map());
    props.get(s)!.set(q.predicate.value, q.object.value);
  }
  const out: AchievementDoc[] = [];
  for (const [id, p] of props) {
    if (p.get(`${NS.rdf}type`) !== `${NS.jetsam}Achievement`) continue;
    const proofId = p.get(`${NS.sec}proof`);
    const pr = proofId ? props.get(proofId) : undefined;
    const get = (m: Map<string, string> | undefined, k: string) => m?.get(k) ?? "";
    const strip = (u: string, ns: string) => (u.startsWith(ns) ? u.slice(ns.length) : u);
    const doc: AchievementDoc = {
      // Signing adds the Data Integrity context; rebuild the same context to verify.
      "@context": [JETSAM_CONTEXT_URL, DI_CONTEXT_URL],
      id,
      type: "Achievement",
      issuer: get(p, `${NS.jetsam}issuer`),
      subject: get(p, `${NS.jetsam}subject`),
      code: get(p, `${NS.jetsam}code`),
      "schema:name": get(p, `${NS.schema}name`),
      earnedAt: get(p, `${NS.jetsam}earnedAt`),
    };
    if (pr)
      doc.proof = {
        type: strip(get(pr, `${NS.rdf}type`), NS.sec),
        cryptosuite: get(pr, `${NS.sec}cryptosuite`),
        verificationMethod: get(pr, `${NS.sec}verificationMethod`),
        proofPurpose: strip(get(pr, `${NS.sec}proofPurpose`), NS.sec),
        created: get(pr, `${NS.dcterms}created`),
        proofValue: get(pr, `${NS.sec}proofValue`),
      };
    if (doc.code && doc.issuer && doc.subject) out.push(doc);
  }
  return out.sort((a, b) => (a.earnedAt < b.earnedAt ? -1 : a.earnedAt > b.earnedAt ? 1 : 0));
}

async function readText(
  url: string,
  f: Fetch,
): Promise<{ body: string; etag: string | null } | null> {
  const res = await f(url, { headers: { accept: "text/turtle" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new PodError(res.status, `Reading ${url} failed (${res.status})`);
  return { body: await res.text(), etag: res.headers.get("etag") };
}

/** This game's achievements in the player's pod (unverified; verify before trusting them). */
export async function readOwnAchievements(file: string, f: Fetch): Promise<AchievementDoc[]> {
  const t = await readText(file, f);
  return t ? parseAchievements(t.body, file) : [];
}

/**
 * Append newly earned achievements to this game's file in one conditional write (If-Match on the
 * ETag, or If-None-Match for a new file). On a conflict, re-read and merge once more.
 * Codes already in the file are left alone.
 */
export async function appendAchievements(
  file: string,
  earned: AchievementDoc[],
  f: Fetch,
): Promise<void> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const cur = await readText(file, f);
    const existing = cur ? parseAchievements(cur.body, file) : [];
    const have = new Set(existing.map((d) => d.code));
    const add = earned.filter((d) => !have.has(d.code));
    if (!add.length) return;
    const headers: Record<string, string> = { "content-type": "text/turtle" };
    if (cur?.etag) headers["if-match"] = cur.etag;
    else headers["if-none-match"] = "*";
    const res = await f(file, {
      method: "PUT",
      headers,
      body: achievementsToTurtle([...existing, ...add]),
    });
    if (res.status === 412) continue;
    if (!res.ok) throw new PodError(res.status, `Writing achievements failed (${res.status})`);
    return;
  }
  throw new PodError(412, "Achievements kept changing during the write");
}

/**
 * For any Jetsam game: every achievement in the pod's achievements container (found through the
 * Type Index), from every issuer, with `verified` set for the ones signed by a trusted key.
 */
export async function readAllAchievements(
  container: string,
  f: Fetch,
  trusted: { id: string; controller: string; publicKeyMultibase: string }[],
  subject?: string,
): Promise<(AchievementDoc & { verified: boolean })[]> {
  const listing = await readText(container, f);
  if (!listing) return [];
  const files = new Parser({ baseIRI: container })
    .parse(listing.body)
    .filter((q) => q.predicate.value === "http://www.w3.org/ns/ldp#contains")
    .map((q) => q.object.value)
    .filter((u) => u.endsWith(".ttl"));
  const out: (AchievementDoc & { verified: boolean })[] = [];
  for (const file of files) {
    for (const d of await readOwnAchievements(file, f))
      out.push({ ...d, verified: await verifyAchievement(d, trusted, subject) });
  }
  return out;
}
