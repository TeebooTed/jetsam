// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { between, esc, page } from "../server/render.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const site = JSON.parse(await readFile(join(root, "data/site.json"), "utf8"));
const { games } = JSON.parse(await readFile(join(root, "data/games.json"), "utf8"));
const prototype = await readFile(join(root, "src/prototype/index.html"), "utf8");

const origin = site.origin.replace(/\/$/, "");
const byBay = Object.fromEntries(games.map((game) => [game.bay, game]));
for (const bay of ["01", "02", "03", "04"]) {
  if (!byBay[bay]) throw new Error(`Missing bay ${bay} in data/games.json`);
}
const bay04 = byBay["04"];
if (bay04.status !== "open" && bay04.status !== "sealed") {
  throw new Error('Bay 04 status must be "open" or "sealed"');
}
if (bay04.status === "open" && !/^#[0-9A-Fa-f]{6}$/.test(bay04.color)) {
  throw new Error("An open Bay 04 needs a #RRGGBB color");
}

function replaceAll(source, from, to) {
  if (!source.includes(from)) throw new Error(`Prototype is missing: ${from}`);
  return source.split(from).join(to);
}

function homeHtml() {
  let html = prototype;
  html = replaceAll(html, 'src="assets/', 'src="/assets/');
  html = replaceAll(html, '<a class="nav__brand" href="#"', '<a class="nav__brand" href="/"');
  html = replaceAll(html, 'href="#">Play Steelmerc', `href="${byBay["01"].href}">Play Steelmerc`);
  html = replaceAll(html, 'href="#">Play PopBlock', `href="${byBay["02"].href}">Play PopBlock`);
  html = replaceAll(html, 'href="#">Play AlleyRunner', `href="${byBay["03"].href}">Play AlleyRunner`);
  html = replaceAll(html, 'href="#">Talk to us', 'href="/submit/">Talk to us');
  html = replaceAll(html, 'href="#">Connect your pod', 'href="/pod/">Connect your pod');
  html = replaceAll(html, 'href="#pod">Connect your pod', 'href="/pod/">Connect your pod');
  html = replaceAll(html, 'href="#pod">Connect pod', 'href="/pod/">Connect pod');
  html = replaceAll(html, '<li><a href="#soon">Coming soon</a></li>', '<li><a href="/dock/">Add games</a></li>\n        <li><a href="/#soon">Coming soon</a></li>');
  html = replaceAll(html, '<li><a href="#games">Games</a></li>', '<li><a href="/#games">Games</a></li>');
  html = replaceAll(html, '<li><a href="#pod">Your pod</a></li>', '<li><a href="/#pod">Your pod</a></li>');
  html = replaceAll(html, 'href="#">Learn more about Solid', 'href="/solid/">Learn more about Solid');
  html = replaceAll(html, 'href="#">Steelmerc', `href="${byBay["01"].href}">Steelmerc`);
  html = replaceAll(html, 'href="#">PopBlock', `href="${byBay["02"].href}">PopBlock`);
  html = replaceAll(html, 'href="#">AlleyRunner', `href="${byBay["03"].href}">AlleyRunner`);
  html = replaceAll(html, "href=\"#\">What’s a pod?", 'href="/#pod">What’s a pod?');
  html = replaceAll(html, 'href="#">Connect a pod', 'href="/pod/">Connect a pod');
  html = replaceAll(html, '<li><a href="#">Help', '<li><a href="/status/">Port status</a></li><li><a href="/help/">Help');
  html = replaceAll(html, 'href="#">Open source', 'href="/open-source/">Open source');
  html = replaceAll(html, 'href="#">Developers', 'href="/developers/">Developers');
  html = replaceAll(html, 'href="#">Submit a game', 'href="/submit/">Submit a game');
  html = replaceAll(html, 'href="#">About', 'href="/about/">About');
  html = replaceAll(html, 'href="#">Privacy', 'href="/privacy/">Privacy');
  html = replaceAll(html, 'href="#">Terms', 'href="/terms/">Terms');
  html = replaceAll(html, 'href="#">Contact', 'href="/contact/">Contact');

  html = replaceAll(html, "Jetsam · design prototype v2", 'Jetsam · made by <span class="maker">nDessk</span>');

  const sealedKey = '<a href="#soon"><span class="baykey__n k-sealed">04</span>Sealed</a>';
  if (bay04.status === "sealed") {
    html = replaceAll(
      html,
      sealedKey,
      `<a href="${bay04.href}"><span class="baykey__n k-sealed">04</span>Sealed</a>`,
    );
  } else {
    html = replaceAll(
      html,
      sealedKey,
      `<a href="${bay04.href}"><span class="baykey__n k-bay04">04</span>${esc(bay04.name)}</a>`,
    );
    html = html.replace("<body>", '<body data-bay04="open">');
    const slotStart = html.indexOf('<article class="slot" aria-label="Sealed game slot 4">');
    const slotEnd = html.indexOf("</article>", slotStart);
    if (slotStart < 0) throw new Error("Bay 04 slot not found");
    const lit = `<article class="slot slot--lit" aria-label="${esc(bay04.name)}">
          <div class="slot__file mono"><span><b class="bay">Bay 04</b> · File 04</span><span>${esc(bay04.name)}</span></div>
          <h3 class="slot__title slot__title--open">${esc(bay04.name)}</h3>
          <p class="slot__copy">Docked on Bay 04.</p>
          <a class="btn btn--ghost btn--sm" href="${esc(bay04.href)}">Open ${esc(bay04.name)}</a>
        </article>`;
    html = html.slice(0, slotStart) + lit + html.slice(slotEnd + "</article>".length);
  }

  // The running hub fills these with the games added to it (server/render.mjs).
  const key = between(html, '<ul class="baykey"', "</ul>");
  html = html.replace(key, `<!--BAYKEY-->${key}<!--/BAYKEY-->`);
  const games = between(html, '<section id="games"', "</section>");
  const [, inner] = games.match(/<div class="wrap">([\s\S]*)<\/div>\s*<\/section>$/);
  html = html.replace(games, games.replace(inner, () => `<!--GAMES-->${inner}<!--/GAMES-->`));

  if (html.includes('href="#"')) throw new Error("A placeholder href=\"#\" is still in the home page");

  const title = html.match(/<title>([^<]+)<\/title>/)[1];
  const description = html.match(/name="description" content="([^"]+)"/)[1];
  const head = `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="author" content="${esc(site.author)}">
<meta name="theme-color" content="#05070D">
<link rel="canonical" href="${origin}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${origin}/">
<meta property="og:image" content="${origin}/og.png">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${origin}/og.png">
<link rel="icon" href="/assets/jetsam-mark.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/jetsam-wordmark.svg" as="image">
<link rel="stylesheet" href="/css/styles.css">
<link rel="stylesheet" href="/css/games.css">
<link rel="stylesheet" href="/css/hub.css">
</head>`;
  html = html.replace(/<head>[\s\S]*?<\/head>/, head);
  return { html, title, description };
}

