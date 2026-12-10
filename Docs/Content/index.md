---
title: "Content"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-10
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

- [Obstacles](Obstacles.md)

## Terrain catalog

Approved direction: the longer a run goes, the terrain evolves. The following is a candidate content roster, not a finalized release list or implemented feature set. IDs are proposed production identifiers.

### Terrain behaviors

| ID | Type | Proposed gameplay effect | Model or terrain template requirement |
| --- | --- | --- | --- |
| TR-TER-001 | Smooth slope | Predictable rolling | Seamless downhill base segment |
| TR-TER-002 | Steep slope | Stronger downhill momentum, subject to speed cap | Steeper segment and transition pieces |
| TR-TER-003 | Rolling bumps | Controlled bouncing and airtime | Rounded hill and dip variants |
| TR-TER-004 | Rocky ground | Uneven rolling and positioning | Rough surface variants, readable rock clusters |
| TR-TER-005 | Slippery ground | Reduced grip | Ice or snow surface with clear boundary |
| TR-TER-006 | Muddy ground | Increased drag | Mud patch and transition surface |
| TR-TER-007 | Banked terrain | Lateral positioning challenge | Left and right banked segments |
| TR-TER-008 | Narrow ridge | Edge precision | Narrow segment with entry and exit transitions |
| TR-TER-009 | Jump gap | Timing challenge | Takeoff and landing pair, safe bypass until validated |
| TR-TER-010 | Launch ramp | Controlled airtime | Ramp and landing segment |
| TR-TER-011 | Split path | Choose safety or rewards | Branch and merge terrain pieces |

### Biome themes

| Theme | Candidate terrain | Environment assets (proposed) |
| --- | --- | --- |
| Grassy foothills | Smooth, gentle bumps | Grass tufts, shrubs, small rocks |
| Pine forest | Smooth, rolling bumps | Pine trees, stumps, logs |
| Rocky mountain pass | Rocky, steep | Boulder clusters, rock faces, gravel |
| Muddy trail | Mud, bumps | Mud patches, puddles, fallen branches |
| Canyon | Banked, split paths | Sandstone cliffs, dry shrubs, rock arches |
| Snow mountain | Slippery, smooth | Snow banks, ice patches, frosted trees |
| Cliffside road | Narrow ridge, banked | Cliff faces, road markers, guardrail props |
| Construction zone | Ramps, uneven surfaces | Barricades, cones, crates, beams |
| Alpine ridge | Narrow, steep, jump gaps | Alpine rocks, snow caps, ridge silhouettes |
| Volcanic zone | Rough, steep | Basalt rocks, lava scenery, ash props; future concept |
| Fantasy high-altitude zone | Ramps, split paths | Floating scenery and distinctive landmarks; future concept |

### Encounter overlays

Breakable-heavy, hazard-heavy, repair challenge, coin route, and mixed risk/reward. These are reusable layouts layered onto compatible terrain. Repair encounters follow the [repair pickup rules](Obstacles.md#repair-pickups); collectible availability follows the relevant development phase.

### Proposed progression bands

Intro: forgiving foothills and smooth slopes. Intermediate: forest, bumps, rock and mud. Advanced: snow, canyon, banked and narrow paths. Extreme: alpine, cliffside and dramatic later themes. Exact order and distance gates are open. A new terrain should appear before it is required in a demanding encounter. Starter runs should experience noticeable variety within the approved 30–60 second target; test transition timing rather than assuming a fixed distance.

### Production notes

Start with reusable smooth segments and transition pieces, then add terrain variants and biome props in batches. Confirm scale, camera readability, collision feel and seamless joins in Studio. These requirements are design briefs, not claims that models exist. Final art direction remains open. Do not expand the current MVP or bypass phase acceptance based on this catalog.
