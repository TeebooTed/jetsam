// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Local test pod (Community Solid Server) with automatic restart.
// The server occasionally halts on an uncaught stream error after an internal lock expires
// (inside the server and its RDF stream library; see Steelmerc docs/open-questions.md). Data is on disk in
// .pod-data, so restarting loses nothing. Local development only.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const bin = join(root, "node_modules", ".bin", "community-solid-server");
const args = ["-p", "3011", "-c", "@css:config/file.json", "-f", "./.pod-data", "-l", "warn"];
let starts = [];

function run() {
  const now = Date.now();
  starts = starts.filter((t) => now - t < 60_000).concat(now);
  if (starts.length > 5) {
    console.error("pod: crashed more than 5 times in a minute; giving up");
    process.exit(1);
  }
  const child = spawn(bin, args, { cwd: root, stdio: "inherit" });
  child.on("exit", (code, signal) => {
    if (signal === "SIGTERM" || signal === "SIGINT") process.exit(0);
    console.error(`pod: server exited (${code ?? signal}); restarting in 1 s`);
    setTimeout(run, 1000);
  });
  for (const s of ["SIGINT", "SIGTERM"]) process.once(s, () => child.kill(s));
}
run();
