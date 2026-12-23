# Steelmerc architecture

## Repo layout

```text
steelmerc/
  CLAUDE.md
  docs/
  packages/
    shared/          # pure TypeScript: simulation, constants, types. No DOM, Three.js or network.
      src/constants/ # mechs.ts, weapons.ts, heat.ts, maps.ts
      src/sim/       # movement, heat, damage, weapons, projectiles, jumpjets
      src/types/     # MechState, InputFrame, MatchState, PaintScheme, SaveData
    client/          # Vite + Three.js app: rendering, input, HUD, menus, prediction
    server/          # Node + Colyseus match server (from M4) and Jetsam session handling (from M3)
    jetsam/          # Solid login, pod read/write, Type Index, signing and verification (from M3)
  pnpm-workspace.yaml
  .env.example
```

## Simulation

- The simulation is a pure function: `step(state, inputs, dt) -> state`. No randomness except from a seeded RNG stored in the state.
- `InputFrame` per mech per tick: throttle, leg turn, torso yaw/pitch target, fire flags for groups 1 to 3, jump, override.
- CPU mechs produce `InputFrame`s from their state machine, so they go through exactly the same rules as players.
- Collision: simple shapes (capsules and boxes) per mech zone and per map obstacle. Use a small physics or raycast helper; don't pull in a full physics engine unless movement on terrain requires it.

## Client

- Three.js scene, low-poly flat-shaded models. Placeholder primitives are fine until M5.
- Render at display refresh rate; run the local simulation at 60 Hz fixed steps.
- In M1 the client runs the simulation alone (no server).
- From M4: the client predicts its own mech, reconciles with server snapshots, and interpolates other mechs 100 ms in the past.
- HUD in HTML/CSS layered over the canvas.

## Server (from M4)

- Colyseus room per match, authoritative, 20 ticks per second.
- Receives `InputFrame`s, runs `shared` simulation, broadcasts snapshots (or Colyseus state patches).
- Does hit detection and damage. Clients never report damage.
- Holds match state in memory only. On match end: compute results, hand them to the Jetsam layer to sign and write, then destroy the room.
- Fills empty seats with CPU mechs up to 12.

## Jetsam layer (from M3)

- `packages/jetsam` wraps Inrupt `solid-client` and `solid-client-authn-node`, Type Index discovery, container setup, age gate, save load/verify and save sign/write.
- The save counter store is the only persistent server data: `hash(salt + WebID) -> seq`. A small key-value store (SQLite is fine).
- See `jetsam-platform.md` for every rule.

## Performance targets

- 60 fps on a mid-range laptop with 12 mechs on screen.
- Snapshot bandwidth under 20 KB/s per client.
- Playable up to 150 ms round-trip latency.
