// Copyright 2026 nDessk
// SPDX-License-Identifier: Apache-2.0

import * as THREE from "three";
import { ENEMIES, TICK_HZ, type Enemy, type EnemyKind } from "@alleyrunner/shared";
import { J, RIG } from "./motion";
import { buildRunner, type RunnerModel } from "./runner";
import { Kit, at, ball, rbox, ring, shade, tube, TOON, OUTLINE, type V3 } from "./toon";
import type { Fx } from "./fx";

/**
 * Enemy models (docs/art/references.md), kept in step with the simulation's enemies:
 * - the giant sewer rat: round, shaggy dark grey-brown fur bristling along the back, pink ears,
 *   yellow eyes, black nose and whiskers, a sly grin, pink clawed feet, a long ringed tail;
 * - the thug: the owner's thug drawing on the runner rig, each thug's skin tone picked from a wide
 *   range (people of every skin colour can be criminals; the outfit marks the gang);
 * - the mugger: all black, balaclava, hoodie, gloves.
 * Basic reactions now (flinch, defeat); the full slapstick comes in the juice pass (step 4).
 */

/** Skin tones for thugs, light to dark, picked per thug. */
export const SKIN_TONES = [0xf1c8a6, 0xe0ac86, 0xc8915f, 0xa8703f, 0x8a5634, 0x6e4429, 0x4f2f1c];

export interface RatModel {
  root: THREE.Group;
  /** Move on by a distance covered, m: the feet keep to the ground. */
  run(dist: number): void;
}

const SCALE = 1.25;
/** How far a rat's foot moves either side of its resting place, before scaling, m. */
const RAT_REACH = 0.1;

