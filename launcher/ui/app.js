// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

const $ = (s) => document.querySelector(s);
let state = await window.jetsam.state();
/** Choosing games: the first run, or after "Add games". */
let choosing = state.firstRun;
let picked = new Set(state.games.map((g) => g.id));

function el(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
}

function card(g, foot) {
  const c = el(
    "article",
    { className: "card" },
    el("div", { className: "file" }, el("b", { textContent: `Bay ${g.bay}` }), el("span", { textContent: g.kind })),
    el("img", { src: `site/art-${g.id}.svg`, alt: "" }),
    el(
      "div",
      { className: "body" },
      el("h2", { textContent: g.name }),
      el("p", { textContent: g.text }),
      el("p", { className: "note", textContent: g.note }),
      foot,
    ),
  );
  c.style.setProperty("--key", g.color);
  return c;
}

function choice(g) {
  const box = el("input", { type: "checkbox", checked: picked.has(g.id) });
  box.addEventListener("change", () => {
    if (box.checked) picked.add(g.id);
    else picked.delete(g.id);
    renderBar();
  });
  // The whole card is the label, so a click anywhere ticks it.
  const label = el("label", { className: "pick" });
  label.append(card(g, el("div", { className: "foot" }, box, el("span", { textContent: "Add this game" }))));
  return label;
}

function owned(g) {
  const play = el("button", { className: "primary", textContent: "Play", ariaLabel: `Play ${g.name}` });
  play.addEventListener("click", () => window.jetsam.play(g.id));
  const remove = el("button", { className: "quiet", textContent: "Remove", ariaLabel: `Remove ${g.name}` });
  remove.addEventListener("click", async () => {
    state = await window.jetsam.remove(g.id);
    render();
  });
  return card(g, el("div", { className: "foot" }, play, remove));
}

function renderBar() {
  const n = picked.size;
  $("#bar").hidden = !choosing;
  $("#add").disabled = n === 0;
  $("#add").textContent = n === 0 ? "Pick a game" : `Add ${n} game${n === 1 ? "" : "s"}`;
  $("#skip").textContent = state.firstRun ? "Not now" : "Cancel";
}

function render() {
  const mine = state.games.filter((g) => g.added);
  const rest = state.games.filter((g) => !g.added);
  $("#version").textContent = `Version ${state.version}`;
  $("#more").replaceChildren();
  $("#pods").hidden = choosing; // one decision at a time: games first
  if (choosing) {
    $("#title").textContent = "Choose your games";
    $("#lede").textContent = "Pick what you'd like to play. You can add or remove games later.";
    $("#games").replaceChildren(...rest.map(choice));
  } else {
    $("#title").textContent = "Your games";
    $("#lede").textContent = mine.length
      ? "They run on this computer, with no internet or account needed. F11 switches to full screen."
      : "No games added yet.";
    $("#games").replaceChildren(...mine.map(owned));
    if (rest.length) {
      const b = el("button", { textContent: "Add games" });
      b.addEventListener("click", () => {
        choosing = true;
        picked = new Set();
        render();
      });
      $("#more").replaceChildren(b);
    }
  }
  renderBar();
  renderUpdate();
}

function renderUpdate() {
  const { on, available, phase, percent, installs } = state.update;
  $("#updates-on input").checked = on;
  $("#update").hidden = !available;
  if (!available) return;
  const text = {
    idle: `Jetsam ${available} is out. ${installs ? "Jetsam will restart to update." : "Download it and install it over this one."} Your games and progress stay.`,
    downloading: `Downloading Jetsam ${available}. You can keep playing.`,
    ready: `Jetsam ${available} is ready. It installs when you restart or close Jetsam.`,
    failed: `Jetsam ${available} couldn't update itself. Download it and install it over this one.`,
  }[phase];
  // Only on a change, so a screen reader doesn't repeat it with every percent.
  if ($("#update-text").textContent !== text) $("#update-text").textContent = text;
  $("#update-now").disabled = phase === "downloading";
  $("#update-now").textContent = {
    idle: installs ? "Update now" : "Get the update",
    downloading: `${percent}%`,
    ready: "Restart now",
    failed: "Get the update",
  }[phase];
}
window.jetsam.onUpdate((update) => {
  state.update = update;
  renderUpdate();
});
$("#update-now").addEventListener("click", () => window.jetsam.update());
$("#whats-new").addEventListener("click", () => window.jetsam.whatsNew());
$("#updates-on input").addEventListener("change", async (e) => {
  state = await window.jetsam.updatesOn(e.target.checked);
  renderUpdate();
});

async function finish(ids) {
  state = await window.jetsam.add(ids);
  choosing = false;
  render();
}
$("#add").addEventListener("click", () => finish([...picked]));
$("#skip").addEventListener("click", () => finish([]));
render();
