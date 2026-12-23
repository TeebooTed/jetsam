// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

/**
 * The piece set: about 20 shapes, original to PopBlock (single blocks, lines of 2 to 5, squares,
 * corners, L, T and S shapes). Pieces can't be rotated, so each orientation is its own piece.
 * Cells are [row, col] offsets from the piece's top-left.
 */
export interface PieceDef {
  id: string;
  cells: readonly (readonly [number, number])[];
}

const line = (n: number, vertical: boolean) =>
  Array.from({ length: n }, (_, i) => (vertical ? [i, 0] : [0, i]) as [number, number]);
const grid = (rows: string[]) =>
  rows.flatMap((r, y) => [...r].flatMap((c, x) => (c === "#" ? [[y, x] as [number, number]] : [])));

export const PIECES: readonly PieceDef[] = [
  { id: "dot", cells: [[0, 0]] },
  { id: "h2", cells: line(2, false) },
  { id: "v2", cells: line(2, true) },
  { id: "h3", cells: line(3, false) },
  { id: "v3", cells: line(3, true) },
  { id: "h4", cells: line(4, false) },
  { id: "v4", cells: line(4, true) },
  { id: "h5", cells: line(5, false) },
  { id: "v5", cells: line(5, true) },
  { id: "sq2", cells: grid(["##", "##"]) },
  { id: "sq3", cells: grid(["###", "###", "###"]) },
  { id: "corner-nw", cells: grid(["##", "#."]) },
  { id: "corner-ne", cells: grid(["##", ".#"]) },
  { id: "corner-sw", cells: grid(["#.", "##"]) },
  { id: "corner-se", cells: grid([".#", "##"]) },
  { id: "ell", cells: grid(["#.", "#.", "##"]) },
  { id: "jay", cells: grid([".#", ".#", "##"]) },
  { id: "tee", cells: grid(["###", ".#."]) },
  { id: "tee-up", cells: grid([".#.", "###"]) },
  { id: "ess", cells: grid([".##", "##."]) },
];

export type PieceIndex = number;

export function pieceSize(p: PieceDef): { rows: number; cols: number } {
  return {
    rows: Math.max(...p.cells.map((c) => c[0])) + 1,
    cols: Math.max(...p.cells.map((c) => c[1])) + 1,
  };
}
