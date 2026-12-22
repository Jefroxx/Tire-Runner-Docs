---
title: "V005-I2 Specification"
type: system
project: "Tire Runner"
status: draft-for-approval
tags: [tire-runner, v005, specification]
last_updated: 2026-12-22
verified: false
---
# V005-I2 procedural ravine and waterfall: specification (draft)

**Status:** direction approved by Matt (2026-12-22); this specification awaits his approval before Phase 1 starts. Nothing is built. Replaces the earlier proposal. Builds on [[V005-I1 Specification]]; water decision D-008 (mesh, A) in [[Development Decisions]]. Numbers marked *provisional* are starting values to tune, not decisions.

## 1. Approved direction (Matt, 2026-12-22)
| Topic | Decision |
| --- | --- |
| Hillside carving | Approved, if it blends with the surrounding terrain and creates no unsupported geometry, voids or visual-versus-collision mismatch in reachable areas |
| Water | Mesh water (A); works with procedural chunks and world rebasing |
| Water motion | Simple texture scrolling; no fluid simulation |
| Frequency | Rare scenic landmarks. Minimum spacing **2,500 studs** to start; target about **3,000 to 5,000** where terrain allows. Suitability beats frequency: unsuitable places are skipped, never forced |
| Water system | One connected system: plausible upstream source, fall, recessed pool, downstream outflow |
| Culverts | Only where geographically appropriate, not by default |
| Style | Existing low-poly asset style and approved palette |
| Untouched | Road geometry, tire physics, obstacles, durability, route mechanics |
| Flag | Disabled by default |
| Form | Part of the generated mountain, never a mound beside the road |
| Gate | V005-I1 technical acceptance first; I2 on its own branch from the accepted combined baseline. Four phases, a review between each |

## 2. Shape
A gully runs down the hillside from a source high on the slope to the road side. The scenery terrain mesh is carved into a V-shaped ravine with rock on both flanks; at one step in the floor the water falls over a ledge into a recessed pool, then flows on. Rock walls, boulders, ferns and trees belong to the same carved landform, grown out of its surface, and the surrounding forest closes over its rim.

Water line, top to bottom:
1. **Source:** a spring or seep in a rock hollow (or a small upper stream out of the forest), 120 to 250 studs *provisional* upslope of the fall.
2. **Upper stream:** follows the gully floor; shallow, narrow.
3. **Fall:** one drop of 12 to 30 studs *provisional* at a rock ledge in the gully.
4. **Pool:** recessed below the surrounding ground, rimmed with rock.
5. **Outflow:** continues down the gully, then either ends in forest drainage beyond the ground's edge (fading into undergrowth) or, **only if its natural downhill line crosses the road corridor**, passes under the road through a culvert. The road is never the stream's route and nothing flows onto it.

## 3. Placement (Phase 1)
- A deterministic planner pass after the I1 compositions, with its own random stream, so nothing existing moves.
- **Spacing:** start to start at least 2,500 studs from the previous ravine. After one is placed, look for the best-scoring suitable site between 3,000 and 5,000 studs on. If none is suitable there, keep looking beyond 5,000: a long gap is accepted, a forced site is not. Nothing in the first 1,000 studs *provisional*.
- **Suitability (hard rules):** Mountainside forest type; a hillside on one side with enough height to carry the fall (at least 30 studs above the road within 40 studs of it, the I1 rule, plus room for the source upslope); straight road or gentle bend (radius 325 or more); not on a parted road, within 300 studs of a parting, within 300 studs of a turn of radius 150 or less, within a framing span, or overlapping an I1 composition (I1 pieces win). The hillside's lateral slope must be steady enough that the carve blends (limit *provisional*, measured in Phase 1).
- Heights come from the pure terrain functions, never raycasts.
- Output: a plan (centre line of the gully, fall position, pool, outflow, culvert yes or no, footprint) that every later phase reads.

