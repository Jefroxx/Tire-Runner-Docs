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
| 2 Endless track | Done | Accepted 2026-12-10; rebasing tried at a shortened 1,500 studs, not yet at 10,000 |
| 3 Obstacles | Done | Owner play test 2026-12-10: feels good. Not separately confirmed: low-speed bump (T key), two hazards within 0.6 s |
| 4 Run loop | In progress | Loop played by the owner; combo refinement waiting for a test. Restart and death cases not individually confirmed |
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

- [x] Chunk template with start/end attachments
- [x] ChunkManager: seeded, pooled, 2 behind / 1 current / 5 ahead
- [x] Distance tracked apart from world position
- [x] Rebasing near 10,000 studs (tested on its own)

## Phase 3: Obstacles

- [x] ObstacleConfig: cone, crate, fence, boulder, concrete wall
- [x] Spawner that always leaves a reachable route
- [x] Breakables smash once; hazards damage and slow
- [x] High-speed collision checks so nothing is skipped

## Phase 4: Run loop

- [ ] Run state machine with run ID
- [ ] Distance score, smash score, combo
- [ ] Passive rolling wear, 5 HP per 100 studs (approved 2026-12-10)
- [ ] Durability bar; death by damage or falling
- [ ] Repair pickups, once their phase and values are confirmed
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

## From development, for design review

- **Run length:** with the current speed build-up, a starter tire with no hits should last about 33 s over 2,000 studs (calculated, not measured). That is at the low end of the 30–60 s target, and hits shorten it. The 125 studs/s cap is only reached at 4,000 studs, beyond a starter tire's reach.
- **Not scheduled:** curved roads, off-road ground, surfaces, bumps, branches and biomes are approved directions but belong to no roadmap phase yet. The prototype track is straight, so its edge is both the road edge and the fall edge.
- **Phase 3 test values (owner-approved 2026-12-10, not final):** below 25 studs/s a breakable is bumped aside and costs 10% speed; smashes keep full speed; boulder 30 HP and keeps 60%; wall 50 HP and keeps 35%. The Obstacles page still says they await approval.
- **Every obstacle can be jumped,** walls included (the jump rises about 9 studs). Decide whether walls should be too tall for that.
- **Placement is a first guess:** 1–3 obstacles every 50 studs, empty first 300 studs, 12-stud safe lane. No design page covers density yet.

## Phase 4 values: approved and experimental

| Value | Status |
| --- | --- |
| 100 starter HP, 5 HP wear per 100 studs | Approved design |
| Wear resistance reduces rolling wear only; impact resistance reduces smash and hazard damage | Approved direction (both 0 on the starter tire) |
| Rare, effort-based repair pickups | Approved direction |
| Multiplier on smash points only | Approved |
| 1 point per 10 studs | Experimental |
| Combo +1 every 3 destroyed objects, cap x10, 4 s window; reset by hazard contact, not by wear or smash damage; simultaneous objects score at the pre-impact multiplier | Approved |
| A smash that empties the tire still awards its multiplied score | Approved |
| Smash HP 2 / 4 / 7, boulder 30, wall 50, hazard cooldown 0.6 s | Experimental |
| Repair +10 HP; first after 800 studs, 1,500 apart, not guaranteed, between two boulders | Experimental |
| Impact resistance as a straight percentage | Experimental |

**Impact grouping (development choice):** objects touched in the same server physics step are one impact. Two objects a few studs apart along the track count as two impacts, so the second can earn a higher multiplier.
