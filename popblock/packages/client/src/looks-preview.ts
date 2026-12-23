// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

// Dev page (looks.html): every look's six colours, for checking the art.
import { THEME_IDS } from "@popblock/shared";
import { LOOKS, blockTexture } from "./looks";

const g = document.getElementById("g")!;
for (const id of THEME_IDS) {
  const d = document.createElement("div");
  d.className = "look";
  d.innerHTML = `<div>${LOOKS[id].name}</div>`;
  for (const half of [0, 3]) {
    const row = document.createElement("div");
    row.className = "row";
    for (let i = half; i < half + 3; i++) {
      const src = blockTexture(id, i).source.resource as HTMLCanvasElement;
      const img = document.createElement("img");
      img.src = src.toDataURL();
      row.appendChild(img);
    }
    d.appendChild(row);
  }
  g.appendChild(d);
}
