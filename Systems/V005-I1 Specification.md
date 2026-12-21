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

**Status: Step 2 built on a development branch, off by default; awaiting visual approval.** Step 1's section 6 rows were
decided by the project lead on 2026-12-21 (section 6). Code: game pull request 168, stacked on 167 and including 164.

## 1. Purpose and fixed rules
- Approved V005-A and V005-B assets as distinct stretches beside the road, deterministic, behind flags (all off).
- **Grove, Glade and Mountainside stay the forest generator.** No Woodland, Standard or Dense Forest category is added.
  New assets improve their dressing; special compositions complement them.
- No change to gameplay, routes, merge ramps, encounter rules, ground detection or origin rebasing.
- Decoration only, never on a drivable width; same seed, same result, in any build order; no sequential planning
  from the start of a run.

## 2. Spacing (decided)
Lengths 250 to 600. At least 150 plain studs end to start. Start to start 750 to 1,500 is a **soft** target with no
hard maximum. Nothing in the first 500 studs. Where terrain is unsuitable, longer gaps are accepted.

## 3. Planner as built (`GameConfig.Compositions`)
900 stud cells from 500; every enabled composition tries 8 places; a try is trimmed to the forest it may stand in; one
legal result is picked by weight. Weights and attempts are provisional.

| Composition | Forest | Length | Weight | Needs |
| --- | --- | --- | --- | --- |
| Cutting | Mountainside | 250 to 400 | 30 (x1.5 if straight) | bends radius 325 or more |
| CliffsideRoad | Glade, Mountainside | 250 to 480 | 30 | one side at least 15 below the edge 36 out and 30 below 80 out, nothing rising between; other side holds a wall; radius 200 or more |
| Clearing | Glade | 250 to 300 | 60 | one side within 3 studs to 10 past the edge; radius 325 or more |
| Ravine, **off** | Mountainside | 350 to 400 | 25 | hill 30 higher within 40 studs |

None on parted road; 300 studs from partings (Clearing 200), 300 from turns of radius 150 or less, 150 from framing spans.
Grove has no composition: it keeps its enclosed woodland. ForestShortcut is removed; the trail is dressed along its
framing span, whatever its length. Route framing: approach 80 to 120 before the fork, transition 30 to 60 after.

## 4. Water (decided)
Stylized mesh water (A). Rebasing and ground detection unchanged. The waterfall stays off until the generator change
that carves its hillside is approved and the real meshes are tested in visible integration.

## 5. What is built
- Walls: V005-B-R1 cliff faces, low faces in the 70 stud ramps, end tapers, base transition, V005-A drain; the country
  behind rises to meet them. Cutting has walls both sides and a falling-rock sign 60 studs before.
- Cliffside: wall uphill, steeper drop with no tall trees and a guardrail downhill, a few outcrops.
- Clearing: level pocket with no trees: rock groups, gravel and bare-rock patches, wooden markers.
- Dressing: Grove ferns, mushrooms, moss rocks, roots, fallen trees; Glade surface patches, rocks, ferns; Mountainside
  rockforms and dead trees; along the trail in a framing span, ferns, roots, mushrooms and moss rocks.
- Flags: off by default; Workspace attribute `Compositions` = "On" (preview) or "Off" (master override); rollback tag
  `pre-v005-i1`. Scenery only: nothing collides or is read by gameplay.

## 6. Section 6 decisions (2026-12-21)
| Rows | Decision |
| --- | --- |
| 1, 2, 4, 5, 6, 7 | decided earlier (spacing, start, lengths, framing, split roads, mesh water) |
| 3, 8, 9, 11, 14 | approved |
| 10 | approved initially; revisit if it limits the look |
| 12 | approved as eligibility only, not proof a waterfall fits |
| 13 | revised: real downhill side, slope and visibility (built) |
| 15 | approved as provisional |
| 16 | required, progressive: guardrail, drain, falling-rock sign, wooden marker so far |
| 17 | revised: no spacing rule for performance; measure and test the heaviest stretch |
| 18 | required: override, unchanged-output check, rollback tag (built) |

## 7. Open
1. Frequency: forest context halved placements (median start to start 1,971; 67% of cells plain). Accept, or let a
   composition cross a forest boundary?
2. Cliffs are still 77% of placements (8% of road, was 30%; cliff-looking road 24%, was 38%).
3. Dressing density and the clearing's strength, after the visual review.
4. Waterfall: not in this increment.
