// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// A small, strict ZIP reader for game downloads. Everything in the file is untrusted.
import { crc32, inflateRawSync } from "node:zlib";

export class ZipError extends Error {}

/**
 * List the regular files in a ZIP: { files: [{ name, size, read() }], comment }.
 * Sizes are enforced while unpacking, so a small file can't expand without limit.
 */
export function readZip(buf, { maxFiles = 4000, maxFile = 64 << 20, maxTotal = 256 << 20 } = {}) {
  const end = buf.lastIndexOf(Buffer.from("PK\x05\x06", "latin1"));
  if (end < 0 || end + 22 > buf.length) throw new ZipError("The download isn't a ZIP file.");
  const count = buf.readUInt16LE(end + 10);
  let p = buf.readUInt32LE(end + 16);
  const comment = buf.toString("utf8", end + 22, end + 22 + buf.readUInt16LE(end + 20));
  if (count === 0xffff || p === 0xffffffff) throw new ZipError("The download is too large.");
  if (count > maxFiles) throw new ZipError(`The download has more than ${maxFiles} files.`);
  const files = [];
  let total = 0;
  for (let i = 0; i < count; i++) {
    if (p + 46 > end || buf.readUInt32LE(p) !== 0x02014b50) throw new ZipError("The ZIP file is damaged.");
    const flags = buf.readUInt16LE(p + 8);
    const method = buf.readUInt16LE(p + 10);
    const crc = buf.readUInt32LE(p + 16);
    const packed = buf.readUInt32LE(p + 20);
    const size = buf.readUInt32LE(p + 24);
    const nameLength = buf.readUInt16LE(p + 28);
    const unixMode = buf.readUInt32LE(p + 38) >>> 16;
    const at = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLength);
    p += 46 + nameLength + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
    const kind = unixMode & 0o170000;
    // Folders are implied by file paths; links could point outside the game's folder.
    if (name.endsWith("/") || (kind !== 0 && kind !== 0o100000)) continue;
    if (flags & 1) throw new ZipError("The ZIP file is encrypted.");
    if (method !== 0 && method !== 8) throw new ZipError(`${name} uses an unsupported compression.`);
    if (size > maxFile) throw new ZipError(`${name} is too large.`);
    total += size;
    if (total > maxTotal) throw new ZipError("The game is too large once unpacked.");
    files.push({
      name,
      size,
      read() {
        if (at + 30 > buf.length || buf.readUInt32LE(at) !== 0x04034b50) throw new ZipError("The ZIP file is damaged.");
        const from = at + 30 + buf.readUInt16LE(at + 26) + buf.readUInt16LE(at + 28);
        const raw = buf.subarray(from, from + packed);
        let data;
        try {
          data = method === 0 ? raw : inflateRawSync(raw, { maxOutputLength: Math.max(1, size) });
        } catch {
          throw new ZipError(`${name} is damaged.`);
        }
        if (data.length !== size || crc32(data) !== crc) throw new ZipError(`${name} is damaged.`);
        return data;
      },
    });
  }
  return { files, comment };
}
