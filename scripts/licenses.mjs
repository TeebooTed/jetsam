// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Collect the license of every npm package that ends up in a build of the hub or its games, in
// THIRD-PARTY-LICENSES.txt. Whoever passes on a build has to pass these on too. Runs after bundle.mjs.
import { existsSync, readFileSync, readdirSync, realpathSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (dir) => JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
const found = new Map();
const seen = new Set();

/** Find a package the way Node does: in node_modules here, then in each folder above. */
function locate(name, from) {
  for (let dir = from; ; dir = dirname(dir)) {
    const at = join(dir, "node_modules", name);
    if (existsSync(join(at, "package.json"))) return realpathSync(at);
    if (dir === dirname(dir)) return null;
  }
}
function visit(dir, names) {
  for (const [name, optional] of names) {
    const at = locate(name, dir);
    if (!at) {
      if (optional) continue;
      throw new Error(`${name}, needed by ${dir}, isn't installed`);
    }
    if (seen.has(at)) continue;
    seen.add(at);
    const pkg = read(at);
    if (at.includes("node_modules")) add(at, pkg); // the games' own packages aren't third party
    visit(at, wants(pkg));
  }
}
const wants = (pkg) => [
  ...Object.keys(pkg.dependencies ?? {}).map((n) => [n, n in (pkg.optionalDependencies ?? {})]),
  ...Object.keys(pkg.optionalDependencies ?? {}).map((n) => [n, true]),
  ...Object.keys(pkg.peerDependencies ?? {}).map((n) => [n, true]),
];
function add(dir, pkg) {
  const texts = readdirSync(dir)
    .filter((f) => /^(licen[cs]e|copying|notice)/i.test(f) && !/\.(js|ts|json)$/.test(f))
    .sort()
    .map((f) => readFileSync(join(dir, f), "utf8").trim());
  const license = typeof pkg.license === "string" ? pkg.license : (pkg.license?.type ?? pkg.licenses?.map((l) => l.type).join(" or "));
  if (!texts.length && !license) throw new Error(`${pkg.name} doesn't state a license`);
  const author = typeof pkg.author === "string" ? pkg.author : pkg.author?.name;
  if (!texts.length) texts.push(`License: ${license}. The package has no license file.${author ? ` Author: ${author}.` : ""}`);
  found.set(`${pkg.name} ${pkg.version}`, { license, text: texts.join("\n\n") });
}

const hub = read(root);
// The hub's pages have these two bundled in, though they're only needed while building.
visit(root, [...wants(hub), ["@uvdsl/solid-oidc-client-browser", false], ["n3", false]]);
for (const game of ["steelmerc", "popblock", "alleyrunner"])
  for (const name of readdirSync(join(root, game, "packages"))) {
    const dir = join(root, game, "packages", name);
    if (existsSync(join(dir, "package.json"))) visit(dir, wants(read(dir)));
  }

const names = [...found.keys()].sort();
writeFileSync(
  join(root, "THIRD-PARTY-LICENSES.txt"),
  `Jetsam and its games include these npm packages. Jetsam's own license is in LICENSE.\n\n${names
    .map((n) => `${"=".repeat(78)}\n${n}${found.get(n).license ? ` (${found.get(n).license})` : ""}\n\n${found.get(n).text}\n`)
    .join("\n")}`,
);
console.log(`Collected the licenses of ${names.length} packages.`);
