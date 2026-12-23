// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Copies the site's art and fonts the launcher uses, so there is one original of each.
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readCatalog } from "../library.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "ui", "site");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const files = [
  "assets/jetsam-wordmark.svg",
  ...readCatalog(join(root, "games")).map((g) => `assets/art-${g.id}.svg`),
  ...["ChakraPetch-Bold", "ChakraPetch-SemiBold", "Inter-Variable", "IBMPlexMono-Medium"].map(
    (f) => `fonts/${f}.woff2`,
  ),
];
for (const f of files) cpSync(join(root, "..", f), join(out, f.split("/").pop()));
