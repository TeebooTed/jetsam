# Jetsam platform rules for Steelmerc

Jetsam is a family of games that keeps zero player data at rest. Identity, profile, progress and purchases live in the player's Solid Pod. Steelmerc must follow these rules. The game's id on the platform is `steelmerc`.

## Principles

- **The pod is the source of truth.** Game servers hold state only in memory during a session or match, then drop it.
- **One shared vocabulary.** Cross-game data uses the `jetsam:` namespace. Game-specific data stays in the game's own folder.
- **Signed, not trusted.** Anything affecting fairness or money is signed by the game server and verified on every load.
- **Least privilege.** The game writes only its own folder and appends to its own shared files.
- **Almost-stateless servers.** The only thing a server may persist is a per-player save counter, keyed by a salted hash of the WebID. No personal data.

## Namespace

`https://jetsam.world/ns#` (prefix `jetsam:`). The domain is not registered yet. Treat it as a fixed identifier anyway; don't fetch it at runtime. Keep a local copy of the JSON-LD context in `packages/jetsam/context/v1.jsonld`.

## Pod layout

Games find these locations through the pod's Type Index, never by hardcoded paths. Create any missing containers on first run.

```text
/games/
  shared/
    player.ttl            # jetsam:Player (player-owned, unsigned)
    avatars/              # jetsam:Avatar resources
    achievements/
      steelmerc.ttl       # jetsam:Achievement records issued by Steelmerc (signed)
    entitlements/
      steelmerc.ttl       # jetsam:Entitlement receipts issued by Steelmerc (signed)
  steelmerc/
    state.jsonld          # jetsam:GameState: Steelmerc's signed save
    settings.ttl          # controls, graphics, audio (unsigned, player-editable)
```

Access the game needs: read `shared/player.ttl` and `shared/avatars/`; append/write `shared/achievements/steelmerc.ttl` and `shared/entitlements/steelmerc.ttl`; read/write `steelmerc/`.

## Shared vocabulary (summary)

| Class | Purpose | Signed? | Written by |
| --- | --- | --- | --- |
| `jetsam:Player` | Display name, active avatar, locale, accessibility, age bracket | No | Player |
| `jetsam:Avatar` | Portable look and cosmetic items | Cosmetic items only | Player (items from issuers) |
| `jetsam:Achievement` | Something earned in a game, readable by all games | Yes | Issuing game |
| `jetsam:GameState` | One game's save, with a game-specific payload | Yes | That game |
| `jetsam:Entitlement` | A purchase or unlock receipt | Yes | Issuing game |

Example player profile:

```turtle
@prefix jetsam: <https://jetsam.world/ns#> .
@prefix schema: <https://schema.org/> .
@prefix xsd:    <http://www.w3.org/2001/XMLSchema#> .
@prefix sec:    <https://w3id.org/security#> .

</games/shared/player.ttl#me> a jetsam:Player ;
  jetsam:webId          <https://ragnar.pod.example/profile/card#me> ;
  schema:name           "Ragnar" ;
  jetsam:activeAvatar   </games/shared/avatars/main.ttl#it> ;
  jetsam:locale         "en-US" ;
  jetsam:reducedMotion  false ;
  jetsam:ageAffirmed    "18+" .
```

Example achievement:

```turtle
</games/shared/achievements/steelmerc.ttl#first-win> a jetsam:Achievement ;
  jetsam:issuer    <https://steelmerc.jetsam.world/#game> ;
  jetsam:subject   <https://ragnar.pod.example/profile/card#me> ;
  jetsam:code      "first-win" ;
  schema:name      "First victory" ;
  jetsam:earnedAt  "2026-11-19T18:40:00Z"^^xsd:dateTime ;
  sec:proof        </games/shared/achievements/steelmerc.ttl#first-win-proof> .
```

`jetsam:code` values are stable forever once shipped, because other games may react to them.

## Steelmerc save format

`steelmerc/state.jsonld`, signed with a W3C Data Integrity proof (`eddsa-rdfc-2022`, Ed25519):

