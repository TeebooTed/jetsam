// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { STEELMERC_KEYS, STEELMERC_KEY_ID, type SigningKey } from "./signing";

/**
 * The signing key comes from the environment (.env, git-ignored; CLAUDE.md rule 6).
 * STEELMERC_SIGNING_PUBLIC_KEY and STEELMERC_SIGNING_SECRET_KEY are multibase Ed25519 Multikeys.
 */
export function signingKeyFromEnv(env: NodeJS.ProcessEnv = process.env): SigningKey {
  const pub = env.STEELMERC_SIGNING_PUBLIC_KEY;
  const sec = env.STEELMERC_SIGNING_SECRET_KEY;
  if (!pub || !sec || pub.startsWith("placeholder") || sec.startsWith("placeholder")) {
    throw new Error("Missing signing key. Run `pnpm keys:dev` to create a dev key in .env.");
  }
  return {
    id: STEELMERC_KEY_ID,
    controller: STEELMERC_KEYS,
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