## 4. Carving and the no-void rule (Phase 1)
- The carve changes **only the scenery terrain mesh beyond the reachable ground**: it starts at least *provisional* 6 studs outside the ground's edge, which the tire cannot reach (leaving the ground ends the run). The road, shoulders, the collision floor and ground detection are not changed, so reachable visual and collision heights stay identical.
- The carve is a smooth displacement (smoothstep falloff to zero at its border) of existing mesh rows. The mesh stays one continuous surface: no holes, no sheared edges, and a limit on the slope change at its border so it matches its neighbour.
- Rock modules are set into the carved surface with their undersides sunk below it; nothing is supported only by air. The fall, pool and stream sit on the carved bed.
- **Checks written before the code:** (a) with the flag off, output is byte-identical to the baseline; (b) no carved vertex inside the reachable footprint; (c) mesh height equals collision height everywhere reachable; (d) seam deltas between neighbouring strips stay within the I1 tolerance (0.005 studs); (e) the same inputs always give the same plan.
- If a candidate site cannot meet them, it is skipped.

## 5. Water geometry (Phase 2)
Mesh sheets for the upper stream, fall, pool and outflow form one connected ribbon along the plan: the water surface lies slightly below bank height, the pool is recessed, and each segment's ends meet the next with matching width and level. Mesh water uses `CanCollide`, `CanTouch` and `CanQuery` off, so ground riding, impacts and obstacles ignore it, and chunk parts rebase and clean up like any scenery. Geometry is generated from the plan, in the existing palette.

## 6. Movement and dressing (Phase 3)
- Texture scrolling, client side, a few frames' work per visible ravine; the method is chosen after a measured prototype (candidates: scrolled UVs, or swapping a few pre-built frames at a low rate). No simulation.
- Foam strips at the fall's foot and pool edge; light mist (cards or a small emitter, whichever measures cheaper); rock dressing, boulders, ferns and trees on the ravine's flanks. Parts beyond about 500 studs hidden by the existing scenery distance rule.
- Budget *provisional*: about 200 parts and 25,000 triangles per ravine; measure on the heaviest stretch and set the limit from that.

## 7. Integration (Phase 4)
Planner, carve and models joined; multi-seed checks; chunk loading, origin rebasing and performance.

## 8. Flag and rollback
`GameConfig.Ravines.Enabled = false` and a Workspace attribute `Ravines` = "On" or "Off" for testing; needs `Compositions` On. Rollback tag `pre-v005-i2` before the first implementation commit. Scenery only.

## 9. Phases and gates
| Phase | Content | Done when | Matt |
| --- | --- | --- | --- |
| 1 | Placement eligibility and the ravine terrain geometry (dry gully, no water, no dressing) | Section 4 checks pass on 5 seeds by 200 chunks and a 100-seed planner run (spacing histogram, skipped sites, no gap under 2,500) | Visual review of dry ravines; approve before 2 |
| 2 | Source stream, fall, pool and outflow mesh, culvert rule | Connected-ribbon checks; rebase and cleanup checks | Visual review; approve before 3 |
| 3 | Texture scrolling, foam, mist, rock dressing, vegetation | Frame time and part counts within budget | Visual review and playtest; approve before 4 |
| 4 | Procedural integration, multi-seed verification, chunk loading, rebasing, performance | Technical acceptance checklist as for I1, at normal gameplay speeds and a stress run | Playtest; peer review; merge approval |

## 10. Testing (every phase)
Automated specs for eligibility, spacing, determinism and carve invariants (extending the Stretches and Footprint specs); geometry audits as for I1; the 100-seed planner analysis; Studio runs at the legitimate speed range (the cap is 125 studs/s; the server resets above about 164); desktop first, then phone and constrained hardware, which I1 never tested.

## 11. Dependencies and risks
- **Gate:** V005-I1 technical acceptance and peer review; branch from the accepted baseline; unresolved I1 dependencies not carried over.
- Terrain carve touches the terrain generator Codex corrected: its terrain code is changed only inside the new, flag-gated carve and covered by the unchanged-output check; Codex reviews it.
- Texture scrolling on in-memory meshes is unproven here; Phase 3 starts with a prototype and reports before committing to a method.
- The R4 waterfall meshes and mesh water are untested in the game.
- Suitable Mountainside hillsides may be too rare for the 3,000 to 5,000 target in some seeds; the planner reports skips so the rules can be tuned.

## 12. Open questions for Matt
1. Hidden source or visible upper stream (default: visible, short, rising from a rock hollow).
2. Is the ravine allowed to open onto the road's side at the culvert case only, or may the outflow also pass beside the road behind the guardrail line? (default: only beyond the ground's edge, or via a culvert).
3. Whether the minimum spacing applies across forks (default: measured along the main route).
