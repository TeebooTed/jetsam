// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Minimal declarations for Digital Bazaar's untyped ESM packages (only what we call).
declare module "@digitalbazaar/data-integrity" {
  export class DataIntegrityProof {
    constructor(opts: { signer?: unknown; cryptosuite: unknown });
  }
}
declare module "@digitalbazaar/eddsa-rdfc-2022-cryptosuite" {
  export const cryptosuite: unknown;
}
declare module "@digitalbazaar/ed25519-multikey" {
  export interface KeyPair {
    id?: string;
    controller?: string;
    publicKeyMultibase: string;
    secretKeyMultibase?: string;
    signer(): unknown;
    export(opts: {
      publicKey?: boolean;
      secretKey?: boolean;
      includeContext?: boolean;
    }): Promise<Record<string, unknown>>;
  }
  export function generate(opts?: { id?: string; controller?: string }): Promise<KeyPair>;
  export function from(key: Record<string, unknown>): Promise<KeyPair>;
}
declare module "jsonld-signatures" {
  const jsigs: {
    sign(
      doc: object,
      opts: { suite: unknown; purpose: unknown; documentLoader: unknown },
    ): Promise<Record<string, unknown>>;
    verify(
      doc: object,
      opts: { suite: unknown; purpose: unknown; documentLoader: unknown },
    ): Promise<{ verified: boolean; error?: unknown }>;
    purposes: {
      AssertionProofPurpose: new (opts?: {
        controller?: object;
        date?: string | Date;
        maxTimestampDelta?: number;
      }) => unknown;
    };
  };
  export default jsigs;
}
declare module "@digitalbazaar/data-integrity-context" {
  export const CONTEXT_URL: string;
  export const CONTEXT: object;
}
declare module "@digitalbazaar/multikey-context" {
  export const CONTEXT_URL: string;
  export const CONTEXT: object;
}
