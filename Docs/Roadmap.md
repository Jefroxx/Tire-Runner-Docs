---
title: "Development roadmap"
type: roadmap
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-22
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
| 4.5 Environmental gameplay | In progress | 4.5.1–4.5.4 accepted; 4.5.1–4.5.5B accepted; 4.5.6 written, waiting for a Studio test |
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

## Phase 4.5: Environmental gameplay

Approved 2026-12-10. One milestone at a time, each tested in Studio.

### 4.5.1 Wider playable terrain

- [x] 70-stud road with 35-stud traversable shoulders (140 studs total), 250-stud chunks
- [x] Leaving the road does not end the run; falling off the ground does
- [x] Surface-dependent rolling wear (road and grass built; dirt, gravel, rocky configured)
- [x] HUD shows surface and wear multiplier
- [x] Off-road boulders: avoidable, with a way back to the road; road stays the better scoring route
- [ ] Recycling, distance, rebasing, fall detection and restart still work

### 4.5.2 Gentle curves

- [x] Gentle road curves followed by hand, with no automatic steering
- [x] Obstacles, repairs and surface detection follow the road; boulders stay off it
- [x] Rebasing, distance, scoring, durability and restart still work

### 4.5.3 Multiple terrain surfaces

- [x] Dirt, gravel and rocky stretches beside the road, each side separate, continuous across chunks
- [x] HUD and rolling wear correct on all five surfaces
- [x] No change to friction, speed or steering
- [x] Recycling, rebasing and restart still work

### 4.5.4 Bumps, dips and uneven terrain

- [x] Smooth transitions with no gaps, edges or launches
- [x] Road, surfaces, obstacles and repairs sit on the ground
- [x] No hazards just past crests; steering, jumping, bouncing and camera unchanged
- [x] Recycling, rebasing and restart still work

## Asset integration (authorized 2026-12-18)

- [ ] Pilot import: starter tire, crate and debris, standard pine, standard bush, standard grass
- [ ] Imported models replace the obstacle and tire placeholders (code written, switch off)
- [ ] Breakable debris from imported pieces (code written, untested)
- [ ] Remaining approved assets imported
- [x] Roadside forest with the Environment Starter Pack (tested in Studio 2026-12-20; owner playtest pending)
- [ ] Forest Environment V003: owner playtest and visual review (built and tested in Studio 2026-12-20; V002 had a targeted revision requested)
- [ ] Performance and gameplay validation, including a mobile device
- [ ] Review screenshots and footage (10 screenshots taken 2026-12-20; no footage)

## Phase 5: Progression

- [ ] Cash payout, coins, DataStore profile with retries
- [ ] Tire unlock/equip and upgrades

## Phase 6: Content

- [ ] Difficulty curve and biome transitions
- [ ] More tire models; power-ups

## Phase 7: Polish

- [ ] Effects, audio, mobile profiling
- [ ] Lobby; isolated runs for several players
  - 2026-12-22: summit lobby art approved (V004 baseline). Not integrated or tested in the game, so this task stays open.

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

### 4.5.5A Fully curved landscape

Approved 2026-12-17: sideways shift (no rotating track), 3° landscape plus 2° road wander (5° combined), ±100 studs, first 500 studs straight. Variable widths (4.5.5B), branches and sharp turns are not part of it.

- [x] Whole ground bends gently; manual steering unchanged; no automatic turning
- [x] Curves are reachable with the current steering, including at top speed
- [x] Nearing the ±100 limit gives gradual direction changes, never abrupt reversals
- [x] No gaps, lines or steps at piece or chunk joins, on the road, surfaces or the red edge
- [x] Road, surfaces, obstacles and repairs follow the ground; fall edge and surface readout correct on bends
- [x] Vertical terrain, wear, scoring, combo, camera, recycling and rebasing unchanged

### 4.5.5B Variable terrain widths

Approved 2026-12-17: Standard 70/140, Wide 70/180, Narrow 60/100; 60/20/20; stretches of 500–1,000 studs excluding changes; first 500 studs standard; Wide and Narrow only through Standard; minimum 10-stud shoulders; road wander ±20 (Standard, Wide) and ±10 (Narrow). No branches or new biomes.

- [x] Widths change gradually and readably, narrowing most gently
- [x] No shoulder disappears; road wander keeps both shoulders
- [x] Obstacles, safe routes, repairs, surfaces and the fall edge follow the local width; narrow shoulders are never traps
- [x] No seams, invisible bumps or bouncing at width changes
- [x] Curves, bumps, wear, steering, camera, scoring, combo, recycling and rebasing unchanged

### 4.5.6 Branching paths and shortcuts

Approved 2026-12-17: optional routes inside the connected landscape (no separated terrain); 600 studs first; 150–300 studs plus ramps; 500 studs between; at most one at a time; every route reconnects; no forced choice or unavoidable damage. Detour 40% (Dirt 1.5x), Destruction 35% (Road 1.0x), Repair 25% (Grass 1.25x); 18-stud strip, 3 studs off the road, 5-stud edge buffer (26 studs of shoulder).