function layout({ title, description, path, main, robots = "index,follow", scripts }) {
  const canonical = `${origin}${path}`;
  const head = `<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(site.author)}">
<meta name="robots" content="${esc(robots)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${origin}/og.png">
<meta name="twitter:card" content="summary_large_image">
`;
  return page({ title, main, chrome, scripts, head });
}

/** `body` is trusted HTML from src/pages. */
function simplePage({ path, eyebrow, title, text, body = "" }) {
  const main = `<section class="pod page">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow eyebrow--plain">${esc(eyebrow)}</p>
        <h2>${esc(title)}</h2>
        ${text ? `<p class="sec-head__sub">${esc(text)}</p>` : ""}
      </header>
      ${body && `<div class="prose">${body}</div>`}
      <p class="back"><a class="btn btn--primary" href="/">Back to the port</a></p>
    </div>
  </section>`;
  return layout({ title: `${title} — Jetsam`, description: text || title, path, main });
}

function gamesCss() {
  const lines = games
    .filter((game) => game.status !== "sealed")
    .map((game) => `  --game-${game.id}: ${game.color};`);
  let css = `/* Copyright 2026 nDessk\n   SPDX-License-Identifier: Apache-2.0 */\n\n/* Generated from data/games.json. Permanent per-game colors. */\n:root {\n${lines.join("\n")}\n}\n`;
  if (bay04.status === "open") {
    css += `\n:root { --game-${bay04.id}: ${bay04.color}; --bay04: ${bay04.color}; }\n`;
    css += `.k-bay04 { color: var(--bay04); border-style: solid; }\n`;
    css += `[data-bay04="open"] .sp-sealed ellipse,\n[data-bay04="open"] .sp-sealed path,\n[data-bay04="open"] .sp-sealed-tag path,\n[data-bay04="open"] .sp-sealed-tag rect { stroke: var(--bay04); }\n`;
    css += `[data-bay04="open"] .sp-sealed-tag text { fill: var(--bay04); }\n`;
    css += `[data-bay04="open"] .slot--lit { border-color: var(--bay04); }\n`;
    css += `[data-bay04="open"] .slot--lit .slot__file span:first-child { color: var(--bay04); }\n`;
  }
  return css;
}

