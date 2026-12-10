---
title: "Overview"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-10
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

The source of truth for design intent is the GDD *Roll a Tire Down an Infinite Hill!* (v1.0). Full tire, obstacle, biome and folder tables stay in the GDD and are copied here only when we change them.

## Core loop

Equip tire → countdown → roll, dodge, smash, collect → crash or run out of durability → results and cash → unlock or upgrade → roll again.

## Players and platforms

| Item | Value |
| --- | --- |
| Platform | Roblox, desktop and mobile |
| Language / tools | Luau, Roblox Studio |
| Genre | Endless runner, arcade destruction, incremental progression |
| Audience | Casual players |
| Art | Colorful low-poly, placeholder Parts first |

## Pillars (must not change)

- No finish line.
- Free lateral steering, no forced lanes.
- Risk against reward between dodging and smashing.
- Difficulty rises but stays fair, and speed caps.
- Fast restart with persistent progress.

## Scope

Phases 1–4 are the MVP. Phases 5–8 come after the core is fun. See the [roadmap](../Roadmap.md).


## Player experience

The intended experience is a short, repeatable downhill run in which the player controls the tire itself. Forward motion is automatic; the challenge is choosing where to steer, when to jump or brake, and which objects are worth smashing. The player should feel increasingly skilled at reading the terrain rather than simply surviving higher speeds.

## Design scope and status

| Area | Current design baseline |
| --- | --- |
| Movement | Free steering, automatic rolling, jump and brake |
| Track | Endless downhill landscape with a main route, traversable off-road terrain, evolving biomes and reachable routes |
| Challenge | Rolling consumes durability; breakables trade durability for points; solid hazards deal heavier damage |
| Run results | Distance, smash score, combo and durability determine the run experience |
| Progression | Cash, tire unlocks and upgrades (Phase 5) |
| Presentation | Placeholder Parts first; final art style remains open |

The MVP is the playable movement-to-results loop (Phases 1–4), not the complete progression, lobby or monetization experience. Design specifications are not evidence of implementation or Studio acceptance.

## Approved gameplay direction

Physics-based movement with weight and momentum, combined with exaggerated arcade destruction and satisfying impact feedback. The track is endless, but each run has a finite durability budget: rolling naturally wears the tire, smashing objects costs HP, and solid hazards punish mistakes. Better tires and future upgrades should extend attainable distance. Exact balance values remain open. As distance increases, the hill evolves through modular biome themes, terrain behaviors and encounter overlays; the terrain itself becomes a gameplay challenge. Players can leave the main route and traverse rough surrounding ground at increased tire wear cost; actual terrain edges, not road edges, define fall failure.

## Proposed experience direction — awaiting approval

- A walkable mountain-top lobby with a physical launch area, rather than a menu-only entry point. This is intended for the later lobby phase; it does not expand the MVP.
- Readable arcade-style environments where breakables, dangerous hazards and safe routes are distinguishable at a glance.
- Fast replay with minimal interruption between runs.

## Design references

- [Driving and controls](../Systems/Driving%20and%20controls.md)
- [Endless track](../Systems/Endless%20track.md)
- [Obstacles and model requirements](../Content/Obstacles.md)
- [Run loop and scoring](../Systems/Run%20loop%20and%20scoring.md)
- [Progression](../Systems/Progression.md)
- [Open design questions](../Open%20questions.md)

## Environmental prototype before progression

Owner approved Phase 4.5 as an intermediate gameplay milestone before permanent progression. Use placeholder assets, a wider traversable landscape, manual road following, gentle curves and surface-dependent rolling wear. Begin with a 70-stud road plus two 35-stud shoulders, retaining 250-stud chunks. These dimensions are for testing. Full biome content, advanced traction, final art and permanent upgrades remain deferred. Development owns the roadmap and Studio acceptance status.
