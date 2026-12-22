---
title: "Asset tracker"
type: assets
project: "Tire Runner"
status: draft
tags: [project]
last_updated: 2026-12-21
verified: false
---

Assets follow an iterative loop (initial model, visual critique, revision, approval). Production is batched: all seven MVP assets are modelled and visually approved first, then integrated into Roblox in one dedicated phase once the owner authorizes it. Models live outside this repo (Blockbench sources and exports). Details: Systems/Asset Production (private vault note).

| Order | Asset | Needed for | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | TR-TIR-001 Starter tire | Player tire | Visually approved | V002 approved 2026-12-17 as the style benchmark. Not integrated, not tested. V001 kept, superseded |
| 2 | TR-BRK-002 Wooden crate | Breakable | Visually approved | V002 crate and V002 debris collection approved 2026-12-17 (V001 superseded, kept). Not integrated, not tested |
| 3 | TR-BRK-001 Traffic cone | Breakable | Visually approved | V001 intact cone and V001 bent variant approved 2026-12-17. Not integrated, not tested |
| 4 | TR-BRK-003 Wooden fence | Breakable | Visually approved | V001 fence and V001 debris collection approved 2026-12-17. Not integrated, not tested |
| 5 | TR-HAZ-001 Boulder | Hazard | Visually approved | V002 standard, jagged and rounded variants approved 2026-12-17 (cosmetic variants of one hazard; V001 superseded, kept). Not integrated, not tested |
| 6 | TR-HAZ-002 Concrete wall | Hazard | Visually approved | V001 approved 2026-12-17. Non-destructible: no debris. Not integrated, not tested |
| 7 | TR-PUP-001 Tire repair kit | Pickup | Visually approved | V002 approved 2026-12-17 (732 triangles, 3x3x2.26). V001 archived as an earlier prototype, all files kept. Not integrated, not tested. All 7 MVP categories now visually approved |

Art rule for constructed assets: bevel exposed edges, but keep structural joints flush and visually connected.

Not part of the MVP set: TR-ENV-001 Small rocks (2 pieces preserved from Boulder V001), Environment, **Visually approved** 2026-12-17 as reusable environmental assets. Not integrated.

## Environment Starter Pack (decorative, non-MVP)

| Asset | Status | Notes |
| --- | --- | --- |
| TR-ENV-002 Stylized pine trees V002 | Visually approved | Standard (14 studs, 282 triangles), tall (18, 308), wide (11, 344). Approved 2026-12-18; vegetation style benchmark. V001 kept. Scenery only: no damage, score, collision or spawn rules. Not integrated |
| TR-ENV-003 Broadleaf trees V002 | Visually approved | Standard oak (14 studs, 442 triangles), tall birch (17, 490), wide oak (12, 468). Approved 2026-12-18. V001 kept. Scenery only: no damage, score, collision or spawn rules. Not integrated |
| TR-ENV-004 Bushes V002 | Visually approved | Standard (3x2x3), wide (5x1.5x3), tall (2.5x3.5x2.5), 180 triangles each. Approved 2026-12-18. V001 kept. Scenery only: no damage, score, collision or spawn rules. Not integrated |
| TR-ENV-005 Grass V002 | Visually approved | Short (1.2x0.6x1.2, 15 triangles), standard (1.8x1.2x1.8, 24), tall (2x2x1.8, 30). Scenery only: no collision, damage, score or movement effects. Not integrated |
| TR-ENV-006 Medium rocks V001 | Visually approved | Rounded (3x1.8x2.5, 36 triangles), angular (3.5x2.5x3, 40), cluster (5x1.8x3.5, 80). Scenery only: no damage, score or collision. Not integrated |
| TR-ENV-007 Wildflowers V001 | Visually approved | White (1.5x0.8x1.5, 48 triangles), purple (1.8x1.2x1.5, 64). Scenery only: no collision, score or collection. Not integrated |

**2026-12-20, Forest Environment V001:** all 58 environment models passed Gemini visual QA (reported by the project lead) and were shown in a Studio desktop playtest using temporary in-memory models. Nothing is uploaded or published; final acceptance by Matt and Rogi is pending. This replaces the "not integrated" wording in the rows below for local testing only. The guardrail support post is an extra file, not counted in the 58.

