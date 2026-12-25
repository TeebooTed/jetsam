// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Stands in for GitHub in tests: says which version is newest and serves a folder of installers.
import { createReadStream, existsSync } from "node:fs";
import { createServer } from "node:http";
import { basename, join } from "node:path";

export async function updateServer(version, dir = null) {
  const asked = [];
  const server = createServer((req, res) => {
    const name = basename(new URL(req.url, "http://x").pathname);
    asked.push(name);
    if (name === "latest") return res.end(JSON.stringify({ tag_name: `launcher-v${version}` }));
    if (!dir || !existsSync(join(dir, name))) return res.writeHead(404).end();
    createReadStream(join(dir, name)).pipe(res);
  });
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));
  return { asked, url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() };
}
