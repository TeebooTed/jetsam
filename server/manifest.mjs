// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// jetsam.json: what makes a game Jetsam-compatible (docs/compatible-games.md).

export const MANIFEST_VERSION = 1;
const ID = /^[a-z][a-z0-9-]{1,31}$/;
const COLOR = /^#[0-9a-f]{6}$/i;

/** A relative path that stays inside the game's folder, or null. */
export function safePath(p) {
  if (typeof p !== "string" || !p || p.length > 300) return null;
  if (/[\\\0:]/.test(p) || p.startsWith("/")) return null;
  const parts = p.split("/").filter((s) => s !== "" && s !== ".");
  if (!parts.length || parts.some((s) => s === ".." || s.startsWith("."))) return null;
  return parts.join("/");
}

function text(v, max) {
  if (typeof v !== "string") return null;
  // Control and direction-override characters could disguise a name on the "Add this game?" page.
  const t = v.replace(/[\p{Cc}\p{Cf}]/gu, " ").replace(/\s+/g, " ").trim();
  return t && t.length <= max ? t : null;
}

/** Check a manifest. Returns { manifest } with only known fields, or { errors } in plain words. */
export function readManifest(raw) {
  let m;
  try {
    m = JSON.parse(raw);
  } catch {
    return { errors: ["jetsam.json isn't valid JSON."] };
  }
  if (!m || typeof m !== "object" || Array.isArray(m)) return { errors: ["jetsam.json must be an object."] };
  if (m.jetsam !== MANIFEST_VERSION)
    return {
      errors: [
        Number.isInteger(m.jetsam) && m.jetsam > MANIFEST_VERSION
          ? "This game needs a newer Jetsam. Update this port and try again."
          : `"jetsam" must be ${MANIFEST_VERSION}.`,
      ],
    };
  const errors = [];
  const need = (ok, message) => ok || errors.push(message);
  const out = {
    jetsam: MANIFEST_VERSION,
    id: m.id,
    name: text(m.name, 40),
    version: text(m.version, 32),
    summary: text(m.summary, 200),
    entry: safePath(m.entry ?? "index.html"),
    root: m.root === undefined || m.root === "." ? "" : safePath(m.root),
    genre: text(m.genre ?? "Game", 30),
    color: m.color ?? "#7DF9FF",
    features: [],
    art: null,
    license: m.license === undefined ? null : text(m.license, 60),
    save: { merge: m.save?.merge ?? "best", stats: [] },
  };
  need(typeof m.id === "string" && ID.test(m.id), '"id" must be 2 to 32 lowercase letters, digits or hyphens.');
  need(out.name, '"name" is required, up to 40 characters.');
  need(out.version, '"version" is required, such as "1.0.0".');
  need(out.summary, '"summary" is required, up to 200 characters.');
  need(out.entry && /\.html?$/i.test(out.entry), '"entry" must be an HTML file inside the game\'s folder.');
  need(out.root !== null, '"root" must be a folder inside the repository.');
  need(out.genre, '"genre" can be up to 30 characters.');
  need(COLOR.test(out.color), '"color" must look like #7DF9FF.');
  need(["best", "latest"].includes(out.save.merge), '"save.merge" must be "best" or "latest".');
  if (m.art !== undefined) {
    out.art = safePath(m.art);
    need(out.art && /\.(svg|png|jpe?g|webp)$/i.test(out.art), '"art" must be an SVG, PNG, JPEG or WebP file.');
  }
  if (m.features !== undefined) {
    const list = Array.isArray(m.features) ? m.features.map((f) => text(f, 24)) : [null];
    need(list.length <= 6 && list.every(Boolean), '"features" can list up to 6 short labels.');
    out.features = list;
  }
  if (m.save?.stats !== undefined) {
    const list = Array.isArray(m.save.stats) ? m.save.stats : [null];
    const clean = list.map((s) => ({ key: text(s?.key, 40), label: text(s?.label, 40) }));
    need(clean.length <= 4 && clean.every((s) => s.key && s.label), '"save.stats" can list up to 4 { key, label } pairs.');
    out.save.stats = clean;
  }
  return errors.length ? { errors } : { manifest: out };
}
