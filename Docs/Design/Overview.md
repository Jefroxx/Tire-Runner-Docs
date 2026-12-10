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