/** The giant sewer rat, cel-shaded and outlined like the people (toon.ts). */
export function buildRat(): RatModel {
  const kit = new Kit();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const FUR = 0x4d433b;
  const FUR_DARK = 0x332c27;
  const FUR_LIGHT = 0x77695d;
  const PINK = 0xd7908a;
  // A round, hunched body, a paler belly and shaggy haunches.
  kit.add(body, at(ball(0.3, 18, 14), [0, 0.32, -0.05], [0, 0, 0], [0.95, 0.82, 1.35]), FUR);
  kit.add(body, at(ball(0.24), [0, 0.24, 0.06], [0, 0, 0], [0.8, 0.62, 1.15]), FUR_LIGHT, false);
  for (const s of [-1, 1])
    kit.add(body, at(ball(0.16), [s * 0.2, 0.24, -0.24], [0, 0, 0], [0.8, 1, 1.1]), FUR);
  // Fur bristling along the back and in tufts on the sides.
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const g = new THREE.ConeGeometry(0.055, 0.17, 6).translate(0, 0.085, 0);
    g.rotateX(-0.9 + t * 0.5).rotateZ((i % 2 ? 1 : -1) * 0.35);
    g.translate(i % 2 ? 0.05 : -0.05, 0.5 - Math.abs(t - 0.4) * 0.25, 0.25 - t * 0.68);
    kit.add(body, g, FUR_DARK);
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const g = new THREE.ConeGeometry(0.04, 0.11, 6).translate(0, 0.055, 0);
      g.rotateZ(s * -1.9).rotateX(-0.4);
      g.translate(s * 0.27, 0.3 + i * 0.05, 0.05 - i * 0.14);
      kit.add(body, g, FUR);
    }
  // Head: a pointed snout, big pink ears, yellow eyes, a black nose, whiskers and a sly,
  // buck-toothed grin.
  const head = new THREE.Group();
  head.position.set(0, 0.38, 0.4);
  body.add(head);
  kit.add(head, at(ball(0.17, 16, 12), [0, 0, 0], [0, 0, 0], [1, 0.9, 1.05]), FUR);
  kit.add(head, at(ball(0.1, 14, 10), [0, -0.04, 0.17], [0.15, 0, 0], [0.95, 0.8, 1.9]), FUR);
  kit.add(head, at(ball(0.04, 10, 8), [0, -0.02, 0.35]), 0x0c0b0b);
  kit.add(head, at(ball(0.009, 6, 4), [0.012, -0.005, 0.385]), 0xffffff, false);
  for (const s of [-1, 1]) {
    kit.add(
      head,
      at(ball(0.1, 14, 10), [s * 0.13, 0.15, -0.03], [0, s * 0.4, s * 0.35], [1, 1, 0.3]),
      FUR,
    );
    kit.add(
      head,
      at(ball(0.075, 12, 8), [s * 0.135, 0.15, -0.0], [0, s * 0.4, s * 0.35], [1, 1, 0.25]),
      PINK,
      false,
    );
    kit.add(
      head,
      at(ball(0.036, 10, 8), [s * 0.075, 0.045, 0.125], [0, 0, 0], [1, 1.1, 0.7]),
      0xf2d34a,
      false,
    );
    kit.add(
      head,
      at(ball(0.02, 8, 6), [s * 0.077, 0.045, 0.148], [0, 0, 0], [0.45, 1.25, 0.6]),
      0x0c0b0b,
      false,
    );
    kit.add(
      head,
      at(rbox(0.07, 0.02, 0.025, 0.008), [s * 0.072, 0.088, 0.13], [0, 0, s * 0.38]),
      FUR_DARK,
    );
    for (let w = 0; w < 3; w++)
      kit.add(
        head,
        at(
          new THREE.CylinderGeometry(0.0035, 0.002, 0.26, 4),
          [s * 0.15, -0.035 + w * 0.014, 0.28],
          [0, s * 0.25, Math.PI / 2 + s * 0.12 * (w - 1)],
        ),
        0xe6e2da,
        false,
      );
  }
  kit.add(
    head,
    at(
      new THREE.TorusGeometry(0.06, 0.008, 6, 12, Math.PI * 0.8),
      [0.01, -0.085, 0.24],
      [0.3, 0, Math.PI + 0.25],
    ),
    0x1a1210,
    false,
  );
  for (const s of [-1, 1])
    kit.add(head, at(rbox(0.018, 0.03, 0.01, 0.004), [s * 0.011, -0.075, 0.3]), 0xf4ead0, false);
  // Four pink clawed feet, moving in diagonal pairs for the scurry.
  const FEET: [number, number][] = [
    [-0.17, 0.24],
    [0.17, 0.24],
    [-0.21, -0.27],
    [0.21, -0.27],
  ];
  const pairs = [new THREE.Group(), new THREE.Group()];
  for (const pr of pairs) body.add(pr);
  FEET.forEach(([x, z], i) => {
    const f = pairs[i % 3 === 0 ? 0 : 1]!;
    kit.add(f, at(ball(0.055, 10, 8), [x, 0.03, z], [0, 0, 0], [1, 0.5, 1.45]), PINK);
    for (let c = -1; c <= 1; c++)
      kit.add(
        f,
        at(
          new THREE.ConeGeometry(0.01, 0.035, 5),
          [x + c * 0.025, 0.025, z + 0.085],
          [Math.PI / 2, 0, 0],
        ),
        0xf4ead0,
        false,
      );
  });
  // A long, ringed pink tail curling behind.
  const tailJ = new THREE.Group();
  tailJ.position.set(0, 0.2, -0.42);
  body.add(tailJ);
  const tailPts: V3[] = [
    [0, 0, 0],
    [0.1, -0.1, -0.28],
    [0.35, -0.15, -0.53],
    [0.55, -0.16, -0.63],
    [0.62, -0.1, -0.48],
  ];
  kit.add(tailJ, tube(tailPts, 0.038, 24, 7), PINK);
  const curve = new THREE.CatmullRomCurve3(tailPts.map((p) => new THREE.Vector3(...p)));
  for (let i = 1; i < 10; i++) {
    const p = curve.getPoint(i / 10);
    const t = curve.getTangent(i / 10);
    const g = ring(0.039, 0.005, 10);
    g.lookAt(t);
    g.translate(p.x, p.y, p.z);
    kit.add(tailJ, g, shade(PINK, -0.25), false);
  }
  // Head and tail are drawn with the body (two draw calls instead of six).
  kit.fold(head, body).fold(tailJ, body);
  kit.build();
  // Bigger than any real rat: a giant.
  root.scale.setScalar(SCALE);
  let phase = 0;
  return {
    root,
    run(dist) {
      // Diagonal pairs of feet take turns: back with the ground while down, then a hop forward.
      phase = (phase + dist / (4 * RAT_REACH * SCALE)) % 1;
      pairs.forEach((pr, i) => {
        const p = (phase + i * 0.5) % 1;
        const u = p * 2 - 1;
        pr.position.z =
          p < 0.5 ? RAT_REACH * (1 - p * 4) : RAT_REACH * (3 * u * u - 2 * u ** 3) * 2;
        if (p >= 0.5) pr.position.z -= RAT_REACH;
        pr.position.y = p < 0.5 ? 0 : 0.07 * Math.sin(Math.PI * u);
      });
      // The back rocks and rises with each push, and the haunches swing.
      const a = phase * Math.PI * 2;
      body.position.y = 0.025 * (1 - Math.cos(2 * a));
      body.rotation.set(0.07 * Math.sin(2 * a), 0.06 * Math.sin(a), 0.05 * Math.cos(a));
      for (const pr of pairs) pr.position.y -= body.position.y;
    },
  };
}

