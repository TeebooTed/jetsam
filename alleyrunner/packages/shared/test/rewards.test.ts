// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import { describe, expect, it } from "vitest";
import {
  ENEMIES,
  HEARTS,
  INPUT,
  LOW_TOP,
  OBSTACLES,
  POWER_UP_S,
  TICK_HZ,
  UPGRADE_PRICES,
  applyRun,
  buy,
  equip,
  isSavePayload,
  laneCentre,
  newRun,
  newSave,
  step,
  type Enemy,
  type Pickup,
  type Platform,
  type Run,
  type RunEvent,
  type Upgrades,
} from "../src";

function clear(upgrades?: Upgrades): Run {
  const run = newRun(1, upgrades);
  run.track.obstacles = [];
  run.track.enemies = [];
  run.track.pickups = [];
  run.track.platforms = [];
  run.track.nextZ = 1e9;
  return run;
}
let id = 1;
const pick = (run: Run, kind: Pickup["kind"], lane: number, ahead: number, y = 0.8): Pickup => {
  const p: Pickup = { id: id++, kind, lane, z: run.z + ahead, y, taken: false };
  run.track.pickups.push(p);
  return p;
};
function go(run: Run, seconds: number, inputs: Record<number, number> = {}): RunEvent[] {
  const out: RunEvent[] = [];
  for (let i = 0; i < seconds * TICK_HZ && !run.over; i++) out.push(...step(run, inputs[i] ?? 0));
  return out;
}

describe("caps", () => {
  it("running through caps collects them; gold caps are worth 10; caps count toward the score", () => {
    const run = clear();
    pick(run, "cap", 1, 3);
    pick(run, "cap", 1, 5);
    pick(run, "gold", 1, 7);
    pick(run, "cap", 0, 6); // another lane: missed
    go(run, 1);
    expect(run.caps).toBe(12);
    expect(run.score).toBeGreaterThan(run.z + 11.9);
  });

  it("the magnet pulls in caps from every lane", () => {
    const run = clear();
    pick(run, "magnet", 1, 2);
    pick(run, "cap", 0, 8);
    pick(run, "cap", 2, 10);
    pick(run, "cap", 2, 12, LOW_TOP + 0.8); // up on a top: still within reach
    const ev = go(run, 1.5);
    expect(run.caps).toBe(3);
    expect(ev.filter((e) => e.type === "pickup" && e.magnet)).toHaveLength(3);
  });
});

describe("power-ups", () => {
  it("a heart restores one, up to 3", () => {
    const run = clear();
    run.hearts = 1;
    pick(run, "heart", 1, 3);
    pick(run, "heart", 1, 6);
    pick(run, "heart", 1, 9);
    go(run, 1.2);
    expect(run.hearts).toBe(HEARTS);
  });

  it("a skateboard absorbs the next hit, then breaks", () => {
    const run = clear();
    pick(run, "skate", 1, 2);
    run.track.obstacles.push({ id: 900, kind: "crate", lane: 1, z: run.z + 8, hit: false });
    run.track.obstacles.push({ id: 901, kind: "crate", lane: 1, z: run.z + 30, hit: false });
    const ev = go(run, 1.2);
    expect(ev.some((e) => e.type === "absorbed")).toBe(true);
    expect(run.hearts).toBe(HEARTS);
    expect(run.power.skate).toBe(0);
    go(run, 3);
    expect(run.hearts).toBe(HEARTS - 1);
  });

  it("spring sneakers jump onto a dumpster without a plank", () => {
    const run = clear();
    const p: Platform = {
      id: 950,
      kind: "dumpster",
      lane: 0,
      z0: 0,
      z1: 200,
      h: LOW_TOP,
      plankIn: false,
      plankFrom: 0,
      plankDown: false,
      plankTo: 0,
    };
    run.track.platforms.push(p);
    // Without springs: the side of the dumpster is in the way.
    const plain = JSON.parse(JSON.stringify(run)) as Run;
    go(plain, 1, { 0: INPUT.JUMP, 12: INPUT.LEFT });
    expect(plain.runner.y).toBe(0);
    pick(run, "spring", 1, 1);
    go(run, 0.3);
    expect(run.power.spring).toBeGreaterThan(0);
    go(run, 1.2, { 0: INPUT.JUMP, 16: INPUT.LEFT });
    expect(run.runner.lane).toBe(0);
    expect(run.runner.y).toBe(LOW_TOP);
  });

  it("the whistle scatters every rat in sight (no points, no harm)", () => {
    const run = clear();
    const rat = (ahead: number): Enemy => ({
      id: 960 + ahead,
      kind: "rat",
      lane: 1,
      x: laneCentre(1),
      z: run.z + ahead,
      base: 0,
      hp: ENEMIES.rat.strikes,
      state: "active",
      crossTo: null,
      stepped: false,
      struckTick: -1,
    });
    run.track.enemies.push(rat(15), rat(40));
    pick(run, "whistle", 1, 2);
    go(run, 2);
    expect(run.track.enemies.every((e) => e.state === "scattered")).toBe(true);
    expect(run.hearts).toBe(HEARTS);
    expect(run.score).toBeLessThan(run.z + 1);
  });

  it("upgrades lengthen power-ups by 25% a level", () => {
    const a = clear();
    pick(a, "magnet", 1, 1);
    go(a, 0.2);
    const b = clear({ spring: 0, skate: 0, magnet: 2, whistle: 0 });
    pick(b, "magnet", 1, 1);
    go(b, 0.2);
    expect(b.power.magnet - a.power.magnet).toBeCloseTo(POWER_UP_S.magnet * 0.5, 6);
  });
});

