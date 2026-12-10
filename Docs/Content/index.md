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

Intro: forgiving foothills and smooth slopes. Intermediate: forest, bumps, rock and mud. Advanced: snow, canyon, banked and narrow paths. Extreme: alpine, cliffside and dramatic later themes. Hybrid selection is approved: start in Grassy Foothills, then vary biome choices from distance-gated pools. Specific pool membership and distance gates remain open. A new terrain should appear before it is required in a demanding encounter. Starter runs should experience noticeable variety within the approved 30–60 second target; test transition timing rather than assuming a fixed distance.

### Production notes

Start with reusable smooth segments and transition pieces, then add terrain variants and biome props in batches. Confirm scale, camera readability, collision feel and seamless joins in Studio. These requirements are design briefs, not claims that models exist. Final art direction remains open. Do not expand the current MVP or bypass phase acceptance based on this catalog.

### Candidate hybrid biome schedule

These illustrative distances and pools are proposed for eventual content balancing, not implementation requirements. At an illustrative average speed of 75 studs/s, 1,500 studs takes about 20 seconds; a typical starter run of 30–60 seconds may reach the intermediate band and potentially the start of the advanced band. Actual speeds and durability losses vary.

| Forward distance | Band | Candidate eligible biome pool |
| --- | --- | --- |
| 0–1,500 studs | Intro | Grassy Foothills (fixed opening) |
| 1,500–4,000 studs | Intermediate | Pine Forest, Rocky Mountain Pass, Muddy Trail |
| 4,000–8,000 studs | Advanced | Canyon, Snow Mountain, Construction Zone |
| 8,000–15,000 studs | Expert | Cliffside Road, Alpine Ridge |
| 15,000+ studs | Extreme / future | Volcanic Zone, Fantasy Highlands, compatible expert biomes |

Distance bands are eligibility thresholds, not forced instantaneous swaps. A transition may wait for a safe, compatible segment boundary. Candidate rule: retain occasional easier stretches for pacing and choose a different compatible biome at transitions when possible. Avoid selecting a theme whose terrain effects or models are not yet validated. If a pool is unavailable, continue with tested content rather than introducing an untested hazard.

Example possible runs (illustrative): Foothills → Forest → Snow → Alpine; Foothills → Mud → Canyon → Cliffside; Foothills → Rocky Pass → Construction → Alpine. No fixed sequence beyond the opening is required. Do not assume that later distance bands are reachable with the starter tire; validate against progression, wear and track capacity.

### Off-road surface candidates

Approved: traversable off-road areas impose greater tire wear than the main route. Owner-approved initial test surface profiles (owner playtest accepted 2026-12-10): main route 1.0× wear, grass 1.25×, dirt/gravel 1.5×, rough rock 2.0×. Mud and ice may introduce distinct drag or grip penalties; their wear multipliers remain open. Candidate model requirements: curved road sections, road shoulders, grass/rock surface patches, readable cliff edges, branching and rejoining pieces. Off-road reward routes can feature optional destruction clusters, coins or skill-earned repairs. Initial test geometry is a 70-stud road plus two 35-stud shoulders, with gentle curves and existing 250-stud chunks; final geometry and balance remain pending. See [Endless track](../Systems/Endless%20track.md#approved-off-road-landscape-direction).

Phase 4.5.3 baseline accepted by owner: seeded independent shoulder surface stretches, road/grass/dirt/gravel/rocky wear and HUD, without intentional friction or steering changes. Initial target coverage 60/20/15/5% grass/dirt/gravel/rocky; adjacent stretches may merge. Retain as working test baseline; final balancing remains open.