/** What a view remembers between frames, to move by real distances. */
interface Track {
  x: number;
  z: number;
  /** Smoothed sideways speed, m/s (world x). */
  vx: number;
  /** Heading (radians; π faces the runner). */
  yaw: number;
  /** Seconds since it last moved forward. */
  stillS: number;
  /** A knock back still being covered: how far, and seconds since. */
  knock: number;
  knockS: number;
}
type View = { group: THREE.Group; track: Track | null } & (
  | { kind: "rat"; rat: RatModel }
  | { kind: "thug" | "mugger"; person: RunnerModel; sack?: THREE.Mesh }
);
/** A struck enemy staggers back over this long, s. */
const KNOCK_S = 0.24;
/** A person's middle is this high standing, and this high head down in a trash can, m. */
const THUG_MIDDLE = 1;
const THUG_END = 1.15;
/** The mugger's loot sack hangs this high, m. */
const SACK_Y = 1.35;

function build(kind: EnemyKind, id: number): View {
  const group = new THREE.Group();
  if (kind === "rat") {
    const rat = buildRat();
    group.add(rat.root);
    return { kind, group, track: null, rat };
  }
  const person = buildRunner(
    kind,
    kind === "thug" ? { skin: SKIN_TONES[(id * 7) % SKIN_TONES.length] } : {},
  );
  group.add(person.root);
  if (kind === "mugger") {
    // A loot sack slung over the shoulder (dropped when he's beaten).
    const sackGeo = ball(0.22);
    // A sack tied at the top (a toon shape with its outline as one mesh pair).
    sackGeo.setAttribute(
      "color",
      new THREE.BufferAttribute(
        new Float32Array(sackGeo.attributes.position!.count * 3).map(
          (_, i) => new THREE.Color(0x9a7f55).toArray()[i % 3]!,
        ),
        3,
      ),
    );
    sackGeo.setAttribute("lineNormal", sackGeo.attributes.normal!.clone());
    const sack = new THREE.Mesh(sackGeo, TOON);
    sack.add(new THREE.Mesh(sackGeo, OUTLINE));
    sack.scale.set(1, 1.2, 0.9);
    sack.position.set(-0.32, SACK_Y, -0.2);
    group.add(sack);
    return { kind, group, track: null, person, sack };
  }
  return { kind, group, track: null, person };
}

/** Enemy models kept in step with the simulation's enemies (by id). */
export class EnemyViews {
  private live = new Map<number, View>();

  private lastTime = 0;
  private scatterStart = new Map<number, number>();
  /** Effects already fired for an enemy's defeat (by id). */
  private fired = new Map<number, Set<string>>();

  constructor(
    private parent: THREE.Object3D,
    private fx?: Fx,
  ) {}

  private once(id: number, key: string): boolean {
    let f = this.fired.get(id);
    if (!f) this.fired.set(id, (f = new Set()));
    if (f.has(key)) return false;
    f.add(key);
    return true;
  }