- [ ] Routes are readable from far up the hill and merge smoothly with the road
- [ ] Each kind plays as intended: detour safer and slower, destruction chains combos, repair needs aim
- [ ] No unavoidable damage; clear line through every strip; shoulders never trap
- [ ] Wear and the HUD show the strip's ground (Dirt / Road / Grass)
- [ ] Repairs stay rare: road and route repairs never closer than 1,500 studs
- [ ] No seams, bumps or bouncing; curves, widths, bumps, scoring, combo, recycling and rebasing unchanged

### Raised by Phase 4.5.6

- **Ramps are 190 studs, not 60 (calculated):** the strip's edge moves 12 studs sideways over a ramp, 1.5 times the average at the steepest point of the easing. At 60 studs that is 0.3 per stud against 0.128 steering can follow at top speed. At 190 it uses 75% of that, leaving room for road bends.
- **Reaching a strip (calculated):** from the road's edge, about 94 studs of track at top speed (within the ramp). From the road's middle, 220 studs at 45 studs/s, 250 at 85 and 367 at 125, so at top speed a player must start well before the ramp; the strip's length of 150–300 plus the ramp covers speeds up to about 85.
- **Nothing separates the routes:** the player can cross at any moment; a route is only a different ground and different contents.
- **Repair routes are rarer than their 25% weight (about 20% measured):** they are only chosen where the shared 1,500-stud spacing allows, otherwise another kind is picked.
- **Spacing between routes:** 500 studs from the end of one to the start of the next, plus a random 0–500 (test value) so they do not repeat at a fixed beat.
- **Destruction strip:** hazards are kept off a 10-stud clear line inside the 18-stud strip; breakables may be anywhere. Score and combo balance is untested.

### Raised by Phase 4.5.5B

- **Narrowing takes 400 studs, not 250 (test value):** the road's wander range also shrinks, which adds heading; at 250 the worst case went past what steering can follow. Widening stays 250.
- **Reachability (calculated, 30 seeds, 3.6 million studs):** road and ground together peak at 6.8° against the 7.3° the tire can follow at top speed, and exceed the approved 5° about 0.2% of the time (during narrowing). A tire on the very outer edge while the ground narrows and bends the same way can need slightly more than it has at top speed.
- **Collision:** a piece of floor is as wide as the wider end, so the tire can roll up to about 0.75 studs past the painted edge while the width changes. The fall rule uses the same width, so they agree.
- **Narrow hillside:** shoulders are 10–30 studs wide, so off-road hazards appear only where there is room.
- **More parts where widths change:** painted pieces are 5 studs and floor pieces 10 there.

### Raised by Phase 4.5.5A

- **Reachability (calculated):** sideways speed is capped at 16 studs/s, so at 125 studs/s the tire can follow about 7.3° of heading. Landscape and road together stay within 5°, which needs 10.9 studs/s there (68%).
- **Road wander is gentler:** its curves were cut from 5° to 2° (same ±20-stud limit), so the road reaches the edges of its range less often than in 4.5.2.
- **Near the ±100 limit** a curve keeps its length and its angle shrinks to fit, and curves back toward the middle become more likely. Test values.
- **Looks to check in Studio:** ground pieces step sideways by up to 0.26 studs where the ground bends (not turned, so no wedges); the red edge line follows the true curve. Parts per chunk rise where the ground bends.
- **Safe lane:** the lane through obstacles now follows road and ground together, and stays within its 5-stud-per-row limit.

### Raised by Phase 4.5.4

- **Bumps are rolling motion, not jumps.** Simulated: the tire stays on the ground over all approved shapes up to about 110 studs/s, reached near 3,250 studs. A starter run reaches about 85.
- **At the 125 cap the largest bumps can cause brief hops.** Staying grounded there needs about 44 studs length for 2 high (maximum now 40) and 66 for 4 high (maximum now 60). Decide whether to lengthen them or keep the hops.
- **Within a stretch, taller bumps are longer** (length at least 12 × height + 14, capped at the approved maximum).
- **About 1 row in 5 has no hazards** because it is past a crest or in a dip (calculated), so road hazards are fewer and off-road boulders fall to roughly 32% of road density.
- **Test values:** stretch mix 35% smooth, 20% small bumps, 15% large, 15% dips, 15% steep.

### Raised by Phase 4.5.3

- **Grass often runs longer than 300 studs,** because neighbouring stretches can both be grass. Without that, grass could not reach 60% coverage.
- **Off-road wear now averages about 1.375x** (calculated from the coverage mix), up from 1.25x on grass alone.

### Raised by Phase 4.5.2

- **Curves do not yet force steering.** The road is 70 wide and its centre moves at most 20 studs, so a tire that never steers from the middle stays on the road. Following the road only matters near its edges. Options to decide: a narrower road, or letting the ground bend with the road so it can travel further.
- **Owner decision (2026-12-10):** keep the ground straight, the road 70 wide and the 20-stud wander; shoulders of 15–55 studs are wanted as route choices. Fully curved ground and more complex terrain come in a later milestone.
- **Curve values are experimental:** 5°, 250–500 studs, straights 100–250 studs.

