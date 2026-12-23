// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// HTML shared by the page build (scripts/build.mjs) and the running hub (server/port.mjs).

export function esc(value) {
  return String(value).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}

export function between(source, start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  if (from < 0 || to < 0) throw new Error(`Missing ${start}`);
  return source.slice(from, to + end.length);
}
/** Replace what sits between <!--NAME--> and <!--/NAME-->. */
export function fill(html, name, content) {
  const region = between(html, `<!--${name}-->`, `<!--/${name}-->`);
  return html.replace(region, () => content);
}

/** An interior page. `chrome` is the home page's header and footer. */
export function page({ title, main, chrome, scripts = [], head = "" }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="theme-color" content="#05070D">
${head}<link rel="icon" href="/assets/jetsam-mark.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/css/styles.css">
<link rel="stylesheet" href="/css/games.css">
<link rel="stylesheet" href="/css/hub.css">
${scripts.map((s) => `<script type="module" src="${s}"></script>\n`).join("")}</head>
<body class="sub">
<a class="skip" href="#main">Skip to content</a>
${chrome.header}
<main id="main">
${main}
</main>
${chrome.footer}
</body>
</html>
`;
}

const art = (g) => (g.art ? `/packages/${g.id}/${g.art.split("/").map(encodeURIComponent).join("/")}` : null);

/** A game's card, in the home page's card design. */
export function card(g, action) {
  const src = g.artUrl ?? art(g);
  return `<article class="card" id="bay-${esc(g.bay ?? g.id)}" style="--key:${esc(g.color)}">
          <div class="card__file mono"><span><b class="bay">${g.bay ? `Bay ${esc(g.bay)}` : "Ready to add"}</b></span><span>${esc(g.genre)}</span></div>
          <div class="card__art">${src ? `<img src="${esc(src)}" alt="" width="600" height="340">` : `<div class="card__blank" aria-hidden="true">${esc(g.name.slice(0, 1))}</div>`}</div>
          <div class="card__body">
            <h3>${esc(g.name)}</h3>
            <p>${esc(g.summary)}</p>
            ${g.features?.length ? `<ul class="chips">${g.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
            <div class="card__foot">${action}</div>
          </div>
        </article>`;
}
export const playButton = (g) =>
  `<a class="btn btn--primary btn--sm" href="/play/${esc(g.id)}/">Play ${esc(g.name)}</a>
              <span class="pod-tag mono"><span class="hex" aria-hidden="true"></span>Saves to your pod</span>`;

/** The home page's games section for this hub. */
export function gamesSection(games) {
  const empty = `<article class="slot slot--build">
          <div class="slot__plus" aria-hidden="true">+</div>
          <h3 class="slot__title slot__title--open">The bays are empty</h3>
          <p class="slot__copy">Add a game that ships with Jetsam, or paste a link to one on GitHub.</p>
          <a class="btn btn--primary btn--sm" href="/dock/">Add your first game</a>
        </article>`;
  return `<header class="sec-head">
        <p class="eyebrow eyebrow--plain">Docking manifest</p>
        <h2 id="games-h">Games on this port</h2>
        <p class="sec-head__sub">${games.length ? "One rule: your progress leaves with you." : "Nothing has docked yet."}</p>
      </header>
      <div class="cards">${games.length ? games.map((g) => card(g, playButton(g))).join("\n") : empty}</div>
      ${games.length ? `<p class="back"><a class="btn btn--ghost btn--sm" href="/dock/">Add or remove games</a></p>` : ""}`;
}
export function bayKey(games) {
  const links = games
    .slice(0, 6)
    .map((g) => `<li><a href="/play/${esc(g.id)}/"><span class="baykey__n" style="color:${esc(g.color)}">${esc(g.bay)}</span>${esc(g.name)}</a></li>`);
  links.push(`<li><a href="/dock/"><span class="baykey__n k-cyan">+</span>Add games</a></li>`);
  return `<ul class="baykey" aria-label="Docking bays">${links.join("")}</ul>`;
}

/** The page around a sandboxed game. */
export function stage(g) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(g.name)} — Jetsam</title>
<meta name="theme-color" content="#05070D">
<link rel="icon" href="/assets/jetsam-mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="/css/styles.css">
<link rel="stylesheet" href="/css/play.css">
<script type="module" src="/js/play.js"></script>
</head>
<body class="stage" data-game="${esc(g.id)}" data-merge="${esc(g.save.merge)}" style="--key:${esc(g.color)}">
<header class="bar">
  <a href="/">← Port</a>
  <h1>${esc(g.name)}</h1>
  <a class="save" data-save href="/pod/"><i aria-hidden="true"></i><span role="status"></span></a>
  <button type="button" data-sound>Sound on</button>
</header>
<iframe title="${esc(g.name)}" sandbox="allow-scripts allow-pointer-lock" allow="fullscreen; gamepad; clipboard-write; autoplay" data-src="/packages/${esc(g.id)}/${esc(g.entry)}"></iframe>
</body>
</html>
`;
}
