---
title: "Endless track"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-20
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

| Item | Default |
| --- | --- |
| Corridor | 70 studs wide in current prototype; final road and playable landscape widths TBD; falling off actual terrain ends the run |
| Chunks | 250 studs long, 8–12° slope |
| Loaded chunks | 2 behind, 1 current, 5 ahead; pooled |
| Rebasing | Move the run world back to the origin around 10,000 studs |
| Fairness | 1.5 s warning (about 188 studs at top speed); always one reachable route |

## Proposed core design — awaiting approval

Build difficulty through readable arrangements rather than speed alone: first isolated obstacles, then optional reward routes, then combined hazards and terrain choices. Every encounter should allow at least one reachable safe path from the player's expected approach positions. A safe path can be less rewarding, but should not be a trap.

### Fairness check

The baseline warning is 1.5 seconds; at the documented 16 studs/s maximum lateral speed that allows at most 24 studs of sideways movement, and less while steering builds up. It is not enough to cross the entire 70-stud corridor. Keep the warning as a minimum, not a universal guarantee. Wider required moves need earlier visibility, shorter displacement or another reachable route. Verify actual steering, braking and jump behavior in Studio before setting encounter distances.

### Proposed difficulty progression

- Learn: isolated breakables, generous gaps, obvious safe routes.
- Build: reward clusters beside avoidable hazards.
- Master: mixed patterns with advance warning and a meaningful decision between safety and combo opportunities.

Fixed distance thresholds and generator implementation remain undecided. The modular terrain progression direction below is approved.

## Repair encounter placement

