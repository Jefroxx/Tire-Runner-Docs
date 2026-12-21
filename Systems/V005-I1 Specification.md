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

**Status: step 1 conditionally approved. The differences listed below are NOT approved.**

**Source note.** The project lead's original V005-I1 prompt has **not been available** to the assistant (not in this
vault, the review folders or the session records). This is the complete specification *as the assistant holds it*:
the project lead's written instructions of 2026-12-21 (three messages) and the V005-B-R2 integration plan. The lead
has mentioned Standard Forest and Dense Forest, which neither source defines. When the original is supplied it takes
precedence.

## 1. Purpose
Place the approved V005-A and V005-B assets as distinct stretches of the same forest, beside the road, chosen
deterministically, behind feature flags.

## 2. Rules that hold throughout
- All flags off by default. No visible integration, merge, publish or upload without approval.
- No change to gameplay, handling, scoring, wear, collision, route mechanics or origin rebasing.
- The environment system never creates routes or shortcuts; the road generator owns them.
- Decoration only: never on a drivable width; camera clearance preserved; no hazard meaning.
- Same seed, same result, in any build order; memory bounded; pieces removed with their chunk.
- The rest of the forest (Grove, Glade, Mountainside, from the existing biome system) stays as it is underneath.

## 3. Step 1 (authorized and built)
Planner, deterministic selection, suitability checks, flags and config, automated tests, chunk and rebasing
investigation, route framing spans. Later: template registration, module placement (needs `Shared.Path.Footprint`,
game PR 164), compositions, water, mobile pass, each tested in Studio before the next.

## 4. Planner as built (`GameConfig.Compositions`, `Shared.Path.Stretches`)
One cell every 1,100 studs; a cell is left plain with chance 39% (aim: one per 1,800); otherwise each enabled
composition tries 8 places and one legal result is picked by weight. Nothing before 1,000; 300 studs of margin at
each cell end, so at least 600 between compositions.

| Composition | Route | Length | Weight | Rules |
| --- | --- | --- | --- | --- |
| Cutting (A) | road | 300 to 400 | 30 (x1.5 if straight) | bends radius 325 or more |
| CliffsideRoad (B) | road | 400 to 480 | 60 | one-way bends over half its length |
| ForestShortcut (C) | trail | 300 to 430 | 60 | 300 inside the trail's ends |
| Ravine (D), **off** | road | 350 to 400 | 25 (x1.5 if straight) | radius 325 or more; hill 30 higher within 40 studs |
| Clearing (E) | road | 220 to 300 | 30 | straight; ground within 3 studs out to 10 past the edge |

Road compositions: 300 studs from partings (Clearing 200) and from turns of radius 150 or less, and never over a
framing span.

### Route framing (F), from the lead's proposal
| Part | From | To |
| --- | --- | --- |
| Approach dressing | 80 to 120 before the fork | fork (trail first shows past the road's edge) |
| Entrance | fork | the two are clear of each other |
| Trail dressing | along the existing trail | they touch again |
| Rejoin | touch | merge (trail back inside the road's edge) |
| Transition | merge | 30 to 60 after |

Spans only; pieces and their clearance checks come with module placement. ForestShortcut sits inside the trail part.
No minimum gap is enforced between a framing span and a neighbouring composition.

## 5. Water
**A, stylized mesh water** (lead's decision, 2026-12-21). Waterfall stays terrain-aware and visually consistent with
R4; its real meshes are tested during visible integration. Rebasing is not changed. The R4 carve needs the generator
to know it before building ground and trees: that generator change is not approved. Waterfall stays off until then.

## 6. Differences from the integration plan (NOT approved)
| Plan | Built | Why |
| --- | --- | --- |
| flags in `GameConfig.Environment` | `GameConfig.Compositions` | the Environment table already exists (shared interface) |
| 900 stud cells | 1,100 | 900 cannot hold 480 studs plus a 600 gap |
| outer edge of parted routes may hold pieces | road compositions avoid parted road | simpler and safe; costs much of the road |
| one composition per 1,800 studs | one per 3,151 placed | suitability rejects most places |
| framing 570 and 210 studs at fork and rejoin | the whole parting, per the lead's proposal (mean 1,886) | lead's proposal replaces it |
| level ground over the footprint | Clearing checks 10 studs past the edge | the V004 forest drops away beside the road |
| water not fixed | mesh (A) | hybrid failed the compatibility probe |

## 7. Frequency targets proposed by the lead (provisional, not applied)
Start to start 750 to 1,500; length 250 to 600; ordinary gap at least 150; waterfalls rare.
- Length and gap: compatible (Clearing's minimum rises from 220 to 250).
- Spacing: needs cells near 750 and no plain-by-chance. Even then p10 is about 620 and p90 1,500 to 2,200.
- Holding 750 to 1,500 as a **hard** limit is not possible with independent cells while road compositions avoid the
  parted 32% of the road. It needs sequential planning from the start of the run (still deterministic, an
  architecture change) and compositions allowed beside parted routes.
- First placement near 400 conflicts with "nothing before 1,000" (plan); the road opens with 700 straight studs.
- Waterfall on today gives about one per 70,000 studs.

## 8. Open questions for the lead
1. The original prompt: what are Standard Forest and Dense Forest (new planner entries, or the existing Grove)?
2. Which spacing variant, if any; may compositions start before 1,000?
3. Accept cliffs at about 34% of placements (with a Woodland entry) or set a limit?
4. A minimum gap between framing and compositions?
