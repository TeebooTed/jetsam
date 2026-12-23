// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { readFileSync, renameSync, writeFileSync } from "node:fs";
import { extname, join, normalize, sep } from "node:path";

/** The games that ship inside this version of the app. */
export function readCatalog(gamesDir) {
  return JSON.parse(readFileSync(join(gamesDir, "catalog.json"), "utf8")).games;
}

/** Which games the player added. One small file on this computer; nothing is sent anywhere. */
export class Library {
  constructor(file, catalog) {
    this.file = file;
    this.known = new Set(catalog.map((g) => g.id));
    this.added = null; // null: never chosen, so show the first-run screen
    try {
      const saved = JSON.parse(readFileSync(file, "utf8")).added;
      if (Array.isArray(saved)) this.added = saved.filter((id) => this.known.has(id));
    } catch {
      /* first run, or an unreadable file: choose again */
    }
  }
  add(ids) {
    const next = new Set(this.added ?? []);
    for (const id of ids) if (this.known.has(id)) next.add(id);
    this.#save([...next]);
  }
  remove(id) {
    this.#save((this.added ?? []).filter((x) => x !== id));
  }
  has(id) {
    return !!this.added?.includes(id);
  }
  #save(added) {
    this.added = added;
    // Write beside, then swap, so a crash can't leave half a file.
    writeFileSync(`${this.file}.tmp`, JSON.stringify({ added }));
    renameSync(`${this.file}.tmp`, this.file);
  }
}

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".wasm": "application/wasm",
  ".glb": "model/gltf-binary",
};
export const contentType = (path) => TYPES[extname(path).toLowerCase()] ?? "application/octet-stream";

/** The file a request asks for, or null if it points outside the folder. */
export function resolveInside(root, pathname) {
  let path;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (path.includes("\0") || path.includes("\\")) return null;
  if (path.endsWith("/")) path += "index.html";
  const full = normalize(join(root, path));
  return full.startsWith(root + sep) ? full : null;
}
