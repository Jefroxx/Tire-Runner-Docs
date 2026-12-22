---
title: "V005-I2 Waterfall and Ravine Proposal"
type: system
project: "Tire Runner"
status: proposal
tags: [tire-runner, v005, proposal]
last_updated: 2026-12-22
verified: false
---
# V005-I2 procedural waterfall and ravine: proposal

**Status: proposal for Matt's approval. Nothing is built.** Written by Claude, 2026-12-22. Builds on the combined V005-I1 build (a2ff034), so it should start only after that build has passed peer review and technical acceptance. Numbers marked *provisional* are my starting points, not decisions. Sources: [[V005-I1 Specification]] (sections 3 and 4), D-008 in [[Development Decisions]], and the V005-B-R2 integration plan (composition D) and R4 prototype in `Tire Runner Reviews`.

## 1. What it is
A ravine composition (D): two rock walls beside the road, a waterfall falling through a notch in one wall, a pool and a short stream (about 25 studs) that ends at a culvert under the road. Scenery only: nothing collides, scores or damages. Water is stylized mesh (A), decided in D-008 update 2. Terrain water is not used and origin rebasing is not touched.

## 2. Where it appears (planner)
I1 already has a Ravine entry, **off**: affinity Mountainside only, length 350 to 400, weight 25, needs a hill at least 30 studs higher within 40 studs. I2 keeps those and adds:
- straight road or a gentle bend (radius 325 or more), as for the cutting; never on a parted road, within 300 studs of a parting or a turn of radius 150 or less, or in framing spans (the I1 rules);
- ground across the corridor level within 3 studs (R2 plan), so the walls sit level;
- *provisional:* at least 1,200 studs from another ravine; none in the first 1,000 studs. Weights stay provisional.
Heights come from the pure terrain functions, never raycasts (chunks ahead have no parts yet).

## 3. The one generator change
The I1 specification keeps the waterfall off until "the generator change that carves its hillside is approved". The proposal:
- Carve the **scenery terrain mesh only** (the visible strips), in a bounded area: a notch in the hillside beside the road and a stream bed lowered by at most *provisional* 6 studs over 60 studs.
- **Never** change the road, the collision floor (GroundColliders) or ground detection, so driving and the ground raycast are unaffected.
- Deterministic from seed and distance; Off gives byte-identical output to today (the same unchanged-output check as I1, rule 18).
This changes terrain output where a ravine lands, so it needs Matt's explicit approval.

## 4. Pieces and water
- Walls: the existing cliff modules, with a wider gap for the notch. Ravine terrace piece (`terrain_ravine_terrace_v002`) and the R4 waterfall prototype meshes, which are visually approved as a prototype only; their real meshes are untested in the game.
- Water: mesh sheets for fall, pool and stream, `CanCollide`, `CanTouch` and `CanQuery` off, so ground riding and impacts ignore them. They are ordinary chunk parts: they rebase and clean up with the chunk.
- Motion: **decision needed** (section 7).
- Budget *provisional*: about 150 parts and 20,000 triangles per ravine; parts further than about 500 studs hidden by the same distance rule as other scenery. Measure on the heaviest stretch, as I1 row 17 requires.

## 5. Flags and rollback
Workspace attribute `Ravines` = "On" or "Off", default Off; requires `Compositions` On; rollback tag `pre-v005-i2`. With Off, output is unchanged.

## 6. Phases (one at a time; Matt tests before the next)
| Phase | What | Test before moving on |
| --- | --- | --- |
| I2-1 | Planner eligibility and the terrain carve, no water, a plain notch | Specs; Off unchanged; 5 seeds by 200 chunks; Matt looks at the notch |
| I2-2 | Walls, terrace and culvert with dry stream | Placement checks as for I1; Matt visual review |
| I2-3 | Mesh waterfall, pool and stream | Rebase, cleanup and ground-ray checks; frame time on the heaviest stretch; Matt playtest |
| I2-4 | Review package, peer review, technical acceptance | Constrained hardware and phone |

## 7. Decisions needed from Matt
1. Approve the scenery-mesh carve in section 3 (or choose a version with no carve: ravine only where the hillside already has a notch, which will be rare).
2. Water motion: static mesh, or a simple client-side texture scroll (my suggestion, cheap), or none first.
3. Ravine frequency (the 1,200 stud minimum is a guess).
4. Order: start only after V005-I1 combined is peer reviewed and merged, or earlier on top of the draft branch.
5. Who reviews (TR-D-011 reviewers are still unnamed).

## 8. Blockers before I2-1 can start
- V005-I1 combined has no peer review or technical acceptance, and is not merged; its pull requests (167, 168, 169) are drafts.
- Phone and constrained-hardware performance are unmeasured, and the I1 stress run showed late terrain and brief offsets during origin shifts. A carve adds to terrain build time.
- Real waterfall meshes untested in the game; mesh water (A) untested at run time.
- V004 itself has no peer review (TR-F-401) or playtest record (TR-T-014).
- Ravine eligibility has not been measured on real terrain (the entry is off in the planner), so how often one would land is unknown.
