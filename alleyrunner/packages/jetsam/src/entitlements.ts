// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { Parser, type Quad } from "n3";
import { PodError, type PodLocations } from "./pod";
import {
  JETSAM_CONTEXT_URL,
  ALLEYRUNNER_CONTEXT_URL,
  ALLEYRUNNER_ISSUER,
  signDocument,
  verifyDocument,
  type SigningKey,
} from "./signing";

type Fetch = typeof fetch;

/**
 * jetsam:Entitlement receipts for outfits and strike styles (docs/game-plan.md › How it plugs into
 * Jetsam: "Outfits and strike styles: shared entitlements file, as portable cosmetics"), marked
 * portable so other Jetsam games may show them. Stored as Turtle in
 * `shared/entitlements/alleyrunner.ttl`.
 * Portability uses alleyrunner: terms until Jetsam spec v0.2 defines shared ones (open-questions.md).
 */
export interface EntitlementDoc {
  "@context": string | string[];
  id: string;
  type: "Entitlement";
  issuer: string;
  subject: string;
  code: string;
  "schema:name": string;
  earnedAt: string;
  portable: boolean;
  cosmeticKind: string;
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
  alleyrunner: "https://alleyrunner.jetsam.world/ns#",
  schema: "https://schema.org/",
  sec: "https://w3id.org/security#",
  dcterms: "http://purl.org/dc/terms/",
  xsd: "http://www.w3.org/2001/XMLSchema#",
};

export const entitlementsFile = (loc: Pick<PodLocations, "entitlements">, game = "alleyrunner") =>
  `${loc.entitlements}${game}.ttl`;

const isoSeconds = (d: Date) => d.toISOString().replace(/\.\d{3}Z$/, "Z");

/** Sign the receipt for an unlocked look. `code` is stable forever, e.g. "look-starfield". */
export async function signEntitlement(
  e: { file: string; code: string; name: string; subject: string; earnedAt?: Date; kind?: string },
  key: SigningKey,
): Promise<EntitlementDoc> {
  const at = e.earnedAt ?? new Date();
  const doc: EntitlementDoc = {
    "@context": [JETSAM_CONTEXT_URL, ALLEYRUNNER_CONTEXT_URL],
    id: `${e.file}#${e.code}`,
    type: "Entitlement",
    issuer: ALLEYRUNNER_ISSUER,
    subject: e.subject,
    code: e.code,
    "schema:name": e.name,
    earnedAt: isoSeconds(at),
    portable: true,
    cosmeticKind: e.kind ?? "outfit",
  };
  return (await signDocument(doc, key, at)) as EntitlementDoc;
}

export async function verifyEntitlement(
  doc: EntitlementDoc,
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

export function entitlementsToTurtle(docs: EntitlementDoc[]): string {
  const out = [
    `@prefix jetsam: <${NS.jetsam}> .`,
    `@prefix alleyrunner: <${NS.alleyrunner}> .`,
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
      `${iri(d.id)} a jetsam:Entitlement ;`,
      `  jetsam:issuer ${iri(d.issuer)} ;`,
      `  jetsam:subject ${iri(d.subject)} ;`,
      `  jetsam:code ${lit(d.code)} ;`,
      `  schema:name ${lit(d["schema:name"])} ;`,
      `  jetsam:earnedAt ${lit(d.earnedAt)}^^xsd:dateTime ;`,
      `  alleyrunner:portable ${d.portable ? "true" : "false"} ;`,
      `  alleyrunner:cosmeticKind ${lit(d.cosmeticKind)} ;`,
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

export function parseEntitlements(turtle: string, baseIRI: string): EntitlementDoc[] {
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
  const out: EntitlementDoc[] = [];
  for (const [id, p] of props) {
    if (p.get(`${NS.rdf}type`) !== `${NS.jetsam}Entitlement`) continue;
    const proofId = p.get(`${NS.sec}proof`);
    const pr = proofId ? props.get(proofId) : undefined;
    const get = (m: Map<string, string> | undefined, k: string) => m?.get(k) ?? "";
    const strip = (u: string, ns: string) => (u.startsWith(ns) ? u.slice(ns.length) : u);
    const doc: EntitlementDoc = {
      "@context": [JETSAM_CONTEXT_URL, ALLEYRUNNER_CONTEXT_URL, DI_CONTEXT_URL],
      id,
      type: "Entitlement",
      issuer: get(p, `${NS.jetsam}issuer`),
      subject: get(p, `${NS.jetsam}subject`),
      code: get(p, `${NS.jetsam}code`),
      "schema:name": get(p, `${NS.schema}name`),
      earnedAt: get(p, `${NS.jetsam}earnedAt`),
      portable: get(p, `${NS.alleyrunner}portable`) === "true",
      cosmeticKind: get(p, `${NS.alleyrunner}cosmeticKind`),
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
  return out;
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

export async function readOwnEntitlements(file: string, f: Fetch): Promise<EntitlementDoc[]> {
  const t = await readText(file, f);
  return t ? parseEntitlements(t.body, file) : [];
}

/** Append new receipts in one conditional write; codes already there are left alone. */
export async function appendEntitlements(
  file: string,
  add: EntitlementDoc[],
  f: Fetch,
): Promise<void> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const cur = await readText(file, f);
    const existing = cur ? parseEntitlements(cur.body, file) : [];
    const have = new Set(existing.map((d) => d.code));
    const fresh = add.filter((d) => !have.has(d.code));
    if (!fresh.length) return;
    const headers: Record<string, string> = { "content-type": "text/turtle" };
    if (cur?.etag) headers["if-match"] = cur.etag;
    else headers["if-none-match"] = "*";
    const res = await f(file, {
      method: "PUT",
      headers,
      body: entitlementsToTurtle([...existing, ...fresh]),
    });
    if (res.status === 412) continue;
    if (!res.ok) throw new PodError(res.status, `Writing entitlements failed (${res.status})`);
    return;
  }
  throw new PodError(412, "Entitlements kept changing during the write");
}
