---
title: "V005-I2 Specification"
type: system
project: "Tire Runner"
status: final-for-approval
tags: [tire-runner, v005, specification]
last_updated: 2026-12-22
verified: false
---
# V005-I2 procedural ravine and waterfall: specification

**Status:** all direction and design decisions approved by Matt (2026-12-22). The specification is final and awaits his approval of the text. **Nothing is built. Phase 1 starts only when V005-I1 technical acceptance is cleared and Matt authorizes it.** Builds on [[V005-I1 Specification]]; water decision D-008 (mesh, A) in [[Development Decisions]]. Numbers marked *provisional* are starting values to tune, not decisions.

## 1. Approved decisions (Matt, 2026-12-22)
| Topic | Decision |
| --- | --- |
| Hillside carving | Approved, if it blends with the surrounding terrain and creates no unsupported geometry, voids or visual-versus-collision mismatch in reachable areas |
| Water | Mesh water (A); works with procedural chunks and world rebasing |
| Water motion | Simple texture scrolling; no fluid simulation |
| Frequency | Rare scenic landmarks. Minimum spacing **2,500 studs**; target about **3,000 to 5,000** where terrain allows. Suitability beats frequency: unsuitable places are skipped, never forced |
| Spacing basis | Absolute path distance along the main procedural route, independent of world rebasing. Main and alternate routes share one spacing budget. No duplicate placements across neighboring chunks or route branches |
| Source | A visible short upstream stream that disappears naturally behind rocks, vegetation or terrain contours; no abrupt visible starting point |
| Outflow | Natural streams beside the road are allowed if they stay outside tire-reachable ground. Recessed into the terrain with convincing banks and continuous downhill flow. Natural valley drainage preferred. Culverts only where geographically appropriate. No road-crossing water hazards and no water gameplay mechanics |
| Water system | One connected system: source, upstream stream, fall, recessed pool, downstream outflow |
| Style | Existing low-poly asset style and approved palette |
| Untouched | Road geometry, tire physics, obstacles, durability, route mechanics |
| Flag | Disabled by default |
| Form | Part of the generated mountain, never a mound beside the road |
| Gate | V005-I1 technical acceptance first; I2 on its own branch from the accepted combined baseline; four phases with a review between each |

## 2. Shape
A gully runs down the hillside from a rocky head high on the slope toward the road side. The scenery terrain mesh is carved into a V-shaped ravine with rock on both flanks; at one step in the floor the water falls over a ledge into a recessed pool, then flows on. Rock walls, boulders, ferns and trees belong to the same carved landform and grow out of its surface; the surrounding forest closes over its rim.

Water line, top to bottom:
1. **Source and upstream stream:** a short, visible stream, 60 to 150 studs *provisional* above the fall, that emerges from behind rocks, vegetation or a bend of the terrain. Its start is always hidden by a landform (a rock shoulder, a fold in the gully or a screen of ferns and trees from the viewing side), never an open end or a floating edge. It narrows and shallows toward the start.
2. **Fall:** one drop of 12 to 30 studs *provisional* over a rock ledge in the gully.
3. **Pool:** recessed below the surrounding ground, with a rock rim and banks.
4. **Outflow:** continues downhill in a recessed bed with banks, following the natural valley drainage where the terrain offers one. It may run beside the road, **only outside the tire-reachable ground** (section 4). It never crosses the road as surface water. Where the downhill line passes beneath the road and the geography needs it, it goes through a culvert; otherwise it ends where the valley or forest takes it (the bed narrows and its end is covered by rocks, ferns or terrain, again with no open end).
No water gameplay: no collision, no slowdown, no damage, no scoring; it is scenery only.

## 3. Placement and spacing (Phase 1)
- **One plan, computed once.** The planner is a pure function of the seed and the main route's spine, run along absolute path distance `d` (the path distance, not world coordinates), so world rebasing cannot change it. Chunks never decide placement; they only instantiate the pieces of an already known plan that fall in their `d` range.
- **No duplicates.** Each ravine has an id from its seed and start `d`. A chunk builds only the pieces assigned to it by `d`, and a ravine longer than a chunk (350 to 400 studs against 250) is built piece by piece across chunks from that one plan.
- **One shared budget across routes.** A site on the trail or any alternate route is placed by its `d` along the main route; where two routes run side by side over the same `d` range, one ravine occupies that slot for both. The minimum spacing is measured start to start in `d`, so main and alternate routes never get separate budgets, and no ravine can appear twice on a branch and its parent.
- **Spacing:** at least 2,500 studs from the previous ravine. After one is placed, look for the best-scoring suitable site between 3,000 and 5,000 studs on; if none is suitable there, keep looking beyond 5,000. A long gap is accepted, a forced site is not. Nothing in the first 1,000 studs *provisional*.
- **Suitability (hard rules):** Mountainside forest type; a hillside on one side with enough height to carry the fall (at least 30 studs above the road within 40 studs of it, the I1 rule, plus room for the upstream stream); straight road or a gentle bend (radius 325 or more); not on a parted road, within 300 studs of a parting, within 300 studs of a turn of radius 150 or less, within a framing span, or overlapping an I1 composition (I1 pieces win); a steady lateral slope so the carve blends (limit *provisional*, set from Phase 1 measurements); outside the road, shoulder and trail footprints on every route (`Footprint`).
- Heights come from the pure terrain functions, never raycasts.
- Output: a plan (gully centre line, source, fall, pool, outflow path, culvert yes or no, footprint, id) that every later phase reads.

