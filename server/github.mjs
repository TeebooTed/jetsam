// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Fetch a game from a GitHub repository link.

/** Only GitHub's own download hosts are ever contacted, including after redirects. */
const HOSTS = new Set([
  "github.com",
  "codeload.github.com",
  "objects.githubusercontent.com",
  "release-assets.githubusercontent.com",
]);
/** A game with a build step attaches its built files to a release under this name. */
export const RELEASE_ASSET = "jetsam-game.zip";
const MAX_DOWNLOAD = 128 << 20;

/** "https://github.com/owner/repo", "owner/repo", ".../tree/branch" → { owner, repo, ref }, or null. */
export function parseRepo(input) {
  let s = String(input ?? "").trim();
  if (/^[\w.-]+\/[\w.-]+$/.test(s)) s = `https://github.com/${s}`;
  if (/^(www\.)?github\.com\//i.test(s)) s = `https://${s}`;
  let url;
  try {
    url = new URL(s);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || !/^(www\.)?github\.com$/i.test(url.hostname) || url.port) return null;
  const [owner, name, kind, ...rest] = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);
  const repo = name?.replace(/\.git$/, "");
  const word = /^[\w.-]{1,100}$/;
  if (!owner || !repo || !word.test(owner) || !word.test(repo) || /^\.+$/.test(repo) || /^\.+$/.test(owner)) return null;
  let ref = null;
  if (kind === "tree" || kind === "commit") {
    ref = rest.join("/");
    if (!/^[\w./-]{1,200}$/.test(ref) || ref.includes("..")) return null;
  } else if (kind) return null;
  return { owner, repo, ref, url: `https://github.com/${owner}/${repo}` };
}

async function download(url, fetchFn) {
  for (let hop = 0; hop < 6; hop++) {
    const u = new URL(url);
    if (u.protocol !== "https:" || !HOSTS.has(u.hostname)) throw new Error("GitHub sent the download somewhere unexpected.");
    const res = await fetchFn(u.href, { redirect: "manual", signal: AbortSignal.timeout(60_000) });
    if (res.status >= 300 && res.status < 400) {
      url = new URL(res.headers.get("location") ?? "", u).href;
      continue;
    }
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`GitHub answered ${res.status}. Try again in a little while.`);
    const chunks = [];
    let size = 0;
    for await (const chunk of res.body) {
      size += chunk.length;
      if (size > MAX_DOWNLOAD) throw new Error("The download is larger than 128 MB.");
      chunks.push(chunk);
    }
    return Buffer.concat(chunks);
  }
  throw new Error("GitHub redirected too many times.");
}

/** Returns { zip, via: "release" | "source" }. A link to a branch or commit always uses its source. */
export async function fetchGame({ url, owner, repo, ref }, fetchFn = fetch) {
  try {
    if (!ref) {
      const zip = await download(`${url}/releases/latest/download/${RELEASE_ASSET}`, fetchFn);
      if (zip) return { zip, via: "release" };
    }
    const zip = await download(`https://codeload.github.com/${owner}/${repo}/zip/${ref ?? "HEAD"}`, fetchFn);
    if (zip) return { zip, via: "source" };
  } catch (e) {
    if (e instanceof TypeError || e.name === "TimeoutError") throw new Error("This port couldn't reach GitHub.");
    throw e;
  }
  throw new Error("GitHub has no public repository there. Check the link, and that the repository isn't private.");
}
