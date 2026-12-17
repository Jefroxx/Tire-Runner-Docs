---
title: "Changelog"
type: changelog
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-17
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

Newest first. Say whether each change was tested.

| Date | Area | Change | Tested |
| --- | --- | --- | --- |
| 2026-12-17 | Assets | Asset workflow changed to batch production: all 7 MVP assets are made and visually approved first, then integrated together once the owner authorizes it. Starter Tire V002 visually approved (style benchmark). Eight statuses defined (Not started to Completed). No gameplay or placeholder changes | n/a (documentation only) |
| 2026-12-17 | Assets | Starter tire TR-TIR-001 revised to V002 (gentler chevron tread, rounded shoulders, lighter rubber, deeper rim, smaller hub). V001 kept. Awaiting owner approval; not imported, gameplay tire not replaced. Finding: Blockbench FBX needs scale 100 to be in studs | Checked by script on the saved files and Blockbench loaded and exported it; Studio import not tested |
| 2026-12-17 | Phase 4.5.5A fix | Owner tested in Studio: invisible bumps, tire stuttering and bouncing. Likely cause, not confirmed: the floor was cut into 5-stud pieces wherever the ground bends, which brings back the many joins that made the tire bounce in 4.5.4. The floor the tire rolls on is now cut into pieces up to 25 studs, each turned along the curve and overlapping the next; painted tiles are unchanged. Setting Landscape.MaxHeadingDegrees to 0 switches the bending off, to compare with 4.5.4 | Not yet |
| 2026-12-17 | Phase 4.5.5A | Whole landscape now bends left and right (owner-approved approach: sideways shift by distance, forward stays -Z, steering unchanged, camera unchanged). Landscape curves up to 3° (250–500 studs, straight first 500, centre within ±100 studs, easing back as it nears the limit); the road wanders on it up to 2° within ±20 studs (was 5°), so the two together never exceed 5°. Ground pieces are 5 studs long where it bends, square to the track with the red edge line following the curve. Surfaces, fall edge, obstacles, repairs and the safe line follow it; rebasing moves the track up and back only. New `Landscape` tests pass, including a top-speed follower (needs 10.9 of the 16 studs/s of steering at 125 studs/s); stylua, selene, luau-lsp and rojo build pass | Not yet |
| 2026-12-17 | Assets | Asset workstream started, separate from gameplay: Blockbench workflow, asset folder (outside the repo and vault), registry, and the first model, the starter tire (editable .bbmodel, FBX/OBJ/GLB, previews). Gameplay tire not replaced; nothing imported into Studio. See Systems/Asset Production | Blockbench loads the .bbmodel and exports FBX; Studio import not tested |
| 2026-12-17 | Phase 4.5.4 | Owner tested in Studio: bumps, dips and steeper ground work and the line at floor joins is gone ("it's fine"). Rebasing, restart and hazards near crests not separately itemised | Yes |
| 2026-12-10 | Phase 4.5.4 fix | Owner recording showed a flashing line across the full width at a floor join. Visible ground pieces now overlap only downhill, so no raised edge faces the camera | Not yet |
| 2026-12-10 | Phase 4.5.4 fix | Owner screenshot showed a dark line across the road at crests: the raised road paint. Road and ground surfaces are now tiles flush with each other over an invisible floor; collision unchanged | Not yet |
| 2026-12-10 | Phase 4.5.4 fix | Owner tested: bouncing stopped. Flickering black lines at floor joins remained; ground pieces now overlap by 0.06 studs to close hairline cracks | Bounce yes; lines not yet |
| 2026-12-10 | Phase 4.5.4 fix | Likely cause, not yet confirmed: tire catching on floor joins. Flat ground is one piece again, shorter pieces only where it bends, tire collision shape changed from cylinder to ball, ground shadows off, road paint made to lie flat on bumpy bends | Not yet |
| 2026-12-10 | Phase 4.5.4 | Owner tested in Studio: visible lines on the ground and the tire bouncing even on flat ground. Not accepted | Failed |
| 2026-12-10 | Phase 4.5.4 | Rolling bumps (1–2 and 3–4 studs), shallow dips (2–3) and steeper stretches (12–16°) across the whole width, first 300 studs smooth. Floor now built from 5-stud pieces following the height profile; road, surfaces, obstacles and repairs follow it. No hazards just past a crest or inside a dip. Taller bumps are made longer. Start height raised to 3,000 for rebasing. Terrain tests, including a simulated tire, pass | Not yet |
| 2026-12-10 | Environment design | Recorded owner acceptance of multiple terrain surfaces and retained current baseline | Owner reports good playtest; individual checks per development roadmap |
| 2026-12-10 | Phase 4.5.3 | Owner tested in Studio: surfaces, wear and readout work as they should | Yes |
| 2026-12-10 | Phase 4.5.3 | Dirt, gravel and rocky ground added beside the road (60/20/15/5% with grass, stretches of 100–300 studs, each side separate, first 300 studs grass). Surfaces are visual only and change nothing but rolling wear. Layout, detection and wear tests pass; chunk recycling, rebasing and restart with surfaces need Studio | Not yet |
| 2026-12-10 | Phase 4.5.2 | Owner tested in Studio: curves and joints, surface readout on bends, obstacle and boulder placement, shoulders and return to road, restart, rebasing | Yes |
| 2026-12-10 | Environment design | Approved gentle curved-road prototype with ±20-stud center offset and variable shoulders; full landscape curvature deferred | n/a |
| 2026-12-10 | Phase 4.5.2 | Road now winds across the straight 140-stud ground: straight start (500 studs), left and right curves up to 5° over 250–500 studs, straight recovery sections, centre within 20 studs of the middle. Road obstacles, repairs and surface detection follow it; off-road boulders stay off it; shoulders vary 15–55 studs. Steering stays manual. Automated shape and placement tests pass | Not yet |
| 2026-12-10 | Phase 4.5.1 | Owner tested in Studio: grass traversal and falling, surface readout and wear, boulder and open stretches with no unavoidable hit, restart | Yes |
| 2026-12-10 | Phase 4.5.1 | Off-road boulders now come in open and hazardous stretches (3–6 rows, 35% open, per side), with a 12-stud clear line through each shoulder. Overall density still 40% of road; grass wear 1.25x; no new obstacle types. All values in `GameConfig`. Automated placement tests pass | Not yet |
| 2026-12-10 | Environment design | Approved road-first route balance and situational off-road evasion; retained grass wear and added sparse boulder placement test direction | n/a |
| 2026-12-10 | Phase 4.5.1 | Off-road boulders added to stop grass being a safe bypass (owner request). Density 40% of the road's obstacles per area (test value, `ShoulderDensity`), at most one per shoulder per row, none on the road. Grass wear unchanged at 1.25x. Placement rules pass automated tests | Not yet |
| 2026-12-10 | Phase 4.5.1 | Playable ground widened to 140 studs: 70-stud road plus 35-stud grass shoulders, red lines at the fall edge. Wear multiplied by surface (road 1.0, grass 1.25; dirt, gravel, rocky configured only). HUD shows surface and multiplier. Obstacles and repairs stay on the road. Road still straight. Wear rules pass automated tests | Not yet |
| 2026-12-10 | Environment design | Approved Phase 4.5 prototype scope, initial road and shoulder dimensions, manual curves and surface wear multipliers; development scheduling and Studio validation pending | n/a |
| 2026-12-10 | Phase 4 design | Confirmed fatal smash scoring and combo reset rules | n/a |
| 2026-12-10 | Core design | Approved high-risk speed progression and complementary tire stat design; documented unresolved speed tuning and mechanics | n/a |
| 2026-12-10 | Core design | Approved impact resistance damage-source distinction; documented candidate diminishing-return upgrade curve and unresolved balance questions | n/a |
| 2026-12-10 | Core design | Approved wear resistance upgrade curve and innate resistance direction; updated effective wear and unresolved stacking/economy questions | n/a |
| 2026-12-10 | Core design | Approved 5 HP rolling wear per 100 studs at 100 starter HP; revised resistance and repair examples and flagged duration target conflict | n/a |
| 2026-12-10 | Core design | Withdrew 200 HP candidate; retained 100 starter HP and proposed 3 HP rolling wear per 100 studs with revised smash costs | n/a |
| 2026-12-10 | Core design | Retained wear resistance; documented higher wear and HP scale candidates, percentage resistance and impact/repair rebalance questions | n/a |
| 2026-12-10 | Core design | Approved hybrid biome progression; added candidate distance bands, eligible biome pools, transition rules and open balancing questions | n/a |
| 2026-12-10 | Core design | Approved evolving terrain direction; added modular terrain catalog, candidate biomes, encounter overlays and model requirements | n/a |
| 2026-12-10 | Core design | Approved rare effort-based repair pickups; documented proposed restoration, spacing, encounter placement and model brief | n/a |
| 2026-12-10 | Core design | Approved typical starter run target of 30–60 seconds; revised proposed wear rate and added proposed later progression durations | n/a |
| 2026-12-10 | Core design | Owner approved physics plus arcade destruction, passive rolling wear and smash HP costs; candidate tuning and combo exceptions documented as proposals | n/a |
| 2026-12-10 | Core design | Added pending proposals for momentum, braking, speed cap, reachable encounters, combo scoring and run feedback; baseline unchanged | n/a |
| 2026-12-10 | Design docs | Expanded player experience, MVP scope, obstacle model briefs and open design questions; no gameplay tuning or implementation changes | n/a |
| 2026-12-10 | Phase 4 | Approved combo rule: one physics step is one impact; each destroyed object counts and scores at the pre-impact multiplier. HUD shows multiplier, progress to the next and expiry bar; floating points per object. Rules pass automated tests | Not yet |
| 2026-12-10 | Phase 4 | Owner report: two boxes broken together seemed to count once. Rules count both (tested); the multiplier only rises every 3 smashes. HUD now shows the number smashed in the combo | Not yet |
| 2026-12-10 | Phase 4 | Run loop: countdown, 100 HP, rolling wear, distance and smash score, combo, death by wear, hit or fall, HUD, results screen, Roll Again. Repair pickups between two boulders. Fixed a case where a tire just past the edge fell without ending the run. Run rules pass automated tests; the game itself is not yet play-tested | Not yet |
| 2026-12-10 | Phase 3 | Obstacles: cone, crate, fence, boulder and wall as placeholder Parts, placed outside a 12-stud safe lane. Owner-approved test values for bumps, smashes, hazard damage and slowdown. Server counts HP and smash score (no combo, wear or run end yet). Studio-only T key holds the tire at 20 studs/s | Yes: owner play test, "gameplay feels good". Low-speed bump and back-to-back hazards not separately confirmed |
| 2026-12-10 | Phase 2 | Rebasing: 10,000 studs from the start the server moves the track back up and the player's device moves the tire and camera with it; distance keeps counting. Replaces the 28,000-stud run limit; start height 2,000 | Yes, accepted in Studio (rebasing tried at a shortened 1,500 studs) |
| 2026-12-10 | Phase 2 | Endless track: 8 pooled 250-stud pieces that recycle, seeded 8–12° slope (at most 2° change between pieces), distance measured separately. No rebasing yet, so a run restarts at 28,000 studs. PC first: mobile and server speed checks put off | Yes, accepted in Studio (rebasing tried at a shortened 1,500 studs) |
| 2026-12-10 | Phase 1 | Old lean-and-turn animation restored (preferred for character), lean reduced from 14° to 6° so the edge lifts less | Yes, accepted in Studio (final feel) |
| 2026-12-10 | Phase 1 | Steering still too fast and the tire looked like it floated: removed the lean (it lifted one edge), sideways movement now comes from turning while rolling, no air steering | Yes, accepted in Studio (final feel) |
| 2026-12-10 | Phase 1 | Tire reached the edge too fast: sideways speed 40 → 22 studs/s | Yes, accepted in Studio (final feel) |
| 2026-12-10 | Phase 1 | After a play test: gentler brake (85%, slower to take hold), speed builds up gradually from rest, heavier steering, bounce on landing. Camera accepted as is; track edges left alone | Yes, accepted in Studio (final feel) |
| 2026-12-10 | Docs | Tracker moved from the Claude Doc into these pages | n/a |
| 2026-12-01 | Phase 1 | Controls felt unresponsive, so the tire is now driven on the player's device; the server holds it during the start delay, hands over control, and resets it if it moves impossibly fast. Steering is quicker (50 studs/s sideways, full speed in about 0.1 s, extra grip when reversing). A jump press counts up to 0.15 s before landing and 0.1 s after leaving the ground; cooldown 0.5 s. InputUpdate remote removed | Not yet |
| 2026-11-30 | Phase 1 fix | First Studio test showed only empty sky: the client waited forever for Roblox's PlayerModule (never added when characters are off), so the camera never started. That wait now times out in the background and each client part starts on its own | Not recorded |
| 2026-11-30 | Phase 1 | Movement code written: test slope, tire (collider + spinning visual), server-owned driving, steer/jump/brake, follow camera, touch buttons, debug speed readout | Not at the time |
| 2026-11-30 | Setup | Project folder with Rojo, StyLua, Selene, luau-lsp, VS Code settings, Studio MCP, Roblox skills | n/a |
| 2026-11-30 | Docs | Tracker made from GDD v1.0 | n/a |