Approved direction: repair opportunities are rare and require deliberate player effort. Proposed placement rules: optional precision routes with advance visibility, reachable gaps and a safe bypass; never require unavoidable damage to collect a repair. Use the [repair pickup design](../Content/Obstacles.md#repair-pickups) for proposed spacing and restoration. Validate reachability against actual steering and speed, not just the minimum warning time.

## Approved terrain progression

As forward distance increases, the hill changes visually and mechanically. The terrain itself becomes part of the challenge, not merely a surface for obstacles. Use three modular layers: biome (environment theme), terrain behavior (ground geometry or surface response), and encounter overlay (obstacles and rewards). Progress from forgiving introductory sections to more demanding terrain while varying the kind of challenge, not just increasing speed or danger.

The [terrain catalog](../Content/index.md#terrain-catalog) records candidate types and production requirements. Individual physics effects, transition distances, eligible biome pools, and release scope are pending tuning and approval. Preserve free steering and a reachable safe route. Introduce unfamiliar surfaces with advance visual cues and forgiving examples before combining them with hazards. Transition smoothly between segments; avoid blind jumps, unavoidable falls, or instant changes to handling without warning.

## Approved hybrid biome progression

Every run begins in Grassy Foothills. As forward distance increases, progressively more challenging biome pools become eligible. Subsequent biome choices vary between runs rather than following a single fixed sequence. Random selection must respect the unlocked difficulty band and compatible terrain/encounter combinations. Progression is measured within the current run, not by account level or elapsed time. Exact distance gates, biome weights and transition lengths are not yet approved.

Proposed selection rules: choose coherent stretches of one biome rather than changing theme every chunk; avoid immediate repeats when another compatible biome is available; introduce new terrain behavior in a readable section before demanding mastery; never require a specific paid or upgraded tire to navigate a mandatory route. See the [candidate biome schedule](../Content/index.md#candidate-hybrid-biome-schedule). The new direction does not change the current phase acceptance gates.

## Approved off-road landscape direction

The downhill run is not confined to a straight road. Provide a readable main route through a wider traversable landscape, with optional off-road travel that increases tire wear. Leaving the main road is not itself a failure; falling off the playable terrain remains fatal. Road curves, natural shoulders, branching shortcuts and rejoining routes are proposed layout techniques. The current straight prototype is retained until the relevant phase is approved and tested.

Proposed fairness rules: clearly distinguish road, traversable rough ground and actual cliff edges; provide sufficient advance visibility and reachable re-entry routes; avoid mandatory off-road detours or abrupt turns beyond the tire's steering capability. Optional off-road routes can contain reward clusters or rare repair challenges, but must not guarantee a net benefit. Validate road curvature, terrain width, camera, chunk joins and steering before implementation expansion.

## Manual road following — approved

Road direction is a visual guide, not an automatic steering input. Keep downhill movement independent of road centerline; players can follow curves manually or traverse off-road ground. Generate gentle, readable curves with reachable routes and re-entry opportunities, validated against existing steering and camera behavior. The owner approved Phase 4.5 environmental gameplay before permanent progression, starting with a 70-stud road and 35-stud traversable shoulders on each side (140 studs total), retaining 250-stud chunks and gentle curves. These are initial test dimensions, not final geometry. Coordinate roadmap and implementation milestones with development.

## Phase 4.5 — approved initial prototype scope

Use temporary Parts. First widen the existing straight track and distinguish road edges from actual fall edges. Then add gentle manually followed curves and surface-dependent wear. Preserve pooling, rebasing, distance, collision and run restart behavior. Validate each milestone in Studio. Advanced bumps, branches, biome generation and traction effects are subsequent work, not prerequisites for the first test. Road and shoulder widths are configurable; future variable-width examples are not finalized. Maintain reachable routes and re-entry opportunities; obstacle placement must account for the wider landscape without assuming instantaneous lateral movement.

## Approved road versus off-road balance

The main road is the generally superior default route: lower rolling wear, more destruction and combo opportunities, and predictable navigation. Off-road ground is a situational alternative for dodging obstacles, taking shortcuts or reaching optional rewards, not an equally optimal permanent bypass. Its local benefit can outweigh its added wear. Keep grass at 1.25× wear for initial testing. Add sparse, avoidable natural hazards to off-road areas, initially reusing existing boulders. Target roughly 30–50% of road obstacle density per comparable playable area as an initial test range, not a permanent balance guarantee. Keep most destructibles on the road. Preserve reachable safe paths and road re-entry; do not force unavoidable damage or make every detour hazardous. Vary layouts and test whether staying on grass indefinitely is overly advantageous.

## Phase 4.5.2 — approved gentle road geometry

Keep the overall landscape straight and 140 studs wide, with a 70-stud road whose center can wander up to 20 studs either side of the landscape center. Shoulders therefore vary between 15 and 55 studs. Use gentle, continuous road transitions; the proposed 5-degree maximum heading deviation is an initial test value. Preserve manual steering and existing downhill direction. Place hazards according to actual local shoulder widths, tire clearance and reachable re-entry; narrow shoulders must not become traps. The owner reports that current curves are small changes in road direction and accepts this initial approach. Larger curves involving the entire landscape, variable widths and more complex elevation remain later development. Specific Studio acceptance checks remain development-owned.

## Phase 4.5.3 — surface prototype accepted

Owner reports the multiple-surface prototype feels good in Studio. Development roadmap records acceptance of all five surface types, independent continuous shoulder stretches, HUD/wear, unchanged steering and recycling/rebasing/restart. Retain current implementation as baseline; next proposed milestone is gentle vertical terrain geometry. Specific bump dimensions and layouts are not yet approved.

## Implementation status (V004, 2026-12-20)

What the code does now, for the design owner to reconcile. It does not change the
design above. Built on a branch, tested automatically, not yet played by a person.

- The road is generated from a seed along its own heading: straights, 30 to 90 degree bends, S-bends and rare signposted tight turns. It no longer runs straight down one axis.
- It never steers the tire.
- Alternative routes are independent roads and dirt trails that split and rejoin (shortcut, hill wrap, twin, forest trail); they replace the parallel strip routes.
- Standard width only; 250-stud chunks, 2 behind and 5 ahead; rebasing in three axes.
- Leaving the road is not fatal: the country can be driven on up to 385 studs from a route.
