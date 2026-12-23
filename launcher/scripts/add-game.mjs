// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Puts a game's built client into the launcher.
// Usage: npm run add-game -- <id> <path to the game's repository>
// Builds it there (pnpm install && pnpm build), copies packages/client/dist to games/<id>, and
// records the commit it came from. The game must already have a line in games/catalog.json.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [id, from] = process.argv.slice(2);
const games = join(dirname(fileURLToPath(import.meta.url)), "..", "games");
const file = join(games, "catalog.json");
const catalog = JSON.parse(readFileSync(file, "utf8"));
const game = catalog.games.find((g) => g.id === id);
if (!game || !from) {
  console.error(`Usage: npm run add-game -- <${catalog.games.map((g) => g.id).join("|")}> <path>`);
  process.exit(1);
}
const repo = resolve(from);
const run = (cmd, args) =>
  execFileSync(cmd, args, { cwd: repo, stdio: "inherit", shell: process.platform === "win32" });
if (execFileSync("git", ["status", "--porcelain"], { cwd: repo }).length) {
  console.error(`${repo} has uncommitted changes; commit them first so the build can be traced.`);
  process.exit(1);
}
run("pnpm", ["install", "--frozen-lockfile"]);
run("pnpm", ["build"]);
const dist = join(repo, "packages", "client", "dist");
if (!existsSync(join(dist, "index.html"))) throw new Error(`no build in ${dist}`);
rmSync(join(games, id), { recursive: true, force: true });
cpSync(dist, join(games, id), { recursive: true });
game.commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: repo }).toString().trim();
writeFileSync(file, `${JSON.stringify(catalog, null, 2)}\n`);
console.log(`${game.name}: added build of ${game.commit}`);
