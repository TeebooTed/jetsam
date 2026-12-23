// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Build the parts that need building: the pages' scripts and SDK (js/, sdk/) and the games that
// ship with Jetsam (catalog/). All of it is generated, so none of it is committed.
import { build } from "esbuild";
import { spawn } from "node:child_process";
import { cp, mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const at = (...p) => join(root, ...p);
for (const dir of ["js", "sdk", "catalog"]) await rm(at(dir), { recursive: true, force: true });

const pages = { bundle: true, format: "esm", target: "es2022", minify: true, legalComments: "linked" };
await build({
  ...pages,
  entryPoints: { play: at("src/pages/play.js"), pod: at("src/pages/pod.js"), dock: at("src/pages/dock.js"), status: at("src/pages/status.js") },
  outdir: at("js"),
  splitting: true,
  chunkNames: "shared-[hash]",
});
await mkdir(at("sdk"), { recursive: true });
await cp(at("src/sdk/jetsam.js"), at("sdk/jetsam.js")); // readable on purpose: game authors open it

// --- The games that ship with Jetsam. Each is its own pnpm workspace, so they build side by side.
function pnpm(game, ...args) {
  return new Promise((done, fail) => {
    const child = spawn("pnpm", args, {
      cwd: at(game),
      env: { ...process.env, STEELMERC_BASE: "/play/steelmerc/" },
    });
    let output = "";
    for (const stream of [child.stdout, child.stderr]) stream.on("data", (d) => (output += d));
    child.on("error", () => fail(new Error(`Building ${game} needs pnpm: run \`corepack enable\`, then try again.`)));
    child.on("exit", (code) => (code === 0 ? done() : fail(new Error(`Building ${game} failed.\n${output}`))));
  });
}
async function game(id, servers) {
  const out = (...p) => at("catalog", id, ...p);
  await pnpm(id, "install", "--frozen-lockfile");
  await pnpm(id, "--filter", `@${id}/client`, "build");
  await cp(at(id, "packages/client/dist"), out(), { recursive: true });
  await cp(at("src/catalog", id), out(), { recursive: true });
  // signing.ts reads its JSON-LD context from ../context, next to the folder it runs from.
  await cp(at(id, "packages/jetsam/context"), out("context"), { recursive: true });
  await build({
    entryPoints: Object.fromEntries(Object.entries(servers).map(([name, pkg]) => [name, at(id, "packages", pkg, "src/main.ts")])),
    outdir: out(".server"),
    outExtension: { ".js": ".mjs" },
    bundle: true,
    platform: "node",
    target: "node22",
    format: "esm",
    legalComments: "linked",
    // Several dependencies are CommonJS and expect these.
    banner: {
      js: 'import{createRequire as __cr}from"node:module";import{fileURLToPath as __fu}from"node:url";import{dirname as __dn}from"node:path";const require=__cr(import.meta.url),__filename=__fu(import.meta.url),__dirname=__dn(__filename);',
    },
  });
  console.log(`Built ${id}.`);
}
await Promise.all([
  game("steelmerc", { main: "server" }),
  game("popblock", { main: "server", leaderboard: "leaderboard" }),
  game("alleyrunner", { main: "server", leaderboard: "leaderboard" }),
]);
console.log("Built js/, sdk/ and catalog/.");
