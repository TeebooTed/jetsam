// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { crc32, deflateRawSync } from "node:zlib";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

/** Build a ZIP from { path: text | Buffer }, or { path: { data, mode, size } } to misbehave. */
export function makeZip(entries, comment = "") {
  const locals = [];
  const central = [];
  let at = 0;
  for (const [name, value] of Object.entries(entries)) {
    const e = typeof value === "string" || Buffer.isBuffer(value) ? { data: value } : value;
    const data = Buffer.from(e.data);
    const packed = deflateRawSync(data);
    const n = Buffer.from(name);
    const size = e.size ?? data.length;
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(n.length, 26);
    const head = Buffer.alloc(46);
    head.writeUInt32LE(0x02014b50, 0);
    head.writeUInt16LE(8, 10);
    head.writeUInt32LE(crc32(data), 16);
    head.writeUInt32LE(packed.length, 20);
    head.writeUInt32LE(size, 24);
    head.writeUInt16LE(n.length, 28);
    head.writeUInt32LE(((e.mode ?? 0o100644) << 16) >>> 0, 38);
    head.writeUInt32LE(at, 42);
    locals.push(local, n, packed);
    central.push(head, n);
    at += 30 + n.length + packed.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(entries).length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(at, 16);
  end.writeUInt16LE(comment.length, 20);
  return Buffer.concat([...locals, dir, end, Buffer.from(comment)]);
}

export const SHA = "a".repeat(40);
/** The starter game as GitHub would send it. */
export function starterZip(change = {}, sha = SHA) {
  const dir = new URL("../examples/starter/", import.meta.url);
  const files = Object.fromEntries(readdirSync(dir).map((f) => [`starter-HEAD/${f}`, readFileSync(new URL(f, dir))]));
  const manifest = { ...JSON.parse(files["starter-HEAD/jetsam.json"]), ...change };
  files["starter-HEAD/jetsam.json"] = JSON.stringify(manifest);
  return makeZip(files, sha);
}
/** A stand-in for GitHub: { url: Buffer | redirect string }. Records what was asked for. */
export function fakeGitHub(routes) {
  const asked = [];
  const fetchFn = async (url) => {
    asked.push(url);
    const hit = routes[url];
    if (hit === undefined) return new Response("", { status: 404 });
    if (typeof hit === "string") return new Response(null, { status: 302, headers: { location: hit } });
    return new Response(hit);
  };
  return { fetchFn, asked };
}
export function tempDir(t) {
  const dir = mkdtempSync(join(tmpdir(), "jetsam-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
