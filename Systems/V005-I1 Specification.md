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

**Status: Step 2 approved as a foundation; quality refinement built on a development branch, off by default; awaiting
visual approval.** Code: game pull request 168 (draft), stacked on 167 and including 164.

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
900 stud cells from 500; every enabled composition tries 8 places; one legal result is picked by weight times the forest
affinity along it. In Grove, plain forest also competes (weight 12). Forest type now influences the choice and is no
longer a hard boundary; terrain, route and spacing rules remain hard. Weights are provisional.

| Composition | Affinity (Mountainside / Glade / Grove) | Length | Weight | Needs |
| --- | --- | --- | --- | --- |
| Cutting | 1 / 0.4 / 0.25 | 250 to 400 | 60 (x1.5 if straight) | radius 325 or more; neither side falls more than 45 |
| CliffsideRoad | 1 / 0.8 / 0.25 | 250 to 480 | 30 | a real drop on one side (as before); radius 200 or more |
| Clearing | 0.6 / 1 / 0.4 | 250 to 300 | 45 | one side within 3 studs to 10 past the edge; radius 325 or more |
| Ravine, **off** | 1 / - / - | 350 to 400 | 25 | hill 30 higher within 40 studs |

None on parted road; 300 studs from partings (Clearing 200), 300 from turns of radius 150 or less, 150 from framing
spans. ForestShortcut stays removed; the trail is dressed along its framing span.

## 4. Water (decided)
Stylized mesh water (A). Rebasing and ground detection unchanged. The waterfall stays off until the generator change
that carves its hillside is approved and the real meshes are tested in visible integration.

## 5. What is built
- Cutting: each side is its own run of low, tapered, stepped, tall and wide cliff modules, set back 8 to 20 studs, with
  gaps into the hillside and rubble and exposed ground at the base. Where the country falls away, that side is a low rock
  rib.
- Cliffside: unchanged (approved).
- Clearing: trees removed over a broad area or a small pocket (by terrain), a tall rock formation, grouped boulders,
  rock and gravel patches, stumps, dead trees and logs, a ragged forest edge.
- Forest dressing: deterministic groupings (fallen trees, mossy floor, eroded bank, outcrop, logging pocket, small
  opening), chosen by forest type and terrain, at most one per 100 studs a side.
- Flags: off by default; Workspace attribute `Compositions` = "On" or "Off"; rollback tag `pre-v005-i1`. Scenery only.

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

## 7. Measured and open
- 100 seeds: median start to start 1,129 (step 2: 1,971); 41% within 750 to 1,500; no gap under 150. Cliff placements
  57% (step 2: 77%); Cutting 4.3% of road, CliffsideRoad 4.5%, Clearing 5.7%.
- Why cliffs dominated: clearings were allowed in Glade only, so most clearing places were rejected for the forest type.
- Open: whether clearings read strongly enough; whether the cliff models' repeated strata are acceptable; waterfall not
  in this increment.