## Roadside infrastructure (decorative, non-MVP)

| Asset | Status | Notes |
| --- | --- | --- |
| TR-INF-001 Metal guardrail V001 | Visually approved | Straight section (12 studs, 52 triangles), left and right end pieces (4 studs, 136 each), support post (3.2 tall, 80). Approved 2026-12-18. Visual only: no collision or gameplay behaviour. To check at integration: seam alignment, backface rendering, slope grounding. Not integrated |
| TR-INF-002 Roadside delineators V001 | Visually approved | Standard (0.5x1.8x0.4, 22 triangles), reflective (0.6x2.2x0.45, 36 triangles). Approved 2026-12-18. Visual only: no collision or gameplay behaviour. To check at placement: reflector orientation. Not integrated |
| TR-INF-003 Wooden utility pole V001 | Visually approved | 19 studs above ground, 154 triangles, crossarm with 4 insulators (cable points). Approved 2026-12-18. No cables, collision or gameplay behaviour; cables are a later procedural task. Not integrated |
| TR-INF-004 Road signs V001 | Visually approved | Curve warning (left, right), downhill warning, chevron (left, right); 56 triangles each, one shared texture. Approved 2026-12-18. To check at integration: directional accuracy, placement clearance. Not integrated |
| TR-INF-005 Roadside distance marker V001 | Visually approved | 1.2 x 2.5 x 0.8, 36 triangles, separate number display surface. Approved 2026-12-18. To check at integration: number readability, face orientation. No numbering or distance tracking. Not integrated |

**Roadside infrastructure is visually complete** (2026-12-18, TR-INF-001 to 005). None of it is integrated.

| Asset | Status | Notes |
| --- | --- | --- |
| TR-SCN-001 Roadside scenery V001 (7 models) | Visually approved | Bench, trash bin, wooden signpost with blank boards, shelter, log pile, small and large stumps. Approved 2026-12-18. Decorative only: no collision, destruction, damage or scoring. Not integrated |

**Roadside scenery is visually complete** (2026-12-18).

Next phase after this review: terrain and mountain assets.

## Terrain and mountains (background landscape)

| Asset | Status | Notes |
| --- | --- | --- |
| TR-TER-001 Modular cliffs V001 | Visually approved | Standard, tall, sloped and left/right transition (84 to 172 triangles). Approved 2026-12-18. Background only. To check at integration: underside concealment, slope grounding, seam tolerances. Not integrated |
| TR-TER-002 Natural rock formations V001 | Visually approved | Rocky outcrop, exposed bedrock, layered ridge (120 to 208 triangles). Approved 2026-12-18. Decoration only: no collision, surfaces or obstacle behaviour. Not integrated |
| TR-TER-003 Terrain embankments V001 | Visually approved | Grass, forest bank and rocky (96 to 160 triangles). Art prototypes: no collision, surfaces or generation changes. Approved 2026-12-18. Needs a collision or fall design before use beside the road. Not integrated |
| TR-TER-004 Rolling hills V001 | Visually approved | Gentle hill, steep hill, rolling ridge (126 to 252 triangles). Approved 2026-12-18. Midground scenery: no collision, spawn rules or terrain changes. To handle at integration: slope grounding, underside concealment. Not integrated |
| TR-MTN-001 Distant mountains V001 | Awaiting visual approval | Peak, ridge, range (144 to 302 triangles), near and far palettes. Background scenery. Technically validated, not integrated |
| TR-GND-001 Ground details V001 | Awaiting visual approval | Dirt, exposed stone and gravel patches (18 to 56 triangles). Decoration only, no gameplay surface. Technically validated, not integrated |

Environment library: 58 models, 52 visually approved, 6 awaiting review (2026-12-18). A preliminary forest biome composition study uses all 58.

Note: the IDs TR-TER-001 to 004 above also name terrain behaviours in the Content catalog. To be resolved by the owner.

Shared landscape integration requirements (cliffs, formations, embankments): slope skirt depth, underside concealment, modular snapping.

Shared landscape placement requirements (cliffs and formations): slope burial (no floating bases on a 16 degree hill) and underside concealment (no terrain exists past the ground edge).