```json
{
  "@context": ["https://jetsam.world/ns/v1.jsonld", "https://w3id.org/security/data-integrity/v2"],
  "@type": "jetsam:GameState",
  "issuer": "https://steelmerc.jetsam.world/#game",
  "subject": "https://ragnar.pod.example/profile/card#me",
  "schemaVersion": 1,
  "seq": 42,
  "savedAt": "2026-11-19T18:50:00Z",
  "payload": {
    "commendations": 135,
    "hangar": {
      "activeMech": "corsair",
      "mechs": {
        "gull": {
          "armorPlating": 2,
          "loadout": ["pulse_laser", "autocannon", "missile_rack"],
          "activeScheme": 0,
          "schemes": [
            { "name": "Default", "primary": "#2C2F34", "secondary": "#C7CACC", "accent": "#E8C21A", "pattern": "split", "callsign": "RAGNAR", "emblem": "gull" }
          ]
        },
        "corsair": {
          "armorPlating": 0,
          "loadout": ["pulse_laser", "pulse_laser", "autocannon", "missile_rack"],
          "activeScheme": 0,
          "schemes": [
            {
              "name": "Default",
              "primary": "#8FD4BC",
              "secondary": "#C2A27A",
              "accent": "#1E4A43",
              "pattern": "split",
              "callsign": "RAGNAR",
              "emblem": "anchor"
            }
          ]
        }
      }
    },
    "armory": { "pulse_laser": 1 },
    "record": { "matches": 0, "wins": 0, "kills": 0, "deaths": 0 },
    "unlocks": { "patterns": ["solid", "split", "stripes", "camo"], "emblems": ["anchor", "gull", "trident", "compass", "wave", "star", "gear", "lighthouse"] }
  },
  "sealed": null,
  "proof": {
    "type": "DataIntegrityProof",
    "cryptosuite": "eddsa-rdfc-2022",
    "verificationMethod": "https://steelmerc.jetsam.world/keys#2026",
    "created": "2026-11-19T18:50:00Z",
    "proofValue": "z..."
  }
}
```

- `subject` ties the save to one WebID. Reject a save whose subject doesn't match the logged-in player.
- `seq` goes up by one on every save. Reject a save whose `seq` is below the server's stored counter for that player.
- `schemaVersion` lets the game migrate old saves forward when reading them.
- `payload` is readable by the player. `sealed` holds encrypted hidden information (AES-GCM with a game-held key) and is signed too. Steelmerc has no hidden information in v1, so `sealed` is `null`.
- The issuer URL `steelmerc.jetsam.world` is a placeholder until the domain exists.

Use Digital Bazaar's Data Integrity libraries for signing and verification. If they prove impractical, raise it before switching formats.

## Login and load flow

1. Player clicks "Log in with Solid" and picks a pod provider (offer several) or enters their own WebID.
2. The game server starts a Solid-OIDC login as the player's Solid client (Inrupt `solid-client-authn-node`).
3. Player signs in at their identity provider and approves access.
4. The server receives DPoP-bound tokens for the player's WebID.
5. The server reads the WebID profile and Type Index (Inrupt `solid-client`), creating missing containers and registrations on first run.
6. **Age gate:** if `jetsam:ageAffirmed` is missing from `player.ttl`, block play, ask the player to affirm an age bracket, and write it to their pod before continuing.
7. The server loads `steelmerc/state.jsonld` and the shared achievements and entitlements.
8. The server verifies signatures, `subject` and `seq`. A save that fails is never loaded; offer a fresh start.
9. Play. State is held in memory only.

## Saving

- Write at checkpoints only: after paint changes in the hangar, and at match end. Never every frame.
- Server sets `seq` to the last value + 1, signs, writes with a conditional PUT (`If-Match` on the ETag), then bumps its counter.
- Pod unreachable: the client keeps the signed save in local storage, retries with backoff, and shows a "not backed up yet" banner.
- ETag conflict: reload and keep the save with the higher `seq`; tell the player if one was dropped.
- Access revoked mid-session: finish in memory, offer the signed save as a download, then drop it.

## Match results

At match end, the server builds each player's result (win/loss, kills, deaths), applies it to that player's save, signs it and writes it in one checkpoint. New achievements are appended in the same step.

## Friends

Players can import their Podsta friend graph as the in-game friends list, only after approving it. The game must work fully without it.

## Local development

Run a local Community Solid Server (`npx @solid/community-server -p 3001 -c @css:config/file.json -f ./.pod-data`) and create test pods for Ragnar and a second player. Put the dev signing key in `.env`. Never point dev builds at real pod providers with real accounts.
