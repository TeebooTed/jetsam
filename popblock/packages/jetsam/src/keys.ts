// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { POPBLOCK_KEYS, POPBLOCK_KEY_ID, type SigningKey } from "./signing";

/**
 * The signing key comes from the environment (.env, git-ignored; CLAUDE.md rule 6).
 * POPBLOCK_SIGNING_PUBLIC_KEY and POPBLOCK_SIGNING_SECRET_KEY are multibase Ed25519 Multikeys.
 */
export function signingKeyFromEnv(env: NodeJS.ProcessEnv = process.env): SigningKey {
  const pub = env.POPBLOCK_SIGNING_PUBLIC_KEY;
  const sec = env.POPBLOCK_SIGNING_SECRET_KEY;
  if (!pub || !sec || pub.startsWith("placeholder") || sec.startsWith("placeholder")) {
    throw new Error("Missing signing key. Run `pnpm keys:dev` to create a dev key in .env.");
  }
  return {
    id: POPBLOCK_KEY_ID,
    controller: POPBLOCK_KEYS,
    publicKeyMultibase: pub,
    secretKeyMultibase: sec,
  };
}

/** Public keys whose signatures we accept (today: our own current key). */
export function trustedKeys(
  key: SigningKey,
): { id: string; controller: string; publicKeyMultibase: string }[] {
  return [{ id: key.id, controller: key.controller, publicKeyMultibase: key.publicKeyMultibase }];
}