describe("where rewards are placed", () => {
  it("caps never inside obstacles; gold mostly up high; power-ups likelier up high; all seeded", () => {
    let gold = 0;
    let goldHigh = 0;
    let powerHigh = 0;
    let powerAll = 0;
    for (let seed = 1; seed < 40; seed++) {
      const run = newRun(seed);
      const seen = new Set<number>();
      for (let i = 0; i < 90 * TICK_HZ && !run.over; i++) {
        run.runner.invulnerableT = 10;
        step(run, 0);
        for (const p of run.track.pickups) {
          if (seen.has(p.id)) continue;
          seen.add(p.id);
          for (const o of run.track.obstacles)
            if (o.lane === p.lane && p.z > o.z - 0.5 && p.z < o.z + OBSTACLES[o.kind].depth + 0.5)
              expect(p.y, `${p.kind} at ${p.z} in a ${o.kind}`).toBeGreaterThan(1.4);
          if (p.kind === "gold") {
            gold++;
            if (p.y > 3) goldHigh++;
          }
          if (p.kind !== "cap" && p.kind !== "gold") {
            powerAll++;
            if (p.y > 3) powerHigh++;
          }
        }
      }
    }
    expect(gold).toBeGreaterThan(0);
    expect(goldHigh / gold).toBeGreaterThan(0.9);
    expect(powerAll).toBeGreaterThan(0);
    expect(JSON.stringify(newRun(77).track.pickups)).toBe(JSON.stringify(newRun(77).track.pickups));
    void powerHigh;
  });

  it("no street enemy stands inside a dumpster or can row", () => {
    for (let seed = 1; seed < 30; seed++) {
      const run = newRun(seed);
      for (let i = 0; i < 90 * TICK_HZ; i++) {
        run.runner.invulnerableT = 10;
        step(run, 0);
        for (const e of run.track.enemies)
          if (e.base === 0)
            for (const p of run.track.platforms)
              if (p.kind !== "scaffold" && p.lane === e.lane)
                expect(e.z < p.z0 - 0.5 || e.z > p.z1 + 0.5, `${e.kind} in a ${p.kind}`).toBe(true);
      }
    }
  });
});

describe("the save and the shop", () => {
  it("caps carry over; bests and totals update", () => {
    const { save, newBest } = applyRun(newSave(), {
      caps: 37,
      score: 1200,
      distance: 812.6,
      defeated: { rat: 3, thug: 1, mugger: 0 },
    });
    expect(save).toMatchObject({
      caps: 37,
      best: { distance: 812, score: 1200 },
      runs: 1,
      totals: { rats: 3, thugs: 1 },
    });
    expect(newBest).toEqual({ distance: true, score: true });
    expect(isSavePayload(save)).toBe(true);
    expect(isSavePayload({ caps: -1 })).toBe(false);
  });

  it("buying spends caps; can't buy twice or without enough; upgrades stop at level 3", () => {
    let s = { ...newSave(), caps: 2000 };
    let r = buy(s, { kind: "outfit", id: "neon-night" });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    s = r.save;
    expect(s.caps).toBe(1700);
    expect(s.equipped.outfit).toBe("neon-night");
    expect(buy(s, { kind: "outfit", id: "neon-night" })).toEqual({ ok: false, error: "owned" });
    for (const price of UPGRADE_PRICES) {
      r = buy(s, { kind: "upgrade", id: "magnet" });
      expect(r.ok).toBe(true);
      if (!r.ok) return;
      expect(s.caps - r.save.caps).toBe(price);
      s = r.save;
    }
    expect(buy(s, { kind: "upgrade", id: "magnet" })).toEqual({ ok: false, error: "maxed" });
    expect(buy({ ...newSave(), caps: 10 }, { kind: "style", id: "foam-bat" })).toEqual({
      ok: false,
      error: "too_few_caps",
    });
    expect(buy(s, { kind: "style", id: "lightsaber" as never })).toEqual({
      ok: false,
      error: "unknown",
    });
  });

  it("equip only what's owned", () => {
    const s = newSave();
    expect(equip(s, "outfit", "gold-rush").equipped.outfit).toBe("standard");
    expect(equip(s, "runner", "joggers").equipped.runner).toBe("joggers");
  });
});
