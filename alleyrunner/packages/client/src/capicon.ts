// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/** A small crimped bottle-cap icon for text (there's no emoji for a bottle cap). */
const points = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2;
  const r = i % 2 ? 9 : 10.5;
  return `${(12 + Math.cos(a) * r).toFixed(1)},${(12 + Math.sin(a) * r).toFixed(1)}`;
}).join(" ");
export const CAP_ICON = `<svg class="capicon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" style="vertical-align:-0.15em"><polygon points="${points}" fill="#e2b33c" stroke="#8a6512" stroke-width="1"/><circle cx="12" cy="12" r="6" fill="#f6d571" stroke="#8a6512" stroke-width="1"/></svg>`;
