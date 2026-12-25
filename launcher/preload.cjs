// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("jetsam", {
  state: () => ipcRenderer.invoke("state"),
  add: (ids) => ipcRenderer.invoke("add", ids),
  remove: (id) => ipcRenderer.invoke("remove", id),
  play: (id) => ipcRenderer.invoke("play", id),
  update: () => ipcRenderer.invoke("update"),
  whatsNew: () => ipcRenderer.invoke("whats-new"),
  updatesOn: (on) => ipcRenderer.invoke("updates-on", on),
  onUpdate: (fn) => ipcRenderer.on("update", (_e, update) => fn(update)),
});
