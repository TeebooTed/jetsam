// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  BASALT_RIDGE,
  MAPS,
  MAP_IDS,
  TIDE_FLATS,
  WRECK_YARD,
  baseConfig,
  createFfaWorld,
  createMech,
  createTeamWorld,
  createWorld,
  isClear,
  rayBlock,
  step,
  idleInput,
  wreckBlocks,
  type Block,
  type MechState,
} from "../src";
import { DT, find, run } from "./helpers";

const on = (mapId: string, m: MechState[]) => createWorld({ mapId, seed: 1, mechs: m });
const mech = (id: string, defId: string, x: number, z: number, yaw = 0) =>
  createMech({ id, defId, name: id, kind: "player", x, z, yaw });
const go = (
  w: ReturnType<typeof on>,
  id: string,
  over: Partial<ReturnType<typeof idleInput>> = {},
) => ({ [id]: { ...idleInput(find(w, id)), ...over } });

describe("blocks", () => {
  const ridge = BASALT_RIDGE.blocks[0]!; // x −440…−40, z −25…25, 22 m high

  it("can't be walked through", () => {
    const m = mech("p", "corsair", -240, 120); // south of the ridge, facing north (−z)
    m.throttle = 1;
    let w = on("basalt_ridge", [m]);
    w = run(w, 10, (w) => go(w, "p"));
    expect(find(w, "p").pos.z).toBeGreaterThan(25); // stopped at the south face
    expect(find(w, "p").pos.y).toBe(0);
  });

  it("can be climbed by ramp", () => {
    // South ramp at x −260: its foot is near z 113, the ridge's south face at z 25.
    const m = mech("p", "corsair", -260, 135);
    m.throttle = 0.5;
    let w = on("basalt_ridge", [m]);
    w = run(w, 12, (w) => go(w, "p"));
    const p = find(w, "p");
    expect(p.pos.z).toBeLessThan(10);
    expect(p.pos.y).toBeCloseTo(22, 5);
  });

  it("jump jets reach a 15 m mesa; you can stand on it", () => {
    // East mesa is jets-only (15 m). Start against its west face and jet while walking in.
    const mesa = BASALT_RIDGE.blocks.find((b) => b.h === 15)!;
    const m = mech("p", "gull", mesa.x - 70, mesa.z, -Math.PI / 2 + mesa.yaw); // face +x into it
    let w = on("basalt_ridge", [m]);
    w = run(w, 3, (w) => go(w, "p", { jump: true, throttleAxis: 1, aimYaw: find(w, "p").legYaw }));
    w = run(w, 4, (w) => go(w, "p", { throttleAxis: -1, aimYaw: find(w, "p").legYaw }));
    expect(find(w, "p").pos.y).toBeCloseTo(15, 5);
    expect(find(w, "p").grounded).toBe(true);
  });

  it("the tunnel lets even a Kraken through under its roof", () => {
    const m = mech("p", "kraken", 0, 90);
    m.throttle = 1;
    let w = on("basalt_ridge", [m]);
    w = run(w, 20, (w) => go(w, "p"));
    expect(find(w, "p").pos.z).toBeLessThan(-60);
    expect(find(w, "p").pos.y).toBe(0);
  });

  it("rays: blocked by a block, pass under an overhang, follow a ramp's slope", () => {
    expect(rayBlock(ridge, { x: -240, y: 5, z: 100 }, { x: 0, y: 0, z: -1 }, 200)).toBeCloseTo(
      75,
      6,
    );
    expect(rayBlock(ridge, { x: -240, y: 30, z: 100 }, { x: 0, y: 0, z: -1 }, 200)).toBeNull();
    const roof = BASALT_RIDGE.blocks.find((b) => b.style === "roof")!;
    expect(rayBlock(roof, { x: 0, y: 8, z: 100 }, { x: 0, y: 0, z: -1 }, 300)).toBeNull();
    expect(rayBlock(roof, { x: 0, y: 20, z: 100 }, { x: 0, y: 0, z: -1 }, 300)).toBeCloseTo(75, 6);
    const ramp: Block = { x: 0, z: 0, w: 10, d: 100, yaw: 0, h0: 0, h: 20, style: "ramp" };
    // At 5 m up, a ray from the low end hits where the slope reaches 5 m (25 m along).
    expect(rayBlock(ramp, { x: 0, y: 5, z: -80 }, { x: 0, y: 0, z: 1 }, 200)).toBeCloseTo(55, 6);
  });

  it("shots stop at cover", () => {
    // Shooter and target on opposite sides of a container stack.
    const c = WRECK_YARD.blocks.find((b) => b.style === "container" && b.h >= 13)!;
    const a = mech("a", "corsair", c.x, c.z + 60);
    const b = createMech({
      id: "b",
      defId: "corsair",
      name: "b",
      kind: "dummy",
      x: c.x,
      z: c.z - 60,
      yaw: Math.PI,
    });
    let w = on("wreck_yard", [a, b]);
    w = run(w, DT, (w) => go(w, "a", { fire: [true, false, false], aimPitch: -0.02 }));
    expect(w.events.some((e) => e.type === "hit")).toBe(false);
  });
});

