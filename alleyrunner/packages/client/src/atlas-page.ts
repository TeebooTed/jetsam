// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { paintAtlas } from "./atlas";

/**
 * Dev page (atlas.html): paints the scenery atlas and shows it. `scripts/build-atlas.cjs` reads
 * its pixels from here and saves them compressed as public/atlas.ktx2.
 */
const cv = paintAtlas();
cv.style.maxWidth = "100%";
document.body.appendChild(cv);
const rgba = cv.getContext("2d")!.getImageData(0, 0, cv.width, cv.height).data;
Object.assign(window, {
  __atlas: { width: cv.width, height: cv.height, rgba: Array.from(rgba) },
});