### Raised by Phase 4.5.1

- **Grass bypass, being tested:** the owner chose natural hazards over higher grass wear. Boulders now sit off-road at 40% of the road's obstacle density (approved range 30–50%), grass stays 1.25x. Trees, stumps, shrubs, branches and small rocks are planned later.
- **Off-road variation (test values):** each shoulder alternates open and hazardous stretches of 150–300 studs, 35% open; a 12-stud clear line drifting at half the steering limit keeps a way through. Hazard stretches are denser so the average stays 40%.
- **Check the balance:** because only a quarter of road obstacles are hazards, 40% of *all* road obstacles gives the shoulders more hazards than the road (about 16 against 10 per 1,000 studs over the same area, calculated). Road breakables still cost HP when smashed but earn score.
- **Resistance on extra wear** is still undecided. For now it reduces the whole multiplied wear (the starter tire has none, so nothing changes yet).
- **Wear is measured on forward distance,** and a tire in the air is charged for the ground below it. Revisit with curves.

## Art production status

2026-12-18: the forest environment library is produced (58 models). 52 are visually approved; distant mountains and ground details await review. None of the landscape work is scheduled for integration here, and it changes no roadmap phase.

## V004: endless road (implementation status)

Not ticked: waiting for a person to play it (TR-T-014).

- [ ] Path-based infinite generator with rebasing: implemented, automated tests only
- [ ] Branching alternative routes: implemented, automated tests only
- [ ] V004-B.2.2 handling in the production game: prototype approved by the owner; integration not yet played
- [ ] Forest scenery, obstacles, repair, combo and scoring on the new road: implemented, automated tests only
- [ ] Touch, gamepad, phone performance, multiplayer: not tested

## V005-A: roadside infrastructure

- [x] Asset production and visual approval (2026-12-21); art only
- [ ] Procedural integration (TR-F-406)
- [ ] Runtime validation in Studio and on a phone

Recorded for integration: more readable forest shortcut entrances; advance junction warnings; natural terrain around retaining walls; vegetation clearance for utility cables; drainage and culverts only where they fit; infrastructure density and placement balance. Approved gameplay mechanics stay unchanged.

Next: V005-B, Natural Environment Expansion (waiting for its brief).

## V005-B: natural environment

- [x] Asset production reviewed and visually approved (2026-12-21; refinement V005-B-R1 and placement round R2 included)
- [x] Waterfall prototype (V005-B-R4) and grounded A, B, C, E, F visually approved (2026-12-21); water C, A as fallback
- [ ] Integration plan approved (written 2026-12-21: local review package V005-B-R2/Reports/INTEGRATION_PLAN.md)
- [ ] Procedural integration (V005-I1, TR-F-407): step 1 and 2 built; combined with the terrain fixes as a2ff034, compositions off by default in production
  - [x] Matt's visual approval of the combined build (2026-12-22)
  - [x] Matt's human gameplay playtest, own PC (2026-12-22)
  - [ ] Technical acceptance (constrained hardware, mobile, stress findings open)
  - [ ] Peer review (reviewers not named, TR-D-011)
  - [ ] Merge decision (draft pull requests 167, 168, 169 unmerged)
- [ ] Runtime validation

Dependencies for integration: ground lowering for water and ravines, the route-footprint test from TR-B-007, LOD for large formations.

## V005-I2: ravines and waterfalls

- [x] Built, refined and checked in Studio; off by default in production (abf65ae, draft PR 172)
- [x] Matt's visual approval (2026-12-22)
- [ ] Human gameplay test
- [ ] Technical acceptance, peer review, merge decision

## Priority (Matt, 2026-12-22): playable alpha

Game systems, progression and the full lobby-to-run-to-lobby loop come before more environment content. The sequence is under review and the phases below are unchanged until Matt approves it.

## Deferred backlog (open, not resolved)

- [ ] Waterfall foam, splashes, mist, ripples and ambient audio
- [ ] Cliff and rock model refinement; vegetation and rock placement
- [ ] More forest compositions and biomes
- [ ] Ravine collision optimization, only if a gameplay or performance problem is shown
- [ ] Mobile optimization and testing
- [ ] Origin rebasing hitch (below)

## Performance optimization: origin rebasing (open, deferred)

- [ ] Reduce the frame hitch on origin rebasing. **Not resolved.** Recorded 2026-12-22 (Matt).

- Cause (Codex investigation, accepted): moving thousands of loaded track objects when the origin rebases.
- Measured: 106 to 167 ms per rebase across five seeds (Studio desktop, harness, 125 studs/s, compositions on, 20,000 studs per seed). Phone and real tire physics not measured. The under-50 ms target is not met.
- Reference: branch `codex/v005-i1-hitch`, commits `f14bdd4` (review-only frame timings) and `0f71d03` (results). Both attempted fixes were discarded; production source is unchanged; 23 specs pass.
- Deferred until real gameplay and mobile performance evidence justifies broader rebasing architecture changes (track representation or authority).
- Keep the 10,000-stud rebase distance, terrain corrections and gameplay behavior.
- No further optimization pass until Matt asks for one.
