// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { connect } from "/sdk/jetsam.js";

const jetsam = await connect();
let best = jetsam.save?.best ?? 0;
// Another copy can arrive later, when the player's pod answers.
jetsam.onSave((save) => {
  best = save?.best ?? 0;
  if (!playing) say(`Best: ${best}. Tap a shell to start.`);
});

const pool = document.querySelector("#pool");
const say = (text) => (document.querySelector("#text").textContent = text);
let playing = false;
let score = 0;
let lit = 0;

const shells = Array.from({ length: 9 }, (_, i) => {
  const shell = document.createElement("button");
  shell.setAttribute("aria-label", `Shell ${i + 1}`);
  shell.addEventListener("click", () => tap(i));
  pool.append(shell);
  return shell;
});
function light() {
  shells[lit].classList.remove("lit");
  lit = (lit + 1 + Math.floor(Math.random() * 8)) % 9;
  shells[lit].classList.add("lit");
}
function tap(i) {
  if (!playing) {
    playing = true;
    score = 0;
    setTimeout(finish, 15_000);
  } else if (i === lit) score++;
  else return;
  light();
  say(`Score: ${score}`);
}
function finish() {
  playing = false;
  shells[lit].classList.remove("lit");
  best = Math.max(best, score);
  jetsam.store({ best });
  say(`The tide's in. ${score} shells, best ${best}. Tap to go again.`);
}
if (best) say(`Best: ${best}. Tap a shell to start.`);