  /**
   * The defeats from the tone table. Returns true once it's over (hide the model).
   * - Rat: flips, then scurries off into a drain, dizzy.
   * - Thug: tumbles backward into a trash can, legs sticking out.
   * - Mugger: spins in place, drops his loot sack, which bursts into caps.
   */
  private defeatFx(
    v: View,
    e: Enemy,
    since: number,
    dt: number,
    worldX: (simX: number) => number,
  ): boolean {
    const g = v.group;
    const x = worldX(e.x);
    if (v.kind === "rat") {
      if (since > 1.4) return true;
      const edge = (e.x > 0 ? -1 : 1) * 4.6; // the alley's edge, where the drains are
      if (this.once(e.id, "drain")) {
        this.fx?.drain(new THREE.Vector3(edge, e.base + 0.02, e.z + 6));
        this.fx?.dizzy(
          () => (g.visible ? g.position.clone().add(new THREE.Vector3(0, 0.75, 0)) : null),
          1.4,
        );
      }
      if (since < 0.35) {
        const k = since / 0.35;
        g.position.set(x, e.base + 3.6 * k * (1 - k), e.z);
        g.rotation.set(0, Math.PI, k * Math.PI * 2);
      } else {
        // Scurry sideways to the drain, wobbling, then dive in.
        const u = Math.min(1, (since - 0.35) / 0.9);
        const k = u * (0.4 + 0.6 * u); // finding its feet, then faster
        g.rotation.set(
          0,
          Math.PI + ((edge > x ? -1 : 1) * Math.PI) / 2,
          Math.sin(since * 30) * 0.15,
        );
        g.position.set(x + (edge - x) * k, e.base - (k > 0.85 ? (k - 0.85) * 4 : 0), e.z + 6 * k);
        v.rat.run(dt * (3 + 9 * u));
      }
      return false;
    }
    if (v.kind === "thug") {
      if (since > 2.2) return true;
      // Tumbles backward, out of the runner's way to the alley's side, ending upside down in a
      // trash can with his legs sticking out (the runner sees it as they run past).
      const k = Math.min(1, since / 0.55);
      const side = (e.x > 0 ? -1 : 1) * 3.9;
      const cx = side;
      const cz = e.z + 9;
      if (this.once(e.id, "can")) this.fx?.trashCan(new THREE.Vector3(cx, e.base, cz));
      // Thrown, so his middle flies like anything thrown (a steady arc under gravity) while he
      // turns head over heels around it, away from the blow.
      const t = Math.min(since, 0.55);
      const up = (THUG_END - THUG_MIDDLE + 16 * 0.55 * 0.55) / 0.55;
      // Then the can rocks and settles.
      const rock = since > 0.55 ? 0.16 * Math.exp(-(since - 0.55) * 5) : 0;
      const turn = Math.PI * k + rock * Math.sin((since - 0.55) * 22);
      g.rotation.set(turn, Math.PI, 0);
      g.position.set(
        x + (cx - x) * k,
        e.base + THUG_MIDDLE + up * t - 16 * t * t - Math.cos(turn) * THUG_MIDDLE,
        e.z + (cz - e.z) * k - Math.sin(turn) * THUG_MIDDLE,
      );
      // Legs kicking.
      v.person.pose({ dt, mode: "air", speed: 0, vy: Math.cos(since * 9) * 6 });
      return false;
    }
    if (since > 1.6) return true;
    // Spins away backward toward the alley's side, dropping his loot sack.
    const u = Math.min(1, since / 0.9);
    const k = 1 - (1 - u) ** 2; // fast at first, scuffing to a stop
    const side = (e.x > 0 ? -1 : 1) * 3.6;
    g.rotation.set(0, Math.PI + k * Math.PI * 4, 0);
    g.position.set(x + (side - x) * k * 0.7, e.base, e.z + 6 * k);
    if (v.kind === "mugger" && v.sack) {
      const drop = Math.min(1, since / 0.45);
      v.sack.position.set(-0.32, SACK_Y - drop * 1.15, -0.2);
      v.sack.visible = since < 0.5;
      if (since >= 0.45 && this.once(e.id, "caps"))
        this.fx?.caps(new THREE.Vector3(x + (side - x) * 0.45, e.base + 0.4, e.z + 4.5));
    }
    v.person.pose({ dt, mode: "guard", speed: 0, stumble: 1 - u * 0.6, flinch: 1 - u });
    return false;
  }

  reset(): void {
    for (const v of this.live.values()) this.parent.remove(v.group);
    this.live.clear();
    this.fired.clear();
    this.scatterStart.clear();
  }

