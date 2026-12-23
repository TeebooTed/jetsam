// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// The Jetsam game SDK. A hub serves this at /sdk/jetsam.js.
//
//   import { connect } from "/sdk/jetsam.js";
//   const jetsam = await connect();
//   let progress = jetsam.save ?? { best: 0 };
//   jetsam.store({ ...progress, best: 120 });
//   jetsam.onSave((save) => { progress = save; });   // a copy arrived from the player's pod
//
// Games run in a sandbox with no network, cookies or browser storage of their own. The hub that
// holds the frame keeps the save and, if the player connected one, writes it to their Solid pod.

const VERSION = 1;

export async function connect({ timeout = 3000 } = {}) {
  const inHub = window.parent !== window;
  const saveListeners = new Set();
  const soundListeners = new Set();
  const jetsam = {
    /** The player's progress, or null the first time. Plain JSON, up to 256 KB. */
    save: null,
    /** Whether the player wants sound. */
    sound: true,
    /** False when the page was opened by itself, outside a hub: nothing is kept. */
    inHub,
    store(data) {
      jetsam.save = structuredClone(data);
      if (inHub) post({ type: "store", data: jetsam.save });
    },
    onSave(fn) {
      saveListeners.add(fn);
    },
    onSound(fn) {
      soundListeners.add(fn);
    },
  };
  const post = (message) => window.parent.postMessage({ jetsam: VERSION, ...message }, "*");
  if (!inHub) return jetsam;

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("The Jetsam hub didn't answer")), timeout);
    addEventListener("message", (e) => {
      if (e.source !== window.parent || e.data?.jetsam !== VERSION) return;
      const m = e.data;
      if (m.type === "hello") {
        jetsam.save = m.save;
        jetsam.sound = m.sound;
        clearTimeout(timer);
        resolve();
      } else if (m.type === "save") {
        jetsam.save = m.save;
        for (const fn of saveListeners) fn(m.save);
      } else if (m.type === "sound") {
        jetsam.sound = m.sound;
        for (const fn of soundListeners) fn(m.sound);
      }
    });
    post({ type: "ready" });
  });
  return jetsam;
}