## 4. Carving and the no-void rule (Phase 1)
- The carve changes **only the scenery terrain mesh beyond the tire-reachable ground**: it starts at least *provisional* 6 studs outside the ground's edge, which the tire cannot reach (leaving the ground ends the run). The road, shoulders, trail, the collision floor and ground detection are not changed, so reachable visual and collision heights stay identical.
- Streams, pools and banks that run beside the road are held to the same limit: the whole water bed, its banks and the pool lie outside the reachable ground plus the margin. If the geography wants water inside that limit, the stream is routed away or the site is skipped.
- The carve is a smooth displacement (smoothstep falloff to zero at its border) of existing mesh rows. The mesh stays one continuous surface: no holes, no sheared edges, and a limit on slope change at the border so it matches its neighbour.
- Rock modules are set into the carved surface with their undersides sunk below it; nothing is supported only by air. The fall, pool and stream sit on the carved bed.
- **Checks written before the code:** (a) with the flag off, output is byte-identical to the baseline; (b) no carved vertex or water piece inside the reachable footprint; (c) mesh height equals collision height everywhere reachable; (d) seam deltas between neighbouring strips within the I1 tolerance (0.005 studs); (e) the same inputs always give the same plan; (f) the plan is identical whatever the chunk build order and across origin rebasing; (g) no ravine id appears twice, on any route, over a long run.
- If a candidate site cannot meet them, it is skipped.

## 5. Water geometry (Phase 2)
Mesh sheets for the upstream stream, fall, pool and outflow form one connected ribbon along the plan. The water surface lies below bank height; the bed is recessed with banks, and the surface keeps a continuous downhill gradient (it never rises along the flow). Segment ends meet with matching width and level; both ends of the system are covered as in section 2. Mesh water uses `CanCollide`, `CanTouch` and `CanQuery` off, so ground riding, impacts and obstacles ignore it, and chunk parts rebase and clean up like any scenery. Culvert only when the plan says so, built into the road's embankment outside the driving surface and the reachable ground.

## 6. Movement and dressing (Phase 3)
- Texture scrolling, client side, a few frames' work per visible ravine; the method is chosen after a measured prototype (candidates: scrolled UVs, or swapping a few pre-built frames at a low rate). No simulation.
- Foam strips at the fall's foot and pool edge; light mist (cards or a small emitter, whichever measures cheaper); rock dressing, boulders, ferns and trees on the ravine's flanks and over the stream's start. Parts beyond about 500 studs hidden by the existing scenery distance rule.
- Budget *provisional*: about 200 parts and 25,000 triangles per ravine; set from a measurement of the heaviest stretch.

## 7. Integration (Phase 4)
Planner, carve and models joined; multi-seed verification; chunk loading, origin rebasing and performance.

## 8. Flag and rollback
`GameConfig.Ravines.Enabled = false` and a Workspace attribute `Ravines` = "On" or "Off" for testing; needs `Compositions` On. Rollback tag `pre-v005-i2` before the first implementation commit. Scenery only.

## 9. Phases and gates
| Phase | Content | Done when | Matt |
| --- | --- | --- | --- |
| 1 | Deterministic placement eligibility and the ravine terrain geometry (dry gully, banks, pool bed; no water, no dressing) | Section 4 checks pass on 5 seeds by 200 chunks; a 100-seed planner run shows the spacing histogram (none under 2,500), skipped sites and no duplicates, and the same plan with different chunk orders | Visual review of dry ravines; approve before 2 |
| 2 | Connected source stream, fall, pool and outflow mesh, culvert rule | Connected-ribbon checks (continuous downhill, hidden ends, no water in reachable ground); rebase and cleanup checks | Visual review; approve before 3 |
| 3 | Water texture movement, foam, mist, rock dressing and vegetation | Frame time and part counts within budget | Visual review and playtest; approve before 4 |
| 4 | Procedural integration, multi-seed verification, chunk loading, rebasing, performance | The technical acceptance checklist as for I1 (automated, desktop harness, manual real physics, mobile kept separate) | Playtest; peer review; merge approval |

**Gate before Phase 1:** V005-I1 technical acceptance cleared (see the repo's `docs/v005/V005-I1_ACCEPTANCE.md`), peer review done, and Matt's authorization. Phase 1 uses a new branch from the accepted baseline and carries no unresolved I1 dependency. Isolated preparation (specs, analysis scripts, no visible change) may proceed earlier, on separate branches, without touching the systems Codex is investigating.

## 10. Testing (every phase)
Automated specs for eligibility, spacing, determinism and carve invariants (extending Stretches and Footprint); geometry audits as for I1; the 100-seed planner analysis; Studio runs at the legitimate speed range (cap 125 studs/s, server tolerance about 164); desktop harness, manual real-physics and mobile results reported separately.

## 11. Dependencies and risks
- V005-I1 technical acceptance and peer review (gate above); the frame hitch is with Codex and is not touched here.
- The terrain carve touches the generator Codex corrected: changes stay inside the new flag-gated carve, covered by the unchanged-output check; Codex reviews them.
- Texture scrolling on in-memory meshes is unproven; Phase 3 starts with a prototype and reports before committing to a method.
- The R4 waterfall meshes and mesh water are untested in the game.
- Suitable Mountainside hillsides may be rarer than the 3,000 to 5,000 target in some seeds; the planner reports skips so the rules can be tuned.
- Keeping all water outside reachable ground may exclude hillsides next to a steep road edge; those sites are skipped.
- A hidden start for the upstream stream relies on a landform or screen in the generated gully; Phase 1 geometry must leave room for it.

## 12. Open questions
None blocking. Phase 1 measurements will fix the *provisional* values (carve margin, lateral slope limit, upstream length, fall height).
