// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Which version of Jetsam is the newest? The desktop app and the hub (server/updates.mjs) both ask here.

export const REPO = "https://github.com/TeebooTed/jetsam";
const LATEST = "https://api.github.com/repos/TeebooTed/jetsam/releases/latest";
const TAG = /^launcher-v(\d+\.\d+\.\d+)$/;

export const releasePage = (version) => `${REPO}/releases/tag/launcher-v${version}`;

/** Is version `a` newer than `b`? Both look like "1.2.3". */
export function isNewer(a, b) {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
}

/** The newest published version, such as "1.2.3". Drafts don't count. Throws if GitHub can't say. */
export async function latestVersion(fetchFn = fetch, url = LATEST) {
  const res = await fetchFn(url, {
    headers: { accept: "application/vnd.github+json", "user-agent": "Jetsam" },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const version = TAG.exec((await res.json()).tag_name)?.[1];
  if (!version) throw new Error("GitHub's latest release isn't a Jetsam version");
  return version;
}