const built = homeHtml();
const chrome = {
  header: between(built.html, '<header class="nav">', "</header>"),
  footer: between(built.html, '<footer class="foot">', "</footer>"),
};
const soon = between(built.html, '<section id="soon"', "</section>");

const pages = [
  ["index.html", built.html],
  ["css/games.css", gamesCss()],
  ["coming-soon/index.html", layout({
    title: "Coming soon — Jetsam",
    description: "New berths are being salvaged and declassified. Same deal: you own the save.",
    path: "/coming-soon/",
    main: soon,
  })],
  ["404.html", layout({
    title: "Page not found — Jetsam",
    description: "That address is not on the Jetsam port.",
    path: "/404.html",
    robots: "noindex,follow",
    main: `<section class="pod page">
    <div class="wrap">
      <header class="sec-head">
        <p class="eyebrow eyebrow--plain">404</p>
        <h2>This berth is empty</h2>
        <p class="sec-head__sub">That address is not on the port.</p>
      </header>
      <p class="back"><a class="btn btn--primary" href="/">Back to the port</a></p>
    </div>
  </section>`,
  })],
];


const extras = [
  ["/open-source/", "Build", "Open source", "Free to use, change and share.", "open-source"],
  ["/submit/", "Build", "Submit a game", "Building on Solid? Open-source games are welcome."],
  ["/developers/", "Build", "Developers", "Make a game that any Jetsam port can add from its GitHub link.", "developers"],
  ["/help/", "Pods", "Help", "", "help"],
  ["/about/", "Jetsam", "About", "A free-floating port. Games where you own the save."],
  ["/privacy/", "Jetsam", "Privacy", "", "privacy"],
  ["/terms/", "Jetsam", "Terms", ""],
  ["/contact/", "Jetsam", "Contact", ""],
  ["/solid/", "Briefing", "Solid", "A Solid pod is a personal data store you control. Games ask permission to read and write to it.", "solid"],
];
for (const [path, eyebrow, title, text, source] of extras) {
  const body = source ? await readFile(join(root, `src/pages/${source}.html`), "utf8") : "";
  const file = `${path.slice(1)}index.html`;
  pages.push([file, simplePage({ path, eyebrow, title, text, body })]);
}

for (const [path, title, description] of [
  ["/pod/", "Your pod", "Connect your Solid pod and look after your saves."],
  ["/status/", "Port status", "What this port is running."],
]) {
  const name = path.replaceAll("/", "");
  const main = await readFile(join(root, `src/pages/${name}.html`), "utf8");
  pages.push([`${name}/index.html`, layout({ title: `${title} — Jetsam`, description, path, main, scripts: [`/js/${name}.js`] })]);
}

const paths = ["/", "/coming-soon/", ...games.filter((game) => game.bay !== "04" || game.status === "open").map((game) => game.href), ...extras.map((item) => item[0])];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((path) => `  <url><loc>${origin}${path === "/" ? "/" : path}</loc></url>`).join("\n")}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
pages.push(["sitemap.xml", sitemap], ["robots.txt", robots]);

for (const [relative, contents] of pages) {
  const full = join(root, relative);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, contents);
}

console.log(`Built home page. Bay 04 is ${bay04.status}${bay04.status === "open" ? ` (${bay04.name})` : ""}.`);