describe("maps", () => {
  for (const id of MAP_IDS) {
    const map = MAPS[id]!;
    it(`${map.name}: spawns, team spawns and capture points are clear and on the map`, () => {
      expect(map.spawns).toHaveLength(12);
      expect(map.teamSpawns[0]).toHaveLength(6);
      expect(map.teamSpawns[1]).toHaveLength(6);
      expect(map.objectives).toHaveLength(3);
      for (const s of [...map.spawns, ...map.teamSpawns[0], ...map.teamSpawns[1]]) {
        expect(Math.abs(s.x)).toBeLessThan(map.size / 2 - 20);
        expect(Math.abs(s.z)).toBeLessThan(map.size / 2 - 20);
        expect(isClear(map, s.x, s.z, 6)).toBe(true);
      }
      // Capture points stand in the open or on reachable high ground (a top of 16 m or less).
      for (const o of map.objectives) {
        const onTop = map.blocks.some(
          (b) => b.h <= 16 && !b.y0 && !isClear({ rocks: [], blocks: [b] }, o.x, o.z, 0),
        );
        expect(isClear(map, o.x, o.z, 4) || onTop).toBe(true);
      }
    });

    it(`${map.name}: two minutes of free-for-all and team battle run, and CPUs get around`, () => {
      for (const w0 of [
        createFfaWorld({ mapId: id, seed: 3, player: null, cpuCount: 12 }),
        createTeamWorld({
          mapId: id,
          seed: 3,
          players: [{ id: "p", name: "P", config: baseConfig("corsair") }],
        }),
      ]) {
        let w = w0;
        const start = new Map(w.mechs.map((m) => [m.id, { ...m.pos }]));
        for (let i = 0; i < 120 * 20 && !w.match!.ended; i++) w = step(w, {}, 1 / 20);
        const movers = w.mechs.filter(
          (m) =>
            m.kind === "cpu" &&
            Math.hypot(m.pos.x - start.get(m.id)!.x, m.pos.z - start.get(m.id)!.z) > 60,
        );
        expect(movers.length).toBeGreaterThan(5);
        for (const m of w.mechs)
          for (const v of [m.pos.x, m.pos.y, m.pos.z]) expect(Number.isFinite(v)).toBe(true);
      }
    }, 120_000);
  }
});

describe("wrecks", () => {
  for (const id of MAP_IDS) {
    const map = MAPS[id]!;
    it(`${map.name}: a wreck near the middle, clear of spawns, targets, capture points and rocks`, () => {
      const w = map.wreck!;
      expect(w).toBeDefined();
      expect(Math.hypot(w.x, w.z)).toBeLessThan(160);
      const parts = map.blocks.filter((b) => b.style === "wreck");
      expect(parts).toEqual(wreckBlocks(w));
      const alone = { rocks: [], blocks: parts };
      for (const s of [map.playerSpawn, ...map.dummySpawns, ...map.objectives])
        expect(isClear(alone, s.x, s.z, 25)).toBe(true);
      for (const r of map.rocks) expect(isClear(alone, r.x, r.z, r.radius + 2)).toBe(true);
    });
  }

  it("a mech can't walk through a wreck", () => {
    const w = TIDE_FLATS.wreck!;
    // Start 90 m off the wreck's side, facing it, and walk at full throttle for 20 s.
    const side = { x: w.x + Math.cos(w.yaw) * 90, z: w.z - Math.sin(w.yaw) * 90 };
    let world = on("tide_flats", [mech("a", "corsair", side.x, side.z, w.yaw + Math.PI / 2)]);
    world = run(world, 20, (x) => go(x, "a", { throttleAxis: 1 }));
    const p = find(world, "a").pos;
    // Still on the near side of the hull's center line.
    const lx = (p.x - w.x) * Math.cos(w.yaw) - (p.z - w.z) * Math.sin(w.yaw);
    expect(lx).toBeLessThan(45); // it walked up to the hull…
    expect(lx).toBeGreaterThan(16); // …and stopped against it
  });
});