2026-12-18: the owner reports the initial playable asset integration milestone as tested; model production has resumed. Per-asset rows below are not updated from that report.

Proposed vegetation art direction: "Chunky, angular foliage with moderate color contrast, irregular natural silhouettes and lightweight geometry."

Roblox integration is **temporarily postponed** (owner, 2026-12-18); the approved models and import package are kept.

Status: Not started, In production, Awaiting visual approval, Revision required, Visually approved, Integrated, Tested or Completed. Completed means integrated in Roblox and tested; visual approval alone is not completion.

**2026-12-18:** integration is authorized again. Game code for the model swap, debris and roadside forest is written and untested in Studio. No asset is imported, uploaded, integrated or validated yet.

## Roblox integration tracker (actual progress, updated 2026-12-17)

Phase I1 is the pilot import of the Starter Tire V002 (see Systems/Pilot Import I1 - Starter Tire). **Prepared, not performed**: no asset has been imported or published. The other assets are in Phase I2, which starts only after the owner confirms the pilot.

| Asset | Export validated | Imported | Published | Texture verified | Integration | Gameplay tested |
| --- | --- | --- | --- | --- | --- | --- |
| TR-TIR-001 Starter tire V002 (pilot, Phase I1) | Done | Pending (owner) | Pending (owner) | Pending | Pending | Not done |
| TR-BRK-001 Traffic cone V001 (+ bent) | Done | Not started | Not started | Not started | Not started | Not done |
| TR-BRK-002 Wooden crate V002 (+ debris) | Done | Not started | Not started | Not started | Not started | Not done |
| TR-BRK-003 Wooden fence V001 (+ debris) | Done | Not started | Not started | Not started | Not started | Not done |
| TR-HAZ-001 Boulder V002 (3 variants) | Done | Not started | Not started | Not started | Not started | Not done |
| TR-HAZ-002 Concrete wall V001 | Done | Not started | Not started | Not started | Not started | Not done |
| TR-PUP-001 Tire repair kit V002 | Done | Not started | Not started | Not started | Not started | Not done |
| TR-ENV-001 Small rocks V001 (non-MVP) | Done | Not started | Not started | Not started | Not started | Not done |

## V005-A roadside infrastructure (decorative, non-MVP)

| Asset | Status | Notes |
| --- | --- | --- |
| TR-F-113 V005-A collection (100 models and revision round) | **Visually approved** 2026-12-21 (9.0/10) | Warning, chevron, junction and trail signs, markers, concrete and timber retaining walls, drainage and culverts, utility poles, fences. Shortcut marker option B preferred. Reuses the TR-INF downhill sign, triple chevrons, delineators, distance marker and crossarm pole |

Asset production only: **not integrated, not uploaded, no runtime validation** (TR-F-406). Pull request: Tire-Runner-Assets 2.

## V005-B natural environment (decorative, non-MVP)

| Asset | Status | Notes |
| --- | --- | --- |
| TR-F-114 V005-B collection (108 models) | **Visually approved 2026-12-21** | 12 cliffs (connect to TR-TER-001), 12 rock formations, 12 fallen trees, 9 roots, 23 ground cover, 10 dead trees, 21 water features, 9 surface tiles. Not integrated, not uploaded, not tested in Studio. No water or surface gameplay |
| TR-F-114 V005-B-R1 refinement (62 models, suffix _v002, incl. ravine terrace) | **Visually approved 2026-12-21** | B3 and B6 approved unchanged; B1, B2, B5 minor revisions, B4, B7 revisions, B8 conditional approval handled. Review packages: local review package V005-B-R1 and V005-B-R2. Committed with R4 preview code on assets branch assets/v005b-natural-environment (not pushed). Not integrated, not uploaded |
| TR-F-114 V005-B-R3 waterfall landform (Environment D) | **Not approved** | Superseded by V005-B-R4 |
| TR-F-114 V005-B-R4 natural waterfall prototype | **Visually approved as a prototype** 2026-12-21 | Water C selected, A fallback. Carved terrain and water built in code in the preview place; preview placement bug fixed. Review package: local review package V005-B-R4 Not integrated, not uploaded |
