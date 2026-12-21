---
title: "V005-I1 Specification"
type: spec
project: "Tire Runner"
status: draft
tags: [project, spec, environment]
last_updated: 2026-12-21
verified: false
---
# V005-I1: Procedural Environment Composition System (TR-F-407, game issue 166)

**Source note.** The project lead names the V005-I1 prompt as authoritative. **Its text was not available** to the
assistant (not in this vault, the review folders or the session records). This page consolidates the project lead's
written instructions of 2026-12-21 and the V005-B-R2 integration plan. When the original prompt is supplied, it takes
precedence and this page is revised.

## Authorized now (step 1; may start before V004 acceptance)
Composition planner; deterministic selection; terrain suitability checks; configuration and feature flags; automated
tests; investigation of chunk lifecycle and rebasing. Separate branch. **All new functionality off by default. No
visible integration. No change to existing gameplay.** Stop for approval before anything visible.

## Water (item 7 of the instructions)
Hybrid (C) is visually approved, technically conditional. Test chunk generation, rebasing, Terrain creation and
cleanup, deterministic regeneration, memory. If it fails use mesh water (A). If neither is reliable, disable
waterfalls without blocking the rest.

## Planner rules (from the integration plan)
| Composition | Route | Length | Rules |
| --- | --- | --- | --- |
| A Cutting | road | 300 to 400 | straight or bend radius 325 or more; 300 from junctions and tight turns |
| B Cliffside road | road | 400 to 480 | bend with a clear outer side |
| C Forest shortcut | trail | 300 to 430 | 300 from the trail's ends |
| D Ravine | road | 350 to 400 | straight or gentle; hill rising 30 within 40 studs of the shoulder (R4) |
| E Clearing | road | 220 to 300 | straight; 200 from junctions; level ground |
| F Route framing | fork and rejoin | 570 and 210 | not implemented: anchoring not specified |

Nothing before 1,000 studs; at least 600 studs between compositions; chosen from (seed, cell) so build order does not
matter; decorative only, never on a drivable width.

## Conflicts and decisions for the project lead
| Plan says | Step 1 does | Why |
| --- | --- | --- |
| `GameConfig.Environment` flags | `GameConfig.Compositions` | the Environment table already exists (shared interface) |
| 900 stud cells | 1100 | 900 cannot hold 480 studs plus a 600 gap |
| outer edge of parted routes may have modules | road compositions avoid parted stretches | simpler and safe |
| one per 1,800 studs | about one per 3,070 realised | suitability rejects many places |
| level over the footprint | clearing checks 10 studs past the ground edge | both sides are never level 20 studs out |
| water C | A | see below |

## Water test result (2026-12-21, Studio edit mode, a stand-in pool and stream, one PC)
- Terrain does not move with a chunk model, so it must be cleared and rewritten after a rebase.
- After some vertical shifts off the 4 stud grid the same shapes gave about a third less water; snapped to 4 studs it
  was identical. Horizontal shifts changed it by under 3%.
- Cleanup left 0 wet voxels; 600 create and clear cycles left 0 cells; under 1 ms each. Memory tags did not register
  a value, so memory is not properly measured.
- The game's ground ray hits Terrain water (`IgnoreWater` is not set), so a tire would ride on a pool.

**Result: C fails with the game unchanged, so A is used.** C would need `IgnoreWater` on the drive ray and either a
4 stud snap of the rebase height or a water level snapped to the grid. Neither is approved. A is **not yet tested**
with its real meshes; only that parts in a moved chunk keep their place (drift under 0.00001 studs). Not tested for
either: a running game, replication, phone, several players.

## Dependencies
Step 1: none on PR 164. Module placement (next increment) needs `Shared.Path.Footprint` from PR 164.
