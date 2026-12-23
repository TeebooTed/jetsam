// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { readFileSync } from "node:fs";
import { DataIntegrityProof } from "@digitalbazaar/data-integrity";
import { cryptosuite as eddsaRdfc2022 } from "@digitalbazaar/eddsa-rdfc-2022-cryptosuite";
import * as Ed25519Multikey from "@digitalbazaar/ed25519-multikey";
import jsigs from "jsonld-signatures";
import * as diContext from "@digitalbazaar/data-integrity-context";
import * as multikeyContext from "@digitalbazaar/multikey-context";

/** Fixed identifiers (jetsam-platform.md). Placeholders until the domain exists; never fetched. */
export const JETSAM_CONTEXT_URL = "https://jetsam.world/ns/v1.jsonld";
export const ALLEYRUNNER_ISSUER = "https://alleyrunner.jetsam.world/#game";
export const ALLEYRUNNER_KEYS = "https://alleyrunner.jetsam.world/keys";
export const ALLEYRUNNER_KEY_ID = `${ALLEYRUNNER_KEYS}#2026`;

const jetsamContext = JSON.parse(
  readFileSync(new URL("../context/v1.jsonld", import.meta.url), "utf8"),
) as object;
/**
 * Alley Runner's own terms (ranked results, cosmetic portability): game-specific, in the alleyrunner:
 * namespace, not jetsam: (CLAUDE.md rule 4). Never fetched either.
 */
export const ALLEYRUNNER_CONTEXT_URL = "https://alleyrunner.jetsam.world/ns/v1.jsonld";
const gameContext = JSON.parse(
  readFileSync(new URL("../context/alleyrunner-v1.jsonld", import.meta.url), "utf8"),
) as object;

/** A signing key: the public half is published; the secret half lives only in `.env`. */
export interface SigningKey {
  id: string;
  controller: string;
  publicKeyMultibase: string;
  secretKeyMultibase: string;
}

export async function generateSigningKey(
  id = ALLEYRUNNER_KEY_ID,
  controller = ALLEYRUNNER_KEYS,
): Promise<SigningKey> {
  const kp = await Ed25519Multikey.generate({ id, controller });
  return {
    id,
    controller,
    publicKeyMultibase: kp.publicKeyMultibase,
    secretKeyMultibase: kp.secretKeyMultibase!,
  };
}

/** The verification method and controller documents for a public key. */
function keyDocuments(publicKeyMultibase: string, id: string, controller: string) {
  const vm = {
    "@context": multikeyContext.CONTEXT_URL,
    id,
    type: "Multikey",
    controller,
    publicKeyMultibase,
  };
  const controllerDoc = {
    "@context": multikeyContext.CONTEXT_URL,
    id: controller,
    assertionMethod: [id],
  };
  return { vm, controllerDoc };
}

/**
 * Offline document loader: only the contexts and keys we ship. Nothing is fetched at runtime
 * (jetsam-platform.md: treat jetsam.world as a fixed identifier).
 */
export function makeDocumentLoader(
  trusted: { id: string; controller: string; publicKeyMultibase: string }[],
) {
  const docs = new Map<string, object>([
    [JETSAM_CONTEXT_URL, jetsamContext],
    [ALLEYRUNNER_CONTEXT_URL, gameContext],
    [diContext.CONTEXT_URL, diContext.CONTEXT],
    [multikeyContext.CONTEXT_URL, multikeyContext.CONTEXT],
  ]);
  for (const k of trusted) {
    const { vm, controllerDoc } = keyDocuments(k.publicKeyMultibase, k.id, k.controller);
    docs.set(k.id, vm);
    docs.set(k.controller, controllerDoc);
  }
  return async (url: string) => {
    const doc = docs.get(url);
    if (!doc) throw new Error(`Document not available offline: ${url}`);
    return { contextUrl: null, documentUrl: url, document: doc };
  };
}

/** Sign a JSON-LD document with an eddsa-rdfc-2022 Data Integrity proof. */
export async function signDocument<T extends object>(
  doc: T,
  key: SigningKey,
  created = new Date(),
): Promise<T & { proof: Record<string, unknown> }> {
  const kp = await Ed25519Multikey.from({
    "@context": multikeyContext.CONTEXT_URL,
    type: "Multikey",
    id: key.id,
    controller: key.controller,
    publicKeyMultibase: key.publicKeyMultibase,
    secretKeyMultibase: key.secretKeyMultibase,
  });
  const suite = new DataIntegrityProof({ signer: kp.signer(), cryptosuite: eddsaRdfc2022 });
  (suite as { date?: Date }).date = created;
  const { controllerDoc } = keyDocuments(key.publicKeyMultibase, key.id, key.controller);
  const signed = await jsigs.sign(structuredClone(doc), {
    suite,
    purpose: new jsigs.purposes.AssertionProofPurpose({ controller: controllerDoc }),
    documentLoader: makeDocumentLoader([key]),
  });
  return signed as T & { proof: Record<string, unknown> };
}

/** Verify a document's proof against the given trusted public keys only. */
export async function verifyDocument(
  doc: object,
  trusted: { id: string; controller: string; publicKeyMultibase: string }[],
): Promise<{ verified: boolean; error?: string }> {
  const proof = (doc as { proof?: { verificationMethod?: string } }).proof;
  const key = trusted.find((k) => k.id === proof?.verificationMethod);
  if (!proof || !key) return { verified: false, error: "unknown or missing signing key" };
  const suite = new DataIntegrityProof({ cryptosuite: eddsaRdfc2022 });
  const { controllerDoc } = keyDocuments(key.publicKeyMultibase, key.id, key.controller);
  try {
    const result = await jsigs.verify(structuredClone(doc), {
      suite,
      purpose: new jsigs.purposes.AssertionProofPurpose({ controller: controllerDoc }),
      documentLoader: makeDocumentLoader(trusted),
    });
    return result.verified
      ? { verified: true }
      : {
          verified: false,
          error: String((result.error as Error)?.message ?? result.error ?? "invalid proof"),
        };
  } catch (e) {
    return { verified: false, error: (e as Error).message };
  }
}
