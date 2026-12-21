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

**Status: awaiting approval before any visible integration.** Sources: the project lead's instructions of 2026-12-21
(the latest supersedes the original prompt's Standard Forest and Dense Forest) and the V005-B-R2 integration plan.
The original V005-I1 prompt itself has not been available to the assistant. Section 6 lists every difference found and
says which ones the lead has decided. **Nothing marked "Not reviewed" is approved.**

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

## 3. Planner as built (`GameConfig.Compositions`, `Shared.Path.Stretches`)
Cells of 900 studs counted from 500. In each cell every enabled composition tries 8 places; one legal result is picked
by weight; a cell with none stays plain. The last 150 studs of each cell are left plain.

| Composition | Route | Length | Weight | Rules |
| --- | --- | --- | --- | --- |
| Cutting (A) | road | 300 to 400 | 30 (x1.5 if straight) | bends radius 325 or more |
| CliffsideRoad (B) | road | 400 to 480 | 60 | one-way bends over half its length |
| ForestShortcut (C) | trail | 300 to 430 | 60 | 300 inside the trail's ends |
| Ravine (D), **off** | road | 350 to 400 | 25 (x1.5 if straight) | radius 325 or more; hill 30 higher within 40 studs |
| Clearing (E) | road | 250 to 300 | 30 | straight; ground within 3 studs out to 10 past the edge |

Road compositions: none on parted road; 300 studs from partings (Clearing 200) and from turns of radius 150 or less;
150 from framing spans.

**Route framing (decided).** Approach 80 to 120 before the fork (where the trail first shows past the road's edge),
entrance until the two are clear, trail dressing while apart, rejoin until the trail is inside the road's edge,
transition 30 to 60 after. Spans only; no route is created or changed.

## 4. Water (decided)
Stylized mesh water (A). Rebasing and ground detection unchanged. The waterfall stays off until the generator change
that carves its hillside is approved and the real meshes are tested in visible integration.

## 5. Forest dressing (proposal only; nothing built)
| Existing forest | What it is now | Proposed V005 dressing |
| --- | --- | --- |
| Grove | enclosed woodland, banks rising both sides | ferns, mushrooms, moss rocks, exposed roots, fallen trees |
| Glade | one side wooded, the other falls to a valley; guardrail, poles, flowers | ground surface patches, small rock groups, V005-A fences and markers |
| Mountainside | rock cutting: cliffs one side, drop the other; fewer trees | rock formations, cliff base transitions, dead trees |

The planner does not yet read which forest it is placing into, so a cliffside can fall in a Grove, and its outer side
need not be the side where the ground falls away. **Proposed, not built:** Cutting only in Mountainside, CliffsideRoad
only in Glade or Mountainside with the drop on its outer side. That would also cut cliff dominance.

## 6. Differences from the integration plan
| # | Plan | Built | Status |
| --- | --- | --- | --- |
| 1 | 600 studs between compositions | 150 end to start | Decided by you |
| 2 | first 1,000 studs plain | first 500 | Decided by you |
| 3 | one per 1,800 studs on average | soft 750 to 1,500; no cell left plain by chance | Target decided; the method is not reviewed |
| 4 | lengths 220 to 480 | 250 to 480 (Clearing minimum raised) | Range decided |
| 5 | framing 570 and 210 studs at fork and rejoin | the real parting, 80 to 120 before and 30 to 60 after | Decided by you |
| 6 | outer edge of parted routes may hold pieces | road compositions avoid parted road | Decided for the first integration |
| 7 | water not fixed | mesh (A) | Decided by you |
| 8 | flags in `GameConfig.Environment` | `GameConfig.Compositions` (that table already exists) | Not reviewed |
| 9 | the 150 gap (plan: none for framing) | road compositions also keep 150 from framing spans | Not reviewed |
| 10 | clear of tight turns stated for Cutting | 300 from tight turns for every road composition | Not reviewed |
| 11 | reject any stretch where ground beside it rises or falls over 3 studs | only Clearing is checked, to 10 studs past the edge | Not reviewed |
| 12 | Ravine needs near level ground across the corridor | R4's rule: a hill 30 higher within 40 studs | Not reviewed |
| 13 | Cliffside: clear outer side, outer forest cleared | one-way bends; drop side and clearing not modelled | Not reviewed |
| 14 | all composition flags on under the master switch | Ravine off | Not reviewed |
| 15 | context scoring, no numbers | weights, 8 tries, 1.5 straight bonus | Not reviewed |
| 16 | V005-A infrastructure uses the same planner | not planned yet | Not reviewed |
| 17 | mobile budget: at most one composition within 600 studs | not enforced; starts can be 400 apart | Not reviewed |
| 18 | workspace "Compositions = Off" override, golden test of unchanged output, tag before first merge | not done (nothing is wired into the game) | Not reviewed |

## 7. Variant D (earlier simulation, never applied)
Measured against the planner as it then stood (1,100 cells, 600 gap, start 1,000, one per 1,800): cells 750; gap 150;
first at **400**; no cell plain by chance; Clearing 250 minimum; tight-turn clearance **150**; partings clearance
**150** for all; plus a **Woodland** entry (road, weight 60, 250 to 600); waterfall off. Of these, only the gap and the
Clearing minimum are in the current planner. 400, the 150 clearances and Woodland are rejected or not approved.

## 8. Open questions
1. Approve, change or reject rows 3 and 8 to 18.
2. Cliffs: tie compositions to the forest as proposed in section 5?
3. A minimum start-to-start or the plan's 600 stud mobile budget (row 17)?