  /** Follow the simulation's enemy, turning its jumps in place into movement. */
  private follow(v: View, e: Enemy, x: number, dt: number): Track & { dist: number } {
    const t = (v.track ??= {
      x,
      z: e.z,
      vx: 0,
      yaw: Math.PI,
      stillS: 9,
      knock: 0,
      knockS: 9,
    });
    const ahead = t.z - e.z; // toward the runner
    t.knockS += dt;
    if (ahead < -0.5) {
      // Struck: the simulation moves it back at once; it's seen staggering back there.
      t.knock = -ahead + this.knockLeft(t);
      t.knockS = 0;
    }
    if (ahead > 0) t.stillS = 0;
    else t.stillS += dt;
    const dx = x - t.x;
    if (dt > 0) t.vx += (dx / dt - t.vx) * (1 - Math.exp(-dt * 30));
    t.x = x;
    t.z = e.z;
    return Object.assign(t, { dist: Math.hypot(dx, Math.max(0, ahead)) });
  }
  /** How much of a knock back is still to come, m: quick at first, then slowing. */
  private knockLeft(t: Track): number {
    return t.knock * Math.max(0, 1 - t.knockS / KNOCK_S) ** 3;
  }

  sync(
    enemies: readonly Enemy[],
    tick: number,
    time: number,
    worldX: (simX: number) => number,
  ): void {
    const dt = Math.max(0, time - this.lastTime);
    this.lastTime = time;
    const seen = new Set<number>();
    for (const e of enemies) {
      seen.add(e.id);
      let v = this.live.get(e.id);
      if (!v || v.kind !== e.kind) {
        if (v) this.parent.remove(v.group);
        v = build(e.kind, e.id);
        this.parent.add(v.group);
        this.live.set(e.id, v);
      }
      const since = e.struckTick >= 0 ? (tick - e.struckTick) / TICK_HZ : 99;
      const g = v.group;
      g.position.set(worldX(e.x), e.base, e.z);
      g.rotation.set(0, Math.PI, 0); // facing the runner
      g.visible = true;
      if (e.state === "scattered") {
        // Sent running by the whistle: scurry off fast to the alley's side.
        const t0 = this.scatterStart.get(e.id) ?? time;
        this.scatterStart.set(e.id, t0);
        const k = Math.min(1, (time - t0) / 0.8);
        const edge = (e.x > 0 ? -1 : 1) * 4.8;
        g.position.set(worldX(e.x) + (edge - worldX(e.x)) * k, e.base, e.z + 3 * k);
        g.rotation.set(0, Math.PI + ((edge > worldX(e.x) ? -1 : 1) * Math.PI) / 2, 0);
        if (v.kind === "rat") v.rat.run(dt * 7);
        if (k >= 1) g.visible = false;
        continue;
      }
      if (e.state === "defeated") {
        const done = this.defeatFx(v, e, since, dt, worldX);
        if (done) {
          g.visible = false;
          continue;
        }
        continue;
      }
      const t = this.follow(v, e, worldX(e.x), dt);
      const sideways = Math.abs(t.vx) > 1;
      // Turn to where it's going: a rat along its path, a mugger into the lane he's stepping to.
      const heading = !sideways
        ? Math.PI
        : Math.PI - Math.atan2(t.vx, v.kind === "rat" ? ENEMIES.rat.speed : 3);
      t.yaw += (heading - t.yaw) * (1 - Math.exp(-dt * 20));
      g.rotation.y = t.yaw;
      if (v.kind === "rat") {
        v.rat.run(t.dist);
        continue;
      }
      const left = this.knockLeft(t);
      g.position.z -= left;
      const knocked = t.knockS < KNOCK_S;
      const walking = !knocked && (sideways || t.stillS < 0.1);
      v.person.pose({
        dt,
        mode: walking ? "move" : e.kind === "mugger" || since < 1 ? "guard" : "idle",
        speed: walking ? Math.max(ENEMIES[e.kind].speed, Math.abs(t.vx)) : 0,
        dist: t.dist,
        flinch: since < 0.35 ? 1 - since / 0.35 : 0,
      });
      // The sack rides on his shoulder.
      if (v.kind === "mugger" && v.sack)
        v.sack.position.y = SACK_Y + v.person.motion.pose[J.hipY]! - RIG.stand;
    }
    for (const [id, v] of this.live)
      if (!seen.has(id)) {
        this.parent.remove(v.group);
        this.live.delete(id);
        this.fired.delete(id);
      }
  }
}
