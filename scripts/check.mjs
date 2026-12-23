// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { execFileSync } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const site = JSON.parse(await readFile(join(root, "data/site.json"), "utf8"));
const { games } = JSON.parse(await readFile(join(root, "data/games.json"), "utf8"));
const origin = site.origin.replace(/\/$/, "");
const errors = [];
const fail = (message) => errors.push(message);

const home = await readFile(join(root, "index.html"), "utf8");
const css = await readFile(join(root, "css/styles.css"), "utf8");
const gamesCss = await readFile(join(root, "css/games.css"), "utf8");

const required = [
  "<!--GAMES-->",
  "<!--BAYKEY-->",
  "Play the game.",
  "Keep the save.",
  "A free-floating port for player-owned games.",
  "Launch titles",
  "Steelmerc",
  "PopBlock",
  "AlleyRunner",
  "More open-source games on the way",
  "Your pod, your save",
  "A free-floating port. Games where you own the save.",
  'Jetsam · made by <span class="maker">nDessk</span>',
  "DRIFT LOG // POSITION",
];
for (const phrase of required) {
  if (!home.includes(phrase)) fail(`home is missing prototype copy: ${phrase}`);
}
if (home.includes('href="#"')) fail("a placeholder href remains");
if (home.includes("Fraunces") || css.includes("Outfit")) fail("stand-in fonts are still referenced");
if (!css.includes("prefers-reduced-motion") || !css.includes("animation:none")) {
  fail("reduced motion does not disable animation");
}
for (const game of games.filter((item) => item.status !== "sealed")) {
  if (!gamesCss.includes(`--game-${game.id}: ${game.color}`)) fail(`missing token ${game.id}`);
  if (!home.includes(`href="${game.href}"`)) fail(`home does not link to ${game.href}`);
}
const bay04 = games.find((game) => game.bay === "04");
if (!home.includes(`href="${bay04.href}"`)) fail("Bay 04 link is not wired");
if (bay04.status === "sealed" && !home.includes(">Sealed<")) fail("sealed Bay 04 label changed");

const allowed = [origin, "http://www.w3.org/2000/svg", "http://www.w3.org/1999/xlink", "http://www.sitemaps.org/schemas/sitemap/0.9"];
for (const file of ["index.html", "css/styles.css", "css/games.css", "404.html", "coming-soon/index.html"]) {
  const text = await readFile(join(root, file), "utf8");
  for (const url of text.match(/https?:\/\/[^"'()\s<]+/g) || []) {
    const clean = url.replace(/[.,)]$/, "");
    if (!allowed.some((prefix) => clean.startsWith(prefix))) fail(`${file} has external URL ${clean}`);
  }
}

async function exists(urlPath) {
  const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\//, "").replace(/\/$/, "/index.html");
  try {
    await stat(join(root, rel));
    return true;
  } catch {
    return false;
  }
}
for (const file of ["index.html", "404.html", "coming-soon/index.html", "robots.txt", "sitemap.xml"]) {
  const text = await readFile(join(root, file), "utf8");
  for (const match of text.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const path = match[1].split("#")[0];
    // The hub answers these itself (server/port.mjs).
    if (!path || path === "/" || /^\/(dock|games|play)\//.test(path)) continue;
    if (!(await exists(path))) fail(`${file} links to missing ${match[1]}`);
  }
}
for (const name of ["assets/jetsam-mark.svg", "assets/noise.svg", "fonts/ChakraPetch-Bold.ttf", "fonts/Inter-Variable.ttf", "fonts/IBMPlexMono-Regular.ttf", "fonts/SpecialElite-Regular.ttf"]) {
  try { await stat(join(root, name)); } catch { fail(`missing ${name}`); }
}

// Every source file says who made it. The license lets people build on this as long as that stays.
const sources = execFileSync("git", ["ls-files", "-co", "--exclude-standard"], { cwd: root, encoding: "utf8" });
for (const file of sources.split("\n")) {
  if (!/\.(ts|js|mjs|cjs|css|py)$/.test(file) || file.endsWith("basis/basis_transcoder.js")) continue;
  if (/^launcher\/games\/[^/]+\//.test(file)) continue; // built copies of the games, made by launcher/scripts/add-game.mjs
  const text = await readFile(join(root, file), "utf8").catch(() => null); // null: deleted, not committed yet
  if (text && !text.slice(0, 200).includes("Copyright 2026 nDessk")) fail(`${file} is missing the nDessk copyright line`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Prototype copy, tokens, fonts, links and reduced motion check passed.");
