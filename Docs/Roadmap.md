---
title: "Development roadmap"
type: roadmap
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-10
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

One phase at a time, tested in Studio before the next starts. Phases 1–4 are the MVP. Tick a task only once it has been tested in Studio.

## Status

| Phase | Status | Notes |
| --- | --- | --- |
| 1 Movement | In progress | Driving and camera accepted 2026-12-10. Put off while PC comes first: mobile buttons, server speed check. Reduced-shake setting has no effect until impacts add shake (Phase 3) |
| 2 Endless track | In progress | Pooled track written, waiting for a Studio test; rebasing still to do |
| 3 Obstacles | Not started | |
| 4 Run loop | Not started | |
| 5 Progression | Not started | |
| 6 Content | Not started | |
| 7 Polish | Not started | |
| 8 Expansion | Not started | |

Status: Not started, In progress or Done.

## Phase 1: Movement

- [x] Project setup: new place, folder layout, GameConfig module
- [x] Tire collider (cylinder) with welded visual, kept upright
- [x] Automatic forward speed 45 → 125 studs/s
- [x] Free left/right steering inside the 70-stud corridor
- [x] Jump with ground check and cooldown; brake to 85%
- [x] Follow camera: behind and above, smoothed, FOV widens with speed, reduced-shake option
- [ ] Mobile buttons for steer, jump, brake
- [ ] Client drives its own tire; server checks speed and resets cheaters

## Phase 2: Endless track

- [ ] Chunk template with start/end attachments
- [ ] ChunkManager: seeded, pooled, 2 behind / 1 current / 5 ahead
- [ ] Distance tracked apart from world position
- [ ] Rebasing near 10,000 studs (tested on its own)

## Phase 3: Obstacles

- [ ] ObstacleConfig: cone, crate, fence, boulder, concrete wall
- [ ] Spawner that always leaves a reachable route
- [ ] Breakables smash once; hazards damage and slow
- [ ] High-speed collision checks so nothing is skipped

## Phase 4: Run loop

- [ ] Run state machine with run ID
- [ ] Distance score, smash score, combo
- [ ] Durability bar; death by damage or falling
- [ ] HUD and results screen; Roll Again with no double payout

## Phase 5: Progression

- [ ] Cash payout, coins, DataStore profile with retries
- [ ] Tire unlock/equip and upgrades

## Phase 6: Content

- [ ] Difficulty curve and biome transitions
- [ ] More tire models; power-ups

## Phase 7: Polish

- [ ] Effects, audio, mobile profiling
- [ ] Lobby; isolated runs for several players

## Phase 8: Expansion

- [ ] Leaderboards, races, cosmetics, optional monetization
