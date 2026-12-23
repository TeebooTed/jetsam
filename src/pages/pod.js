// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// /pod/: connect a pod, see what each game stored, and take it with you.
import { GameSave, LocalSaves, parseSave } from "../sdk/saves.js";
import { Pod, canConnect } from "../sdk/pod.js";
import { remembered } from "../sdk/remember.js";

const $ = (s) => document.querySelector(s);
const local = new LocalSaves();
let pod = null;
let port = { games: [], providers: [] };
let games = [];
let saves = [];

function say(text, bad = false) {
  const el = $("#pod-message");
  el.textContent = text;
  el.dataset.bad = String(bad);
}

/** Games that ship with Jetsam keep a save signed by their own server, so they aren't listed here. */
function openSaves() {
  games = port.games.filter((g) => !g.signed);
  saves = games.map((g) => new GameSave({ game: g.id, rule: g.save.merge, local }));
}
function describe(game, data) {
  if (!data) return "Nothing saved yet";
  const stats = game.save.stats
    .filter((s) => ["number", "string"].includes(typeof data[s.key]))
    .map((s) => `${s.label}: ${data[s.key].toLocaleString()}`);
  return stats.join(" · ") || "Progress saved";
}
async function attach() {
  await Promise.all(saves.map((s) => s.attach(pod)));
  const failed = saves.find((s) => s.state === "offline");
  if (failed) say(`Connected, but saving didn't work: ${failed.error.message}`, true);
}

function render() {
  const on = !!pod;
  $("#pod-connected").hidden = !on;
  $("#pod-connect").hidden = on || !canConnect();
  $("#pod-insecure").hidden = on || canConnect();
  if (on) {
    $("#pod-webid").textContent = pod.webId;
    $("#pod-webid").href = pod.webId;
    $("#pod-folder").textContent = pod.games;
  }
  $("#pod-empty").hidden = saves.length > 0;
  $("#pod-saves").replaceChildren(
    ...saves.map((s) => {
      const game = games.find((g) => g.id === s.game);
      const { name } = game;
      const row = document.createElement("article");
      row.className = "row";
      row.innerHTML = `<div class="row__text"><h4></h4><p></p></div><div class="row__do"><button class="btn btn--ghost btn--sm" data-a="export">Download</button><label class="btn btn--ghost btn--sm">Load a file<input type="file" accept="application/json,.json" class="sr"></label><button class="btn btn--ghost btn--sm" data-a="erase">Erase</button></div><details><summary>See the raw save</summary><pre></pre></details>`;
      row.querySelector("h4").textContent = name;
      row.querySelector("p").textContent = describe(game, s.data);
      row.querySelector("details").hidden = !s.doc;
      for (const b of row.querySelectorAll("button")) b.disabled = !s.doc;
      row.querySelector("pre").textContent = JSON.stringify(s.doc, null, 2);
      row.querySelector("[data-a=export]").addEventListener("click", () => download(s));
      row.querySelector("input").addEventListener("change", (e) => void upload(s, name, e.target.files[0]));
      row.querySelector("[data-a=erase]").addEventListener("click", (e) => void erase(s, name, e.target));
      return row;
    }),
  );
}

function download(s) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(s.doc, null, 2)], { type: "application/json" }),
  );
  Object.assign(document.createElement("a"), { href: url, download: `${s.game}-save.json` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function upload(s, name, file) {
  if (!file) return;
  const doc = parseSave(await file.text(), s.game);
  if (!doc) return say(`That file isn't a ${name} save.`, true);
  await s.absorb(doc);
  say(`${name}: brought in the save from that file.`);
  render();
}
async function erase(s, name, button) {
  if (button.dataset.sure !== "yes") {
    button.dataset.sure = "yes";
    button.textContent = "Erase for good?";
    return;
  }
  try {
    if (pod) await pod.deleteSave(s.game);
    local.remove(s.game, pod?.webId ?? null);
    openSaves();
    if (pod) await attach();
    say(`${name} erased from ${pod ? "your pod and this browser" : "this browser"}.`);
  } catch (e) {
    say(e.message, true);
  }
  render();
}

$("#pod-connect").addEventListener("submit", async (e) => {
  e.preventDefault();
  const address = new FormData(e.target).get("address").trim();
  if (!address) return say("Enter your WebID or your pod provider's address.", true);
  say("Finding the login page…");
  try {
    await new Pod().login(address);
  } catch (err) {
    say(err instanceof TypeError ? `Couldn't reach ${address}. Check the address and that it's running.` : err.message, true);
  }
});
$("#pod-disconnect").addEventListener("click", async () => {
  const webId = pod.webId;
  await Promise.all(saves.map((s) => s.sync()));
  const synced = saves.every((s) => s.state === "synced");
  await pod.logout();
  // The pod has everything, so leave nothing on a shared computer.
  if (synced) for (const s of saves) local.remove(s.game, webId);
  pod = null;
  openSaves();
  say(
    synced
      ? "Disconnected. Your saves are in your pod, and this browser's copies are gone."
      : "Disconnected. Some progress hadn't reached your pod, so this browser kept a copy for next time.",
  );
  render();
});

try {
  port = await (await fetch("/port.json", { cache: "no-store" })).json();
} catch {
  say("The port didn't answer. Is it still running?", true);
}
for (const p of port.providers) {
  const b = Object.assign(document.createElement("button"), {
    type: "button",
    className: "btn btn--ghost btn--sm",
    textContent: p.name,
  });
  b.addEventListener("click", () => {
    $("#pod-address").value = p.issuer;
    $("#pod-connect").requestSubmit();
  });
  $("#pod-providers").append(b);
}
$(port.providers.length ? "#pod-first" : "#pod-none").hidden = false;

openSaves();
render();
try {
  const candidate = new Pod();
  const fresh = await candidate.finishLogin();
  if (fresh || (await candidate.restore())) {
    pod = candidate;
    render();
    say(fresh ? "Connected. Moving your saves in…" : "");
    await attach();
    if (fresh && saves.every((s) => s.state === "synced")) say("Connected. Your saves are in your pod.");
  }
} catch (e) {
  say(remembered() ? "Your pod session ended or the pod can't be reached. Connect again to sync." : e.message, true);
}
render();
