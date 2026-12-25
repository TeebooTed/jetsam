// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// /dock/: the owner's list of games.
const $ = (s) => document.querySelector(s);
let state = { owner: false, games: [], available: [], soon: [] };

/** Build elements with textContent only: names and links here come from strangers' repositories. */
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}
function say(text, bad = false) {
  $("#message").textContent = text;
  $("#message").dataset.bad = String(bad);
}
async function call(action, body) {
  let res;
  try {
    res = await fetch(`/hub/${action}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("The port didn't answer. Is it still running?");
  }
  const reply = await res.json();
  if (res.status === 401) state.owner = false;
  if (!res.ok) throw new Error(reply.error);
  return reply;
}
async function run(button, busy, fn) {
  const label = button.textContent;
  button.disabled = true;
  button.textContent = busy;
  try {
    await fn();
  } catch (e) {
    say(e.message, true);
    render();
  } finally {
    button.disabled = false;
    button.textContent = label;
  }
}
const button = (text, kind, onclick) =>
  el("button", { type: "button", className: `btn btn--${kind} btn--sm`, textContent: text, onclick });
const repoName = (url) => url.replace("https://github.com/", "");

function row(g, ...actions) {
  const from = g.source
    ? el("a", { href: g.source.url, rel: "noreferrer", textContent: repoName(g.source.url) })
    : el("span", { textContent: "Ships with Jetsam" });
  const node = el(
    "article",
    { className: "row" },
    el("div", { className: "row__text" },
      el("h4", { textContent: g.name }),
      el("p", { textContent: g.summary }),
      g.update && el("p", { className: "fresh", textContent: "Update available" }),
      el("p", { className: "hint" }, `Version ${g.version} · `, from, g.source?.commit ? ` at ${g.source.commit.slice(0, 7)}` : ""),
    ),
    el("div", { className: "row__do" }, ...actions),
  );
  node.style.setProperty("--key", g.color);
  return node;
}

function removeButton(g) {
  const b = button("Remove", "ghost", () => {
    if (!b.dataset.sure) {
      b.dataset.sure = "yes";
      b.textContent = "Remove it?";
      return;
    }
    void run(b, "Removing…", async () => {
      state = await call("remove", { id: g.id });
      render();
      say(`${g.name} is off this port. Players keep their saves, so adding it back picks up where they left off.`);
    });
  });
  return b;
}

function render() {
  $("#unlock").hidden = state.owner;
  $("#github-block").hidden = !state.owner;
  const u = state.update;
  $("#update").hidden = !u;
  if (u)
    $("#update").replaceChildren(
      el("p", {}, `Jetsam ${u.version} is out. This port runs ${u.current}. `, el("a", { href: u.url, rel: "noreferrer", textContent: "What's new" })),
      el("p", { className: "hint" }, "To update, run this in the folder you started the port from. Games, keys and saves stay."),
      el("pre", { tabIndex: 0, textContent: u.command }),
    );
  $("#docked").replaceChildren(
    ...(state.games.length
      ? state.games.map((g) =>
          row(
            g,
            el("a", { className: "btn btn--primary btn--sm", href: `/play/${g.id}/`, textContent: "Play" }),
            state.owner && g.source && button(g.update ? "See the update" : "Check for update", "ghost", (e) => void run(e.target, "Checking…", () => inspect(sourceLink(g.source)))),
            state.owner && removeButton(g),
          ),
        )
      : [el("p", { className: "hint", textContent: "No games yet." })]),
  );
  $("#available-block").hidden = !state.available.length && !state.soon.length;
  $("#available").replaceChildren(
    ...state.available.map((g) =>
      row(g, state.owner && button(`Add ${g.name}`, "primary", (e) => void run(e.target, "Adding…", async () => {
        state = await call("add", { id: g.id });
        render();
        say(`${g.name} is ready to play.`);
      }))),
    ),
  );
  $("#soon").textContent = state.soon.length
    ? `Still being built: ${state.soon.map((g) => g.name).join(" and ")}.`
    : "";
}
const sourceLink = (s) => (s.ref ? `${s.url}/tree/${s.ref}` : s.url);

async function inspect(link) {
  say("");
  const found = await call("inspect", { link });
  const { manifest: m, source } = found;
  const same = state.games.find((g) => g.id === m.id);
  if (same && source.commit && same.source?.commit === source.commit) {
    await call("discard", { key: found.key });
    return say(`${m.name} is up to date.`);
  }
  const size = found.bytes < 1e6 ? `${Math.ceil(found.bytes / 1000)} KB` : `${(found.bytes / 1e6).toFixed(1)} MB`;
  const add = button(found.replaces ? "Update" : `Add ${m.name}`, "primary", (e) =>
    void run(e.target, "Adding…", async () => {
      state = await call("confirm", { key: found.key });
      closeReview();
      render();
      $("#link").value = "";
      say(`${m.name} is ready to play.`);
    }),
  );
  const cancel = button("Cancel", "ghost", () => {
    void call("discard", { key: found.key }).catch(() => {});
    closeReview();
  });
  $("#review").replaceChildren(
    el("h4", { textContent: found.replaces ? `Update ${m.name}?` : `Add ${m.name}?` }),
    el("p", { textContent: m.summary }),
    el("p", { className: "hint" },
      `Version ${m.version}${found.replaces ? `, replacing ${found.replaces}` : ""} · ${size} · ${m.license ? `${m.license} license` : "no license stated"} · from `,
      el("a", { href: source.url, rel: "noreferrer", textContent: repoName(source.url) }),
    ),
    el("ul", { className: "can" },
      el("li", { textContent: "It can run in its own frame, play sound, and keep one save per player." }),
      el("li", { textContent: "It can't see pod logins, other games' saves or this port's controls, or load files from the internet." }),
      el("li", { textContent: "Nobody at Jetsam has reviewed it. Add it only if you trust the people who made it." }),
    ),
    el("div", { className: "row__do" }, add, cancel),
  );
  $("#review").hidden = false;
  $("#review").scrollIntoView({ block: "nearest" });
  add.focus();
}
function closeReview() {
  $("#review").hidden = true;
  $("#review").replaceChildren();
}

$("#unlock").addEventListener("submit", (e) => {
  e.preventDefault();
  void run(e.submitter ?? e.target.querySelector("button"), "Unlocking…", async () => {
    state = await call("login", { password: $("#password").value });
    $("#password").value = "";
    say("");
    render();
  });
});
$("#github").addEventListener("submit", (e) => {
  e.preventDefault();
  closeReview();
  void run(e.submitter ?? e.target.querySelector("button"), "Checking…", () => inspect($("#link").value));
});

try {
  state = await (await fetch("/hub/state", { cache: "no-store" })).json();
} catch {
  say("The port didn't answer. Is it still running?", true);
}
render();
