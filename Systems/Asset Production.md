---
title: "Asset Production"
type: system
project: "Tire Runner"
status: active
tags: [project, assets, blockbench]
last_updated: 2026-12-21
verified: false
---
# Asset production (Blockbench to Roblox)

A separate workstream from gameplay. It does not edit the game repo until the batch integration phase below, which needs the owner's explicit go-ahead. Roles unchanged: ChatGPT designs, Claude develops.

**Asset folder (binaries live here, not in this vault):** `C:\Users\matto\Documents\Tire Runner Assets` (README.md, registry.json inside).

## Integration postponed; Environment Starter Pack (2026-12-18)
Owner decision: Roblox asset integration is **temporarily postponed**, including the prepared pilot (Phase I1). Blockbench production continues. All approved MVP models, ImportPackage/ and PilotKit/ are preserved (file hashes checked unchanged). No imports or publishing.

**TR-ENV-002 Stylized Pine Tree Collection V001** (awaiting visual approval). Decorative only: no gameplay damage, scoring, collision or spawning rules.
| Variant | Height | Footprint (x by z) | Triangles |
|---|---|---|---|
| A standard | 14 | 8.4 x 8.0 | 254 |
| B tall | 18 | 6.0 x 6.0 | 284 |
| C wide | 11 | 9.8 x 11.0 | 296 |
- One mesh per tree: a 6-sided tapered trunk and jagged foliage skirts, each overlapping the trunk. Pivot at the centre of the trunk base, Y up, 1 unit = 1 stud.
- Palette Textures/tree_palette_v001.png (shared): bark, a dark underside, and a different green for each variant.
- Files: Environment/tree_pine_*_v001.bbmodel, Exports/Environment (FBX from Blockbench at scale 100, GLB, OBJ), Previews/tree_pine_*.
- Generator Tools/build-tree-pine-v001.mjs, verifier Tools/verify-tree-pine.mjs (43 of 43).
- Limitations: previews use the script renderer, not Roblox lighting; skirt tips are thin and may shimmer far away; the wide pine's footprint is nearly as broad as it is tall; not imported or tested in Studio.
- Broadleaf trees are not started.

### Pine trees V002 (2026-12-18, awaiting visual approval)
Owner review of V001: silhouettes, colours, trunks, proportions and scale accepted; minor refinements asked for. V002 uses the same seeds, so the irregular shapes carry over.
- Long branch tips (the longest 45%) pulled in 13%; slightly fuller layers; flat blunt ends on the two lowest skirts of A and B and the three main skirts of C.
- Green contrast reduced within each variant; each variant now has its own underside tone. Bark unchanged. Palette Textures/tree_palette_v002.png.
- Unchanged: heights, trunks, stubs, pivots, one mesh per tree.
- Sizes (x by y by z) and triangles: A 7.7 x 14 x 7.9, 282; B 5.5 x 18 x 5.5, 308; C 9.7 x 11 x 9.5, 344. Spread is up to 8% narrower on A and B and up to 14% on C (depth).
- Files: tree_pine_*_v002 in Environment, Exports/Environment and Previews; V001-vs-V002 sheet tree_pine_v001_vs_v002.png. Generator Tools/build-tree-pine-v002.mjs, verifier Tools/verify-tree-pine.mjs v002 (49 of 49). V001 unchanged.
- **V002 visually approved by the owner 2026-12-18** (all three variants). Pine V002 is the vegetation style benchmark. Integration and testing pending.

### Broadleaf trees V001, TR-ENV-003 (2026-12-18, awaiting visual approval)
Decorative only. Standard oak 11.6 x 14 x 9.1 (406 triangles), tall birch 7.3 x 17 x 5.5 (478), wide oak 15.6 x 12 x 9.7 (432).
- One mesh per tree: tapered trunk and branches plus six lumpy foliage clusters each; every cluster has wood reaching into it (checked). Pivot at the ground centre.
- Palette Textures/vegetation_palette_v001.png: bark and olive swatches identical to the pine palette; warmer medium green for the oak, light green and off-white bark for the birch.
- Generator Tools/build-tree-broadleaf-v001.mjs, verifier Tools/verify-tree-broadleaf.mjs (49 of 49). Previews tree_broadleaf_v001_*, tree_*_v001_* and vegetation_mixed_forest_v001.png.
- **Blockbench limitation:** faces with more than 4 corners are drawn wrongly in its viewport. New models use triangles and quads. Older approved models keep such faces; their FBX exports were checked polygon by polygon and are correct.
- GitHub task: TR-F-112, issue 126 in Tire-Runner-Game (created 2026-12-18).

### Broadleaf trees V002 (2026-12-18, awaiting visual approval)
Owner review of V001: silhouettes, proportions, colours and branching accepted; minor refinements asked for.
- Canopy clusters pulled toward the centre, enlarged and given bumps and dents, plus one extra cluster on each oak; every cluster interpenetrates the rest (checked).
- Shaded greens lightened. Birch: 16 short charcoal marks on single facets, all six sides, replace the brown bands.
- Branch bases buried in their parent and ends hidden in foliage or another limb (checked); the wide oak's exposed trunk stub is gone.
- Sizes and triangles: standard 11.5 x 14 x 8.6, 442; birch 6.8 x 17 x 5.8, 490; wide 14.6 x 12 x 9.2, 468.
- Palette Textures/vegetation_palette_v002.png. Generator Tools/build-tree-broadleaf-v002.mjs, verifier Tools/verify-tree-broadleaf.mjs v002 (62 of 62). V001 files unchanged.
- **V002 visually approved by the owner 2026-12-18.** Pine V002 and Broadleaf V002 are the vegetation benchmarks.

### Bushes V001, TR-ENV-004 (2026-12-18, awaiting visual approval)
Decorative only. Standard 3 x 2 x 3 (168 triangles), wide 5 x 1.5 x 3 (156), tall 2.5 x 3.5 x 2.5 (162).
- Leafy tufts built like the pine layers with the points turned up, leaning out from the centre; the tall one has three short stems. Plain lumpy clusters were tried first and dropped because they read as green boulders.
- One mesh each, pivot at the ground centre. Palette: vegetation_palette_v002.png unchanged.
- Generator Tools/build-bush-v001.mjs, verifier Tools/verify-bush.mjs (49 of 49). Previews bush_*_v001_*, bush_v001_* and vegetation_mixed_forest_v003.png.
- V001 reviewed by the owner: scale, colour and placement good; foliage too angular.

### Bushes V002 (2026-12-18, awaiting visual approval)
- Heavily overlapping rounded masses (one 36-triangle core plus 24-triangle satellites on standard and wide) replace the pointed tufts. Share of vertices sharper than 180 degrees went from 3 to 16% to 0 (checked).
- Tall: full base, two offset upper masses, two short stems mostly hidden.
- Sizes, pivots and palette unchanged; 180 triangles each, the top of the budget.
- Generator Tools/build-bush-v002.mjs, verifier Tools/verify-bush.mjs v002 (52 of 52). Previews bush_*_v002_*, bush_v001_vs_v002.png and vegetation_mixed_forest_v004.png. V001 unchanged.
- **V002 visually approved by the owner 2026-12-18.** No V003.
- Independent QA (2026-12-18): ChatGPT and Gemini agree standard and wide are ready. Gemini gave 8/10, MINOR REVISION: check or trim the tall bush, and fix grounding in the comparison sheets.
- Follow-up inspection: the tall bush has a shelf under its top mass (about 0.44 studs; standard and wide 0.00 to 0.06). Small moves only reduce it to about 0.23, so V002 stays and there is no V003. Recommendation: finalize V002.
- Grounding: all three have their lowest point and pivot at y = 0. The uneven sheet was the preview (camera turned around the row, no ground). Corrected sheets: bush_v002_comparison_grounded.png and bush_v002_scale_with_tire_grounded.png (Tools/build-bush-grounded-previews.mjs). Undersides are pointed, so only a few tips touch: at placement, standard can be sunk about 0.2 studs and wide about 0.1.
- Visual approval is not technical validation: verify-bush.mjs checks the files only (52 of 52); nothing is tested in Studio.

### Grass V001, TR-ENV-005 (2026-12-18, awaiting visual approval)
Decorative only. Short 1.2 x 0.6 x 1.2 (15 triangles), standard 1.8 x 1.2 x 1.8 (24), tall 2 x 2 x 1.8 (30).
- Broad three-sided blades with no base face, a few bent; visible from any side without double-sided rendering. One mesh each, pivot at the ground centre.
- Palette Textures/grass_palette_v001.png: a four-step ramp, dark at the base and light at the tip, through per-corner UVs. The vegetation darks looked near black on thin blades, so the ramp has its own greens.
- Generator Tools/build-grass-v001.mjs, verifier Tools/verify-grass.mjs (40 of 40). Previews grass_*_v001_*, grass_v001_* and vegetation_mixed_forest_v005.png.
- Not tested in Studio: the ramp relies on UVs within one mesh, and repeated placement performance is unmeasured.
- Medium rocks are not started.

### Grass V002 (2026-12-18, visually approved)
- **Finalized by the owner 2026-12-18** after Gemini (APPROVE) and ChatGPT agreed. No V003.
- Gemini reviewed V001: 7.3/10, MINOR REVISION.
- Banding: the four colour blocks became a 32-step ramp in the same 32x32 size (grass_palette_v002.png). Root colour lightened from #457d2c to #528c34.
- Sawtooth: caused by the V001 preview method, not the model or its UVs. The V002 previews cut faces along the texel borders.
- Short: blade bases pulled towards the middle; coverage of the central area seen from above went from about 73% to 84%. Standard and Tall geometry unchanged; Tall's centre was inspected and left as is.
- Grounding: bases are at y = 0; the comparison and scale images now use a ground slab with the camera facing the row.
- verify-grass.mjs v002 (43 of 43). Images in Previews/Final/Environment/Grass/ (8). V001 unchanged. Nothing tested in Studio.

### Medium rocks V001, TR-ENV-006 (2026-12-18, visually approved)
- **Finalized by the owner 2026-12-18.** Gemini 8.6/10 APPROVE with no required revisions; ChatGPT agrees. No V002.
Decorative only. Rounded 3 x 1.8 x 2.5 (36 triangles), angular 3.5 x 2.5 x 3 (40), cluster 5 x 1.8 x 3.5 (80, three stones).
- Convex stones cut by seeded planes (the boulder method), with cuts under the sides so they do not read as blocks. Light tones of stone_palette_v002.png only, and low profiles, to stay distinct from the hazard boulders. No moss.
- Generator Tools/build-rock-medium-v001.mjs, verifier Tools/verify-rock-medium.mjs (45 of 45). Images in Previews/Final/Environment/Medium-Rocks/ (10, extras in Additional/).
- Not tested in Studio.

### Wildflowers V001, TR-ENV-007 (2026-12-18, visually approved)
- **Finalized by the owner 2026-12-18.** Gemini 8.5/10 APPROVE with no required revisions; ChatGPT agrees. No V002.
- **Environment Starter Pack visually complete** (19 decorative models). Not integrated or tested.
- To test in engine: stem aliasing, and thin petals flickering, vanishing at distance or reading flat from the side.
Decorative only; the last two assets of the Environment Starter Pack. White 1.5 x 0.8 x 1.5 (48 triangles, 3 flowers), purple 1.8 x 1.2 x 1.5 (64, 4 flowers).
- Five angular petals with a front and back face, a flat yellow centre, 3-sided stems and broad two-sided leaves. Both sit at the top of their triangle budgets.
- New Textures/flower_palette_v001.png: no approved palette had white or purple. Greens copied from the grass ramp.
- Generator Tools/build-wildflower-v001.mjs, verifier Tools/verify-wildflower.mjs (24 of 24). 10 images in Previews/Final/Environment/Wildflowers/.
- Not tested in Studio.

### Downhill Forest mockup V001 (2026-12-18, awaiting ChatGPT and Gemini review)
- Composition exercise with all 19 decorative models plus approved obstacles, breakables, repair kit and Starter Tire, on the game's road, slope and camera values. Sparse, moderate and dense versions; moderate suggested.
- Files in Tire Runner Assets: Mockups/downhill_forest_v001/ (placements and notes), 10 images in Previews/Awaiting-Approval/Mockups/Downhill-Forest/.
- Proposals: scenery ground past the track edge; rules for where tall decoration may go on the drivable shoulder; keep grey rocks away from boulders; performance test.
- Roadside Prop Collection waits for this review.

### Metal Guardrail Collection V001, TR-INF-001 (2026-12-18, visually approved)
- **V001 approved by the owner 2026-12-18** (Gemini QA 8.8/10, no revisions; ChatGPT recommended approval). No V002.
- **Future integration checks:** modular seam alignment, backface rendering, slope grounding.
- Owner asked for roadside infrastructure, starting with the guardrail only. Wait for visual QA before any more.
- Modules: straight (12 studs), end right and end left (4 studs, turned down to the ground), support post. 52 / 136 / 136 / 80 triangles.
- Run along X, road side +Z, every pivot at ground level on a connector. All four connectors share one 14-point cross-section, at the middle of the beam depth.
- Posts every 6 studs; bend up to about 7.5 degrees per joint using straight sections.
- The end piece is a left/right pair because the corrugated beam has a front and a back.
- New Textures/guardrail_palette_v001.png (cool greys). Generator Tools/build-guardrail-v001.mjs, verifier Tools/verify-guardrail.mjs (40 of 40). 10 QA images in Previews/Awaiting-Approval/Infrastructure/Guardrail/.
- No collision or gameplay behaviour. Not imported into Roblox. Preview lighting is not Roblox lighting.

### Roadside Delineator Collection V001, TR-INF-002 (2026-12-18, visually approved)
- **Both V001 variants approved by the owner 2026-12-18** (Gemini QA 8.7/10, no revisions; ChatGPT recommended approval). No V002.
- **Future placement check:** reflector orientation (front +Z faces approaching traffic).
- Standard 0.5 x 1.8 x 0.4, 22 triangles: one angled cut on top (a second would break the 24-triangle budget). Reflective 0.6 x 2.2 x 0.45, 36 triangles: two chamfers and a raised amber block on the front only.
- Front +Z faces approaching traffic; pivot at the ground centre; bottom open.
- Readability at 720p with the game camera: about 28/34 pixels tall at 30 studs, 15/18 at 60, 8/9 at 120, 4/5 at 240 (standard/reflective). The amber is readable to about 60 studs.
- Palette Textures/delineator_palette_v001.png. Generator Tools/build-delineator-v001.mjs, verifier Tools/verify-delineator.mjs (24 of 24). 10 QA images.
- No collision or gameplay behaviour. Not imported into Roblox. Wait for QA before utility poles.

### Wooden Utility Pole V001, TR-INF-003 (2026-12-18, visually approved)
- **V001 approved by the owner 2026-12-18** (ChatGPT 9/10, no revisions). No V002.
- Cable points re-verified against the bbmodel, OBJ and FBX.
- **Future procedural cables:** 4 per span, joining same-numbered points; both poles face the same way; sag scales with span (preview 1.1 over 48 studs); poles stay vertical; no collision, touch or query; join across chunk boundaries and pool with the poles; never cross the road or a route at tire height.
- 19 studs above the pivot, 0.6 buried for slopes; shaft 1.2 to 0.8 diameter, 8 sides; crossarm 5 wide; 154 triangles in 9 meshes.
- Front +Z, crossarm along X, cables run along Z. Keep the pole vertical on slopes.
- Cable points (studs from the pivot): x -2.2, -1.25, 1.25, 2.2; y 18.4; z 0.5. Also in Exports/Infrastructure/utility_pole_wooden_v001.attachments.json.
- No cables in the asset. The sagging cables in the arrangement preview are preview-only.
- Palette Textures/utility_palette_v001.png. Generator Tools/build-utility-pole-v001.mjs, verifier Tools/verify-utility-pole.mjs (20 of 20).
- Not imported into Roblox. Wait for QA before road signs.

### Road Sign Collection V001, TR-INF-004 (2026-12-18, visually approved)
- **All five V001 variants approved by the owner 2026-12-18** (Gemini QA 8.8/10, no revisions; ChatGPT recommended approval). No V002.
- **Future integration checks:** directional accuracy against the generated road; placement clearance from the road, routes and safe lane.
- Five models, three designs: curve warning right and left, downhill warning, chevron right and left. 56 triangles, 4 meshes each.
- Warning signs 2.4 wide, 5.5 above ground; chevrons 3.6 wide, 4.2 above ground; 0.5 of post buried.
- One 512 x 512 atlas, Textures/sign_atlas_v001.png. Left variants mirror the UVs, not the mesh.
- At 720p with the game camera the diamond is about 39/20/10/6 pixels tall at 30/60/120/200 studs, the chevron panel 19/10/5/3. Symbols are readable to about 60 studs.
- Placement rules:
  - front (printed face) +Z towards approaching traffic; +X is the player's right
  - derive curve direction from the same path the game builds (landscape shift plus road centre); if the direction is unclear or the bend is slight, place no curve or chevron sign
  - curve warning: before the bend starts, arrow matching the coming turn
  - chevrons: on the outside of the bend, pointing the way the road goes
  - downhill: only where the road descends
  - never mirror or negative-scale a model to flip its direction; use the left or right model
  - beyond the road edge, clear of routes and the drivable safe lane; no collision assigned
- Generator Tools/build-road-signs-v001.mjs, verifier Tools/verify-road-signs.mjs (46 of 46, includes which way each arrow points). 10 QA images.
- Not imported into Roblox. Wait for QA before kilometer markers.

### Roadside Distance Marker V001, TR-INF-005 (2026-12-18, visually approved)
- **V001 approved by the owner 2026-12-18** (Gemini QA 8.8/10; ChatGPT recommended approval). No V002.
- **Future integration checks:** number readability; face orientation.
- **Roadside Infrastructure (TR-INF-001 to 005) is visually complete.**
- 1.2 wide, 2.5 above ground, 0.8 deep, 0.4 buried; 36 triangles in two meshes (Body, Display).
- Display surface: 0.9 x 0.6, centre (0, 1.8, 0.4), faces +Z, UVs 0..1. Number textures are 192 x 128; up to 4 digits. Blank plus samples 1, 25, 140, 1000.
- To change a number, swap the Display texture (or put a SurfaceGui on it). No number is modelled, and no numbering or distance tracking exists.
- Digits are about 13/7/4/2 pixels tall at 15/30/60/120 studs on a 720p screen with the game camera: readable only close up.
- Generator Tools/build-distance-marker-v001.mjs, verifier Tools/verify-distance-marker.mjs (11 of 11). 7 QA images.
- Not imported into Roblox. Wait for QA.

### Roadside Scenery Collection V001, TR-SCN-001 (2026-12-18, visually approved)
- **All seven approved by the owner 2026-12-18** (Gemini QA 8.8/10; ChatGPT recommended approval). Roadside Scenery is visually complete.
- Future integration observations (optional): bin and stumps vanish at 120 studs; signpost reads like a notice board; large stump root flares are angular.
- Bench 5 x 2.8 x 2 (212 triangles), trash bin 1.6 x 2.5 x 1.6 (120), signpost 3.5 x 4.5 x 0.8 (144), shelter 10 x 7 x 6 (316), log pile 4.5 x 2 x 3 (224), small stump 1.8 x 0.9 x 1.8 (81), large stump 3 x 1.5 x 3 (139). Sizes are above ground.
- Palette Textures/scenery_palette_v001.png, colours taken from approved palettes (only the roof is new). Signpost boards are symmetrical, with two blank 2.7 x 0.58 display meshes and their own texture.
- Decorative only. Generator Tools/build-scenery-v001.mjs, verifier Tools/verify-scenery.mjs (57 of 57). 9 primary QA images plus 7 single heroes.
- Not imported into Roblox. Stop for QA; next phase is terrain and mountains.

### Modular Cliff Collection V001, TR-TER-001 (2026-12-18, visually approved)
- **All five modules approved by the owner 2026-12-18** (Gemini QA 8.5/10; ChatGPT recommended approval). No V002.
- **Future integration checks:** underside concealment, slope grounding, seam tolerances.
- Standard 24 x 18 x 12 (136 triangles), tall 24 x 32 x 16 (172), sloped 24 x 18 x 20 (126), transition right and left 12 x 18 x 12 (84). Depth is the rock behind the face line; an 8 stud skirt is buried.
- Sized against the game: road 70 wide, ground 100 to 180, chunks 250, hill 8 to 16 degrees, camera 13 up and 28 behind.
- Connection rules:
  - pivot: ground level, middle of the width, on the face line (z 0); front +Z faces the road; run along X
  - connectors (-width/2, 0, 0) and (+width/2, 0, 0); every joining end has one identical seam profile up to 18 studs, strata at 6 and 12
  - straight runs: pitch = module width. bends: 1 stud overlap per joint
  - transition_right ends a run towards local +X, transition_left towards -X
- Placement constraints:
  - face line at least 8 studs past the ground edge (groundHalf), following width changes and the landscape shift: the shoulders are drivable and no collision is assigned
  - there is no ground past the edge in the game: a backdrop is needed under the cliffs, or their bases hang over the drop
  - keep modules upright; pivot height = ground height at the module's middle. Neighbours step 4.2 studs on a 10 degree hill and 6.9 on 16; the 8 stud skirt covers it
  - mix variants to hide repetition; the backs are plain and meant to be seen from the road side only
- Visibility: the shoulder forest hides part of an 18 stud cliff. Uniform scale 1.5 reads more strongly (see preview 10); not decided.
- Palette Textures/cliff_palette_v001.png (approved stone greys plus earth and moss tones). Generator Tools/build-cliffs-v001.mjs, verifier Tools/verify-cliffs.mjs (36 of 36). 10 QA images plus single heroes.
- Not imported into Roblox. Stop for ChatGPT and Gemini QA.

### Natural Rock Formation Collection V001, TR-TER-002 (2026-12-18, visually approved)
- **All three approved by the owner 2026-12-18** (Gemini 8.6/10; ChatGPT recommended approval). No V002. Names checked against the registry.
- **Shared landscape placement requirements** (TR-TER-001 and 002): slope burial and underside concealment.
- Outcrop 18 x 10 x 14 (144 triangles, 5 buried), bedrock 24 x 4 x 18 (120, 3 buried), ridge 28 x 12 x 14 (208, 5 buried). Sizes are above ground and as suggested.
- Closed, watertight solids, one mesh each, using the approved cliff palette.
- Placement:
  - pivot = ground centre of the footprint; front +Z; long axis X
  - tip the formation to the ground's slope: kept level on a 16 degree hill the uphill end is swallowed and the buried skirt shows downhill
  - keep grey rock off the drivable shoulder or well away from boulder hazards: no collision is assigned and it can read as a hazard
  - past the ground edge the game has no terrain, so a backdrop is needed under them
- Generator Tools/build-rock-formations-v001.mjs, verifier Tools/verify-rock-formations.mjs (21 of 21). 8 QA images plus single heroes.
- Not imported into Roblox. Stop for visual QA.

### Terrain Embankment Collection V001, TR-TER-003 (2026-12-18, visually approved)
- **All three approved by the owner 2026-12-18** (Gemini 8.6/10; ChatGPT recommended approval). No V002.
- **Shared landscape integration requirements** (TR-TER-001 to 003): slope skirt depth, underside concealment, modular snapping.
- Grass 32 x 8 x 20 (96 triangles), forest bank 32 x 14 x 24 (126), rocky 32 x 10 x 20 (160). Sizes as suggested; 8 buried.
- Connection rules:
  - pivot: ground level, middle of the width, on the toe line (z 0); front +Z faces the road, the bank rises towards -Z
  - connectors (-16, 0, 0) and (+16, 0, 0); every end has the same outline (8 high, 20 deep), so modules join in any order
  - straight runs: pitch 32. bends: 1 stud overlap per joint, up to about 3 degrees
  - tip a whole run with the hill; its joints stay exact on a constant slope
- Placement:
  - only beyond the ground edge; nothing reaches in front of the toe line, so it never covers the drivable shoulder
  - NOT yet safe for gameplay: a tire that leaves the edge would visibly pass through the bank. Needs a collision or fall design first
  - slope burial and underside concealment (shared landscape requirements); skirt 8 below the pivot
  - a run ends in an 8 high cross-section: hide it in a cliff or rock formation, or make end pieces
- Palette Textures/embankment_palette_v001.png (the game's grass greens, cliff earth and stone). Generator Tools/build-embankments-v001.mjs, verifier Tools/verify-embankments.mjs (25 of 25). 8 QA images plus single heroes.
- Gameplay terrain, collision, wear and placement systems unchanged. Not imported into Roblox. Stop for visual QA.

### Rolling Hills Collection V001, TR-TER-004 (2026-12-18, visually approved)
- **All three approved by the owner 2026-12-18** (Gemini 8.6/10; ChatGPT recommended approval). No V002. Names checked against the registry.
- **Future integration requirements:** slope grounding, underside concealment.
- Gentle 80 x 18 x 65 (126 triangles), steep 100 x 45 x 80 (180), ridge 160 x 35 x 90 (252). Sizes are above ground, as suggested; skirts 14, 16 and 24 flare outward, so the full footprint is larger.
- Approved embankment palette; exposed earth on the steep hill and ridge only.
- Placement:
  - midground only, outside the drivable corridor: nearest foot at least 100 studs from the ground's middle (widest ground is 90 each side)
  - tip with the slope; the flared skirt covers what remains and reads as hillside past the ground edge
  - no terrain exists past the ground edge: without a backdrop a hill's base is seen against sky
  - parent to the chunk that holds its pivot so cleanup and origin rebasing carry it; a ridge reaches about 97 studs either side, so keep it until fully behind
  - new chunks appear about 1250 studs ahead, so large hills may pop in without fog or a longer scenery distance
- Generator Tools/build-hills-v001.mjs, verifier Tools/verify-hills.mjs (24 of 24). 8 QA images plus single heroes.
- Gameplay terrain and systems unchanged. Not imported into Roblox. Stop for visual QA.

### Distant Mountain Collection V001, TR-MTN-001 (2026-12-18, awaiting visual approval)
- Peak 220 x 160 x 180 (144 triangles), ridge 400 x 190 x 220 (216), range 650 x 240 x 320 (302), above ground; flared skirts 40, 50 and 60.
- Near palette embedded, far (blue-grey) palette with the same layout as a texture swap. No fog baked.
- Integration notes:
  - background scenery only, never reachable; no collision, no shadows
  - treat as a backdrop that follows the player: on a 10 degree hill the ground drops about 176 studs per 1,000, so a mountain fixed in the world sinks or rises in view
  - move with origin rebasing; keep out of chunk cleanup
  - check StreamingEnabled and render distance so they are not culled
  - swap to the far palette for distant layers; haze comes from Roblox atmosphere, none is baked
  - bases need a horizon or floor: there is no terrain past the ground edge

### Ground Detail Collection V001, TR-GND-001 (2026-12-18, awaiting visual approval)
- Dirt 8 x 0.05 x 6 (19 triangles), stone 6 x 0.2 x 5 (18), gravel 5 x 0.3 x 4 (56). No face coplanar with the ground.
- Integration notes:
  - non-interactive decoration: does not change surfaces, wear, traction, speed, score or collision
  - centre pivot at ground level; rotate to the ground's local slope; keep on smooth stretches, away from changes of slope
  - CanCollide, CanQuery, CanTouch and CastShadow off; not on asphalt
  - test shimmer in Studio at 100 to 300 studs; if it flickers, lift by 0.03
  - open decision: a dirt or gravel patch looks like the Dirt or Gravel surface, which wear the tire 1.5x, but has no effect
- Mesh overlay against texture approaches (from general Roblox knowledge, none tested in Studio):
  - Mesh overlay (recommended): matches the flat-shaded style, no transparency; needs slope alignment and a shimmer test.
  - Decal on a thin transparent part (sample image exported for the dirt patch): soft shapes, but transparency sorting and mobile overdraw, and it needs the same lift.
  - Texture or MaterialVariant on ground parts: covers whole faces of long ground tiles, so unsuited to patches.
- Slope findings (preview): a level patch on a 16 degree hill is half buried; across a change of slope part of it is clipped.
- Verifier for both: Tools/verify-mountains-ground.mjs (42 of 42). 10 QA images per collection.

### Forest biome composition study (2026-12-18, preliminary)
- Open valley, mountainside road and dense descent, each as an overview and a chase view, using all 58 environment models plus the tire and obstacles. Previews/Awaiting-Approval/Mockups/Forest-Biome/.
- A study, not spawn rules. The floor past the ground edge and the level valley far ahead are preview-only.
- ID conflict to resolve: TR-TER-001 to 004 are both landscape collections here and terrain behaviours in the Content catalog.

- **Proposed vegetation art direction:** "Chunky, angular foliage with moderate color contrast, irregular natural silhouettes and lightweight geometry."

## Iterative creative workflow (decided 2026-12-17)
Assets are not held back for detailed specifications. Claude makes an **initial model** from the established art direction (benchmark: Starter Tire V002), the asset's gameplay purpose and the technical constraints. The owner and ChatGPT then give **visual critique** on the previews, Claude produces a **revision** as a new versioned file, and the owner gives **approval**. Repeat critique and revision as needed. An asset is only started when the owner asks for it; never start the next one on my own.

## Batch production workflow (decided 2026-12-17)
All seven MVP assets are produced and visually approved first. Roblox integration is one dedicated batch phase afterwards, started only when every asset is visually approved **and** the owner explicitly authorizes it. This replaces the earlier plan of integrating each model right after its approval.

**Production order:** 1 TR-TIR-001 Starter tire, 2 TR-BRK-002 Wooden crate, 3 TR-BRK-001 Traffic cone, 4 TR-BRK-003 Wooden fence, 5 TR-HAZ-001 Boulder, 6 TR-HAZ-002 Concrete wall, 7 TR-PUP-001 Repair kit.

**Session model (owner decision 2026-12-17):** asset production continues in a single Claude Code session, not parallel sessions. (No parallel workflow had been recorded in these notes, the registry or the README, so nothing was removed.)

**Batch integration plan (documented 2026-12-17, PROPOSED, nothing implemented):** see [[Asset Integration Plan]] (asset library layout, Rojo-safe rules, visual-only swap, procedural effects, pilot import) and [[Import Manifest]] (table form of `Tire Runner Assets/import-manifest.json`). It starts only after all seven MVP assets are visually approved and the owner explicitly authorizes it.

**Benchmark:** Starter Tire V002 (visually approved 2026-12-17). Later assets keep its stylized low-poly arcade look, moderate detail, subtle bevels, intentional flat shading and palette-based textures.

**For each asset:**
1. Owner asks for the asset and gives its role and constraints (size, origin, budget). Claude designs the initial model from the art direction; detailed specifications are not required.
2. Generate the native Blockbench model.
3. Produce the required textures.
4. Create animation or debris assets where specified.
5. Export FBX (Blockbench, scale 100), GLB and OBJ.
6. Generate hero and multi-angle previews, plus a **distance readability preview** (standard for every obstacle and pickup, decided 2026-12-17): the model at 1x, 2x, 4x and 8x farther away, to judge silhouette and colour blocks at speed. Constructed assets also get structural joint close-ups, and assets with debris get a debris sheet.
7. Validate dimensions, pivot, geometry, triangle count and texture mapping.
8. Submit for visual review.
9. Owner and ChatGPT critique the previews; Claude applies revisions as new versioned files (never overwrite), repeating until approved.
10. Record visual approval in the registry and docs.

**Until integration is authorized:** do not modify the gameplay repo, replace placeholders, or change collision, hitboxes, mechanics or statistics. Keep all earlier asset versions.

**Statuses** (registry `status`, and the Asset tracker):
| Status | Meaning |
|---|---|
| Not started | The owner has not asked for it yet |
| In production | Initial model, textures, animation or debris being made |
| Awaiting visual approval | Exports, previews and validation done; submitted for review |
| Revision required | Owner asked for changes; a new version is being made |
| Visually approved | Owner accepted the look. Not yet in Roblox |
| Integrated | Imported and wired into the game (batch phase) |
| Tested | Tested in Studio after integration |
| Completed | Integrated and tested. Only then is the asset complete |

## Technical workflow (tools)
- Shape toolkit: `Tools/lib/shapes.mjs` (chamfered boxes, studs, splinters, multi-piece GLB) on top of `Tools/lib/mesh.mjs`. Each asset has `Tools/build-<asset>.mjs` and a verifier (`verify-tire.mjs`, `verify-crate.mjs`).
1. A generator script (`Tools/build-<asset>.mjs`, plain Node, no dependencies) writes a native `.bbmodel` (Generic Model, format id `free`) with real mesh elements, a group hierarchy, an embedded palette texture and a test animation.
2. The owner (or Claude through the Blockbench MCP) opens the `.bbmodel` in Blockbench to inspect, edit and animate. Editing in Blockbench afterwards is normal; the script only makes the first version.
3. Blockbench itself exports FBX (via MCP `export_model`, codec `fbx`). The script also writes OBJ and GLB so there is a fallback if one importer misbehaves.
4. Previews are rendered by the script's own small renderer (flat shading), so no screenshot tool is needed. Blockbench screenshots can be taken through MCP too.

Why not modeling through MCP tool calls: hundreds of lugs, spokes and revolved profiles are far more reliable and repeatable as code, and a model can be regenerated if proportions change. Rule: once the owner hand-edits a model in Blockbench, the `.bbmodel` becomes the source of truth and the script is no longer re-run over it (new version number instead).

## Blockbench setup
- Installed at `%LOCALAPPDATA%\Programs\Blockbench\Blockbench.exe`. MCP plugin is `%APPDATA%\Blockbench\plugins\mcp.js` (v1.10.1); the server is `http://localhost:3300/bb-mcp` (registered as `blockbench` in Claude Code). It only answers while Blockbench is open.
- 2026-12-17: Blockbench opened with a file argument, the MCP plugin was already active and connected on 3300 (Tools 109/147).
- In MCP, `export_model` takes `codec_id` (not `format`); pass `max_content_length: 0` or the reply floods the context.
- **FBX scale:** Blockbench exports FBX at 6.25x (its 16-units-per-metre convention): V001's FBX is 18.75 x 45 x 45. Pass `options: {scale: 100}` (output = size x 100 / scale) to get 1 unit = 1 stud. Verified by reading the FBX vertices back (3 x 7.199 x 7.199).
- Blockbench opens one file from the command line (a second file argument is ignored) and the MCP can only export the active project, so each model needs its own start; no MCP tool switches tabs.
- Blockbench is single-instance: launching it again with a file argument does nothing while it runs. To open another file, close it and start it with the file (`Start-Process Blockbench.exe "<file>"`). Re-load the MCP tools after the restart.
- `Tools/verify-tire.mjs <version>` is the QA script (20 checks on the saved files).

## Style and units
**Art direction rule for constructed assets (decided 2026-12-17): "Bevel exposed edges, but maintain flush and visually connected structural joints."** Where two parts of one structure meet (beam into post, board into frame), their ends are square and flush with no chamfer cut across the joint; bevels go on the exposed outer edges only. Subtle seams between separate pieces are fine.

Stylized low-poly arcade, benchmarked on Starter Tire V002 (see batch workflow). 1 Blockbench unit = 1 stud. Y up. One 32x32 palette texture (8 px swatches), each face samples one swatch centre; no painted detail. Colours: rubber `#1d1e23`, tread `#34353d`, rim steel `#8a95a4`, spokes `#d3dae3`, hub `#ffb81c`, stripe `#f1ead2`. Mobile triangle budget for a tire: about 2,000.

## Existing placeholders (inspected 2026-12-17)
| Object | Size (studs) | Notes |
|---|---|---|
| Tire collider | ball, radius 3.5 | Invisible; only this touches the ground. Do not change. |
| Tire visual | cylinder radius 3.6, width 2.85; rim width 3.1; spokes | Axle on X. `SpinMotor` (Motor6D, Part0 collider, Part1 visual) is driven by `TireVisualController`: `CFrame.Angles(0, lean*yaw, lean*roll) * CFrame.Angles(spin,0,0)`, spin = velocity.Z / radius. |
| Cone / Crate / Fence / Boulder / Wall / Repair | 2.4x3x2.4 / 4x4x4 / 10x3.5x1 / 6x6x6 / 12x6x2 / 3x3x3 | Each obstacle is a Model with an invisible anchored `Hitbox` Part at the base CFrame (box centre, PrimaryPart). Visual pieces come from `builders` in `ObstacleSpawner`. Hits are detected in code against the hitbox. |

Consequence: a finished model replaces only the visual pieces (the `builders`/`Visual` part). The Hitbox and the 3.5 collider stay untouched, so collision, damage, score, handling and reachability cannot change. A model's footprint must fit inside its Hitbox size and use the box centre as its origin.

## Import procedure (Roblox Studio) — batch integration phase, not started
Runs only after all seven assets are visually approved and the owner authorizes integration. Nothing has been imported. Draft plan, shown for the tire:
1. Asset Manager > Bulk Import, pick `Exports/Tires/tire_starter_v002.fbx` (fallback `.glb`, then `.obj`). Texture: `tire_palette_v002.png` (set the MeshPart `TextureID` if it does not attach).
2. Check size: must read 3 x 7.2 x 7.2 studs; pivot at the centre.
3. Wire it into `TireFactory` as the `Visual` MeshPart with the same `SpinMotor`, remove the placeholder Rim/Spokes. Collider untouched.
4. Test in Studio: rolling direction, lean, camera, performance.

## Animation findings
- Blockbench keeps animation on groups (bones). The tire has `Tire_Root > Spin` with a 1 s looping test clip `roll_test` (Spin X rotation 0 to -360). It is in the `.bbmodel`; Blockbench loaded it and its timeline accepted `roll_test` by name (2026-12-17). Not imported to Roblox.
- Roblox does not import Blockbench animations directly. Static FBX/GLB meshes import fine. Authored clips would need an FBX with a rig into Animation Editor, or rebuilding the keys as TweenService/Motor6D Transforms in code. Not verified here. Do a small import test before building any animation library.
- Decision (proposed): the tire roll, lean and steer stay procedural in Luau (they depend on speed and physics, as today). Blockbench animation only for authored one-shots (crate bursting, fence snapping). For destructibles, model the pieces as separate meshes (intact object plus debris pieces) and let Roblox tween or scatter them.

## Progress (production order)
| # | Asset | Status | Notes |
|---|---|---|---|
| 1 | TR-TIR-001 Starter tire | **Visually approved** (V002, 2026-12-17) | Not integrated, not tested. V001 kept, superseded (its FBX is 6.25x too large). 1,992 triangles, 3 x 7.199 x 7.199 |
| 2 | TR-BRK-002 Wooden crate (intact + debris collection) | **Visually approved** (v002 crate and v002 debris, 2026-12-17; v001 superseded) | V002 made 2026-12-17 from the owner's feedback. Not integrated, not tested. See crate V002 notes below |
| 3 | TR-BRK-001 Traffic cone | **Visually approved** (v001 intact cone and v001 bent variant, 2026-12-17) | Initial model made 2026-12-17. Not integrated, not tested. See cone notes below |
| 4 | TR-BRK-003 Wooden fence (intact + debris collection) | **Visually approved** (v001 fence and v001 debris, 2026-12-17) | Initial model made 2026-12-17. Not integrated, not tested. See fence notes below |
| 5 | TR-HAZ-001 Boulder | **Visually approved** (v002: standard, jagged and rounded variants, 2026-12-17; v001 superseded) | Initial model made 2026-12-17. Not integrated, not tested. See boulder notes below |
| 6 | TR-HAZ-002 Concrete wall | **Visually approved** (v001, 2026-12-17) | Initial model made 2026-12-17. Not integrated, not tested. See wall notes below |
| 7 | TR-PUP-001 Tire repair kit | **Visually approved** (v002, 2026-12-17; v001 archived as an earlier prototype, files kept) | Initial model made 2026-12-17: the last MVP asset. Not integrated, not tested. See repair kit notes below |

Integration of all assets: not authorized, not started.

### V002 changes from V001
- Tread proud 0.25 to 0.15 studs (-40%); brick blocks became chevron (zigzag) lugs with bevelled tops, 24 per side; hidden undersides dropped.
- Shoulders: one chamfer became three rounded facets. Rubber palette lightened (rubber #1d1e23 to #2b2d35, lugs #34353d to #3d3f4a).
- Rim: brighter wider outer lip, dish floor deeper (x 1.05 to 0.8) and dark (#262a35), five spokes tapered (0.4 to 0.2 wide) standing clear of the floor.
- Hub: radius 0.80 to 0.66 (-17.5%), top x 1.42 to 1.36, still #ffb81c.
- Unchanged: 3 x 7.2 x 7.2, centred pivot, X axle, Tire_Root > Spin, roll_test, cream stripe (constant width, revolved), symmetry.
- Deviations: bounds read 7.199 (24-sided facets), not 7.200. Lug tips reach exactly r 3.6; nothing exceeds it. Palette gained two swatches (rim lip, dark recess), so the texture is versioned (tire_palette_v002.png). Triangle count is close to the 2,000 cap, so little room for more detail.
- The earlier V001 palette fix (magenta filler to grey) was applied before V002 and only affects unused swatches.

### Wooden crate V001 (TR-BRK-002), built 2026-12-17
Initial model by Claude; no animation (not required for v001). Status: **Revision required** (owner feedback 2026-12-17), superseded by V002 below. Kept unchanged for reference.
- **Fit:** exactly 4 x 4 x 4 studs, origin at the centre of the existing 4x4x4 Hitbox (the placeholder is a 4x4x4 part at the base CFrame). Hitbox, Damage 4, Score 25 and everything else in the repo are untouched; debris is visual only.
- **Triangles:** intact 1,576 (Frame 528, Planks 660, Braces 176, Nails 200, Core 12); debris set 518 across 14 pieces. Budget is a ceiling of about 2,000, not a target.
- **Design:** 4 corner posts and 8 rim battens (deep amber-brown, chamfered), 3 horizontal planks per side and on top in two alternating tones, one Z-brace per side, 20 grey nail heads, dark core showing in the plank gaps. Warm tan reads as breakable and clearly different from the grey hazards.
- **Palette:** crate_palette_v001.png, 32 x 32, 7 swatches (frame #9a5322, plank #e6ae5e and #d89b48, brace #c0702c, core #5a3317, nail #9aa1ad, fresh-cut wood #f3cf8f). Shared with the debris so pieces match; the fresh-cut swatch marks broken ends.
- **Debris (14 pieces):** 2 whole planks, 3 broken planks, broken tall post, short post, whole and broken batten, brace piece, corner chunk, 2 splinters, 1 nail. All centred on their own pivot, none larger than 2.8 studs.
- **Files:** Destructibles/crate_wooden_v001.bbmodel and crate_wooden_debris_v001.bbmodel; exports in Exports/Destructibles (FBX, GLB, OBJ, plus per-piece debris OBJs); previews in Previews.
- **Verification:** verify-crate.mjs, 25 of 25 checks (dimensions, origin, triangles, winding and outward faces on 66 convex pieces, UVs, texture, hierarchy, OBJ, GLB, FBX).
- **Limitations:** (1) Blockbench's debris FBX bakes the layout into its vertices, so Roblox pivots should come from the per-piece OBJs or the GLB; the FBX is a layout reference. (2) The Z-brace runs the same way on each face as seen from outside (4-fold symmetry, not left-right mirror). (3) Debris pieces have no variants beyond colour; add more after critique.

### Wooden crate V002 (TR-BRK-002), built 2026-12-17
Revision from the owner's visual feedback. Status: **crate and debris collection both visually approved by the owner on 2026-12-17** (corrected joints, continuous frame, fracture shapes and lighter fracture wood accepted; no further crate revisions). Roblox integration and gameplay testing remain pending (batch phase); V001 files kept. Note: the annotated screenshot mentioned in the feedback did not reach me (text only), so the joint problem was found by rendering close-ups of V001, which confirmed it: every beam and post was chamfered on all edges, leaving a V-notch at each of the 24 post/batten junctions, and the brace ends showed past the chamfered post edge.
- **Frame fix:** only the 12 silhouette edges are bevelled. Rim battens have square ends that meet the corner posts flush; no chamfer crosses a joint. Posts keep one bevelled outer vertical edge and the outer end edges, so the bevel line runs unbroken from beam into post. Planks are bevelled along their long edges only and butt flush against the frame. The core sits 0.01 inside the plank backs so no faces are coplanar. All eight corners come from the same code and verify identical (mirror-symmetric in x, y, z). Parts stay separate meshes (Frame, Planks, Braces, Nails, Core); the frame is still 4 posts and 8 battens.
- **Numbers:** intact crate 4 x 4 x 4, **1,048 triangles** (V001 1,576): Frame 240, Planks 420, Braces 176, Nails 200, Core 12. Origin at the hitbox centre. Gameplay values untouched.
- **Debris (18 pieces, 502 triangles, V001 had 14 / 518):** 2 whole planks, 1 whole batten and a corner chunk kept; broken planks a, b, split, tall post, broken batten and brace piece have jagged fracture ends (wedge "teeth" with uneven width, length, thickness and tip angle, on slanted break lines); plank_broken_c and post_short keep clean diagonal breaks on purpose so not every fragment is jagged; dark frame fragments kept; corner chunk; 5 splinter shapes (long, short, and new shard, fork, chip); 1 nail as optional cosmetic debris. Fresh-cut wood is lighter (#f3cf8f, with shade #e0ad66) on fractures; manufactured edges keep their bevel, fractured edges are sharp.
- **Independent pivots:** every piece is centred on its own origin. Each has its own OBJ and GLB (Exports/Destructibles/crate_wooden_debris_v002/), plus one multi-node GLB. In the Blockbench debris model each piece is a group with a pivot and a mesh with local vertices; Blockbench's FBX therefore holds 18 independent geometries centred on their origins.
- **Palette:** crate_palette_v002.png, 32 x 32, 8 swatches (all V001 swatches unchanged plus the fresh-cut shade).
- **Verification:** verify-crate.mjs v002, 49 of 49: dimensions, origin, triangles, winding and outward faces, UVs, texture, hierarchy, OBJ/GLB/FBX, frame bevels only on silhouette edges, all-eight-corner symmetry, no coplanar overlap (z-fighting), per-piece pivots, per-piece files, debris mix.
- **Previews:** hero, multi-angle sheet, joint close-ups, all eight corners, V001-vs-V002 crate and joint comparisons, debris sheet, debris fracture close-up, V001-vs-V002 debris comparison (all in Tire Runner Assets/Previews).
- **Limitations:** (1) The Z-brace runs the same direction on each face seen from outside (4-fold, not mirror symmetry). (2) Only the 12 silhouette edges are bevelled, so the frame is cleaner but blockier than V001; frame opening edges are sharp. (3) Fracture teeth are simple wedges, not true broken geometry. (4) The underside of the crate is an open frame over a dark core (never visible in play). (5) Roblox import of the FBX, GLB and OBJ is untested. (6) Debris preview pictures lay pieces flat for display only; the files keep each piece's own axes.

### Proposed destruction effect (PROPOSED, for the later Roblox integration; not implemented, not approved)
- Destroy the crate immediately on a valid smash.
- About 8 to 12 visible debris pieces, picked from the 18 (mix of boards, frame fragments and splinters).
- Scatter forward and outward from the impact, with randomized rotation and tumbling.
- A small wood-coloured dust burst.
- Debris lives about 0.7 to 1.2 seconds, then fades or shrinks before cleanup.
- Debris has no gameplay collisions and causes no extra damage (the crate's Damage 4 and Score 25 are unchanged).
- Done with procedural Roblox effects; no Blockbench destruction animation is required.

### Traffic cone V001 (TR-BRK-001), built 2026-12-17
Initial model by Claude from the owner's brief, using Starter Tire V002 and Wooden Crate V002 as visual benchmarks. Status: **visually approved by the owner on 2026-12-17**: the intact cone and the bent variant, no further visual revisions. Roblox integration and testing remain pending (batch phase). All source files and exports are kept as they are.
- **Fit:** exactly 2.4 x 3 x 2.4 studs, origin at the centre of the existing Cone hitbox (x,z -1.2..1.2, y -1.5..1.5). Gameplay values read from the repo and untouched: Damage 2, Score 5, SpeedKept 1. Placeholder (a base plate with stacked orange/white cylinders) and hitbox unchanged.
- **Triangles:** **460** (Base 60, Cone 400), inside the 200 to 500 budget. The bent variant has the same topology, also 460.
- **Design:** charcoal base plate with cut corners and a bevelled top edge; one 16-sided orange cone, radius 0.98 at the foot narrowing to 0.26 at the top, so the silhouette is a wide, slightly exaggerated taper; two raised off-white stripes (wide lower, narrow upper, relief 0.035 with a bevel) built into the cone surface; a shallow dark opening and a lighter top bevel. Intentional flat shading, palette texture only. The cone sits flush on the plate (art rule: no chamfer across a joint).
- **Palette:** cone_palette_v001.png, 32 x 32, 6 swatches: traffic orange #ff6a13, light orange #ff8b3c, off-white #fffaf0, stripe bevel #ebe5d4, charcoal #30323a, dark opening #1c1d22. The stripe colour was brightened during production because flat shading made it read grey.
- **Bent variant (experimental):** the same mesh bent 46 degrees and pinched around the middle, base plate identical and the foot still attached, fits inside the same 2.4 x 3 x 2.4 envelope (top at y 1.403). Meant to compare how a flexible cone reads; subject to visual approval. It is not an animation.
- **No debris:** a cone does not shatter, so no debris pieces were made.
- **Files:** Destructibles/cone_traffic_v001.bbmodel and cone_traffic_bent_v001.bbmodel; exports (FBX, GLB, OBJ) in Exports/Destructibles; previews in Previews: hero, multi-angle sheet, intact-versus-bent comparison, readability at four apparent sizes, scale family with the crate and the tire.
- **Verification:** verify-cone.mjs, 36 of 36: dimensions, origin, triangle budget, winding and outward faces, no loose vertices, no z-fighting, UVs and texture, mirror symmetry, palette roles, stripe relief, plate bevel, hierarchy, bent fit and topology, OBJ, GLB and FBX. The new loose-vertex check also found none in any earlier asset.
- **Limitations:** (1) At 460 triangles it is near the top of the range; 12 sides would cut about a quarter of them if wanted. (2) The base plate and cone are two meshes (one MeshPart when imported from OBJ or GLB). (3) Roblox lighting and import are untested. (4) The opening is tiny and only visible from above. (5) The bent variant leans toward +x only.

### Proposed cone impact effect (PROPOSED, for the later Roblox integration; not implemented, not approved)
- The cone is knocked forward and outward on a valid smash, tumbles briefly around its centre pivot (the model origin is the hitbox centre), then fades or disappears. These are proposed visual settings, not implemented.
- Choose the impact visual at random on a valid smash: **70% intact cone, 30% bent cone** (both visually approved).
- Scatter forward and outward with randomized tumbling.
- About 0.8 to 1.2 seconds of visual lifetime, then fade or shrink before cleanup.
- Purely cosmetic: no collision, no extra damage, no change to score (5), damage (2) or speed rules. No wooden-style debris, and no Blockbench destruction animation is required; procedural Roblox effects only.

### Wooden fence V001 (TR-BRK-003), built 2026-12-17
Initial model by Claude from the owner's brief; benchmarks: Starter Tire V002, Wooden Crate V002, Traffic Cone V001. Status: **fence and debris collection both visually approved by the owner on 2026-12-17**, no further visual revisions. Roblox integration and testing remain pending (batch phase). All source files, the reused palette and exports are kept as they are.
- **Fit:** exactly 10 x 3.5 x 1 studs, origin at the centre of the existing Fence hitbox (x +-5, y +-1.75, z +-0.5). Gameplay values read from the repo and untouched: Damage 7, Score 50, SpeedKept 1. The placeholder (3 posts, 2 rails) and hitbox are unchanged.
- **Triangles:** **608** for the intact fence (Posts 140, Rails 168, Nails 300), inside the 300 to 800 budget.
- **Design:** a light nailed-rail fence, not a wall. 5 posts (0.6 wide, 3.5 tall, 0.52 deep, 2.35 apart) and 3 rails on the front plus 3 on the back (10 long, 0.5 high, 0.18 thick) passing over the posts, with 0.5 open gaps between rails so you see through it. One nail head per crossing (30). Posts stand 0.4 above the top rail. Post tops 0.08 and bottoms 0.04 bevelled; rail long edges 0.04.
- **Art rule applied (bevel exposed edges, keep joints flush):** rail ends are square and flush with the outer post faces (x = +-5); post vertical edges stay sharp so there is no notch where a rail crosses; rails sit directly on the posts with no gap. Verified by explicit checks, not just by eye.
- **Palette:** the Wooden Crate V002 palette is reused as is (Textures/crate_palette_v002.png, referenced, not duplicated): posts in the frame amber-brown, rails in the two plank tones (light, dark, light), grey nail heads, fresh-cut wood on fractures. No new texture file.
- **Debris (10 new pieces, 358 triangles):** 2 whole rails (long 3.4 and short 1.9), 3 broken rails (jagged one end, jagged both ends, clean diagonal), 2 smaller rail fragments (a slanted fragment and a chunk with a jagged end), 3 broken posts (tall jagged, mid with a clean diagonal break, short jagged stub). Fracture ends use the crate's wedge-tooth method with lighter fresh-cut wood; manufactured edges stay bevelled, fractured edges are sharp. Each piece is centred on its own pivot and has its own OBJ and GLB, plus one multi-node GLB; Blockbench's debris FBX holds 10 independent geometries.
- **Reused from the crate V002 debris (referenced, not duplicated, 82 triangles):** corner_chunk, splinter_long, splinter_short, splinter_shard, splinter_fork, splinter_chip and nail, from Exports/Destructibles/crate_wooden_debris_v002/. Their size, proportions and colours suit the fence.
- **Previews:** hero, multi-angle sheet, structural joint close-ups (end post and top rail, rail end flush with the post, middle crossing, post top bevel), distance readability, debris sheet (new plus reused pieces), debris fracture close-up, debris readability.
- **Verification:** verify-fence.mjs, 51 of 51: dimensions, origin, triangle budget, winding and outward faces (41 pieces), no loose vertices, no z-fighting, UVs and palette reuse, mirror symmetry, piece counts, flush joints and sharp post edges, rail gaps, nail depth, OBJ, GLB, FBX, per-piece debris files and pivots, fresh-cut colour, debris mix, reuse files present, no duplicates of crate pieces.
- **Readability finding:** the fence still shows its post-and-rail rhythm at about 4x the distance and becomes a thin brown line at 8x. The thin rails are the main risk at speed.
- **Limitations:** (1) The nails are 300 of the 608 triangles (49%); dropping the back-face nails would save 150 if you prefer a lighter model. (2) Each rail is one 10-long board, not segments between posts. (3) Front and back are identical. (4) Roblox lighting and import are untested. (5) The destruction effect is documented below as a proposal only.

### Proposed fence destruction effect (PROPOSED, for the later Roblox integration; not implemented, not approved as final tuning)
- Approximately 12 to 16 visible debris pieces, subject to performance testing (picked from the 10 new fence pieces plus the reused crate splinters, chunk and nail).
- Wider outward scattering than the wooden crate, with randomized tumbling.
- Debris near the impact location scatters more aggressively.
- A slightly stronger wood-coloured dust burst than the crate's.
- About 1 to 1.5 seconds of visual lifetime, then fade or shrink before cleanup.
- No gameplay collisions and no additional damage (the fence's Damage 7 and Score 50 are unchanged).
- Procedural Roblox effects only; no Blockbench destruction animation is required.

### Boulder V001 (TR-HAZ-001), built 2026-12-17
Initial model by Claude from the owner's brief. Status: **Revision required** (minor revisions requested by the owner 2026-12-17), superseded by the V002 variants below. The V001 files are kept unchanged (sha256 fingerprints in `Tire Runner Assets/v001_boulder_hashes.json`, checked by the verifier). It is a solid hazard, so there is no debris and no shattered variant.
- **Fit:** exactly 6 x 6 x 6 studs, origin at the centre of the existing Boulder hitbox, flat base on the ground at y = -3. Gameplay values read from the repo and untouched: Damage 30, Score 0, SpeedKept 0.6. The placeholder (a plain 6-stud ball) and hitbox are unchanged. The see-through hit feedback is done by the gameplay code on the visual parts, so it stays governed by the gameplay system; cosmetic impact effects can be considered during batch integration.
- **Triangles:** **132** (Rock 76, Base_Stones 56), inside the 100 to 300 budget.
- **Hitbox fidelity:** the rock is stretched to touch all six sides of the 6-stud box. Its volume is 52.5% of the hitbox (the ball placeholder is 52%), and its silhouette covers 88% of the box from the front, 83% from the side and 82% from above, so an impact never looks like it hit empty air.
- **Design:** one convex rock cut from a block by seeded random planes: 22 large angular facets, an 8-sided flat footing, and a bias toward one side so the outline is lopsided (it is neither a cube nor a sphere: only 17% of its surface is axis-aligned apart from the base, and its radius varies by 10%). Two small flat stones sit at its foot for a rougher silhouette.
- **Palette:** boulder_palette_v001.png, 32 x 32, 6 neutral cool greys (#aab3bd light on upward facets, down to #58616c on shadowed sides and undersides, plus a bluer #6f7f92 on selected facets). No brown, green or glow, so it cannot be mistaken for a wooden or orange breakable, an ore deposit or a pickup.
- **Previews:** hero, multi-angle sheet, distance readability, hitbox fit (the rock inside the 6-stud hitbox outline from three sides), and a comparison beside the cone, crate and fence.
- **Verification:** verify-boulder.mjs, 25 of 25: dimensions, origin, triangle budget, winding and outward faces, no loose vertices, no z-fighting, palette is cool grey, asymmetry, not a sphere, not a cube, mass, hitbox coverage, flat base, hierarchy, no debris files, OBJ, GLB, FBX. During production the checks caught two real faults, a rock that had no flat footing and a shape that was too round, and both were fixed.
- **Limitations:** (1) At the corners of the box the rock is empty, as any rounded rock is. (2) The two base stones are a separate mesh (one MeshPart when imported from OBJ or GLB). (3) The distance strip shows it staying a readable grey mass at 8x the distance but with little internal detail. (4) The facet shapes come from a seeded random cut, so a variant can be made by changing the seed once the primary shape is approved. (5) Roblox lighting and import are untested.

### Boulder V002 (TR-HAZ-001), built 2026-12-17: three cosmetic variants
Revision from the owner's review (the geometry, irregular silhouette, angular facets and stone look were satisfactory, so V001 was refined, not redesigned). Status: **variants A (standard), B (jagged) and C (rounded) visually approved by the owner on 2026-12-17**, no further visual revisions. Roblox integration and testing remain pending (batch phase); V001 files kept. They are cosmetic variants of the one Boulder hazard, **not separate obstacle types**, and **variant selection is not implemented**. No debris was made (hazard). Gameplay untouched: hitbox 6 x 6 x 6, Damage 30, Score 0, SpeedKept 0.6, and the see-through hit feedback stays with the gameplay code.
- **Requested changes done:** the two small surrounding rocks were removed from the hazard and preserved separately (below); the darkest stone tones were lightened (darkest #58616c to #6b7684, mid-dark #6b7581 to #75808c) with the facet range kept; facet contrast kept (no two neighbouring facets share a tone, checked); flat shading kept; no glow, moss, ore, cracks or texture detail; the base is fuller and grounded (a wide flat footing, 4.4 to 5.6 studs, at y = -3).
- **Palette:** Textures/stone_palette_v002.png, shared by all variants and the small rocks (7 cool greys). V001's palette file is untouched.
- **Visibility finding:** on the game's real ground colours (asphalt 75,75,80, dirt, gravel, grass, rocky; from ChunkManager) the V001 darkest facets sank into the asphalt and the rocky ground. The darkest tone is now 36+ luma above the asphalt and at least 5 of the 7 tones are clearly different (by colour distance) from every ground colour. In a lit scene, shaded sides will still be darker than a sunlit road; this is the reason for the hue difference (cool blue-grey against neutral asphalt, brown dirt, green grass).
- **A standard** (72 triangles, 21 facets): the refined V001. Volume 54.4% of the hitbox, silhouette 87% front, 82% side, 77% top.
- **B jagged** (70 triangles, 21 facets): more angular (mean angle between neighbouring facets 54 degrees against A's 50.4), sharper upper facets (51.4 against 47.6), and a lopsided peak (0.68 off the centre line). It is broad and heavy (volume 56.2%, footing 5.6 x 5.4). Making it jagged without making it a narrow spire or a standing slab was a real trade-off: a first version scored well on angularity but read as a tall slab (54% near-vertical surface), so a near-vertical-surface limit was added and its seed was searched (26 direction candidates, seed 81).
- **C rounded** (132 triangles, 36 facets): broader and softer (mean facet angle 38.2 degrees), a broad flat-ish top. It is 5.6 tall (top at +2.6), so its bounds centre is 0.2 below the hitbox centre; the import manifest records the offset.
- **Hitbox fidelity (all three):** x and z span exactly 6; volume 53 to 56% of the hitbox (a ball is 52%); silhouette coverage 77 to 87%; horizontal sections of at least 56% at y=-2, 63% at y=0 and 36% at y=2, so none is narrow or tapered enough to cause an apparently invisible collision.
- **Previews:** per variant hero, multi-angle sheet, hitbox-fit and distance readability; side-by-side comparison of the three; V001 versus V002; and a terrain matrix (V001, A, B and C on asphalt, dirt, gravel, grass and rocky).
- **Verification:** verify-boulder-variants.mjs, 79 of 79: V001 files unchanged, palette, every shape and fairness rule per variant, the variants are distinct and match their briefs, small rocks preserved identically, OBJ, GLB, FBX. Earlier asset verifiers still pass.
- **Limitations:** (1) A and B have 70 to 72 triangles, below the 100 to 300 range, which the brief allows ("or fewer where practical"). (2) The darker facets in the previews look darker than the palette because the preview renderer has strong shading; real Roblox lighting will differ and is untested. (3) B is the most subjective: it trades some roundness for angularity. (4) Nothing is imported or tested in Roblox.

### Small rocks V001 (TR-ENV-001), preserved 2026-12-17
Not one of the seven MVP assets. The two small rocks that surrounded Boulder V001 are kept **exactly as they were** (the verifier proves the geometry is identical to the V001 stones) as independent environmental assets: Environment/rock_small_v001.bbmodel with two pieces (rock_small_a 2.3 x 1.0 x 1.7 and rock_small_b 1.9 x 0.85 x 1.5, 28 triangles each), each with a local pivot, its own OBJ and GLB, and a Blockbench FBX with two independent geometries. They use the shared stone palette. Status: **visually approved by the owner on 2026-12-17 as reusable environmental assets**; not planned for the MVP batch, available for future environmental use. Not integrated, not tested.

### Proposed boulder variant distribution (PROPOSED, for the later Roblox integration; not implemented, not approved as final tuning)
- Standard 40%, Jagged 30%, Rounded 30%.
- All three keep **identical gameplay behaviour** (Damage 30, Score 0, SpeedKept 0.6) and the **existing 6 x 6 x 6 hitbox**; the choice is purely cosmetic and they are not separate obstacle types.
- Pick the variant with an independent hash of the obstacle's position, so the spawner's random sequence, and therefore obstacle placement, does not change.
- **Random Y rotation** (measured with `Tools/analyze-boulder-rotation.mjs`, results in `boulder_rotation_analysis.json`): rotating in **90-degree steps** keeps the rock inside the hitbox footprint exactly (0% overhang) and leaves top coverage unchanged (standard 80.2%, jagged 83.1%, rounded 80.2%), so four orientations are free. **Arbitrary angles** make the rock overhang the box footprint by up to 6.6% (worst at 45 degrees) and drop top coverage to about 75 to 78%. The rock would then poke slightly past the hitbox corners, which could look like a hit before contact. Recommendation if rotation is used: 90-degree steps; arbitrary angles only if the small overhang is accepted after a look in Studio.

### Concrete wall V001 (TR-HAZ-002), built 2026-12-17
Initial model by Claude from the owner's brief (the boulder collection as the stone reference, kept distinctly manufactured). Status: **visually approved by the owner on 2026-12-17** (proportions, concrete panels, warning markings, structural connections, colour palette and hitbox representation accepted; no further visual revisions); Roblox integration and testing remain pending (batch phase), all source files, the palette and exports are kept as they are. A non-destructible solid hazard: no debris, no shattered variant, no impact effects.
- **Fit:** exactly 12 x 6 x 2 studs, origin at the centre of the existing Wall hitbox (x +-6, y +-3, z +-1). Gameplay values read from the repo and untouched: Damage 50, Score 0, SpeedKept 0.35. The placeholder (a concrete block with a red stripe) and hitbox are unchanged; the red is replaced by the owner's yellow and charcoal hazard direction as a cosmetic choice.
- **Triangles:** **384** (Plinth 60, Panels 84, Cap 60, Markings 180), inside the 200 to 500 budget.
- **Design:** an industrial precast road barrier. A full-depth plinth, three precast panels meeting at flat seams, and a cap, deliberately **not** the sloped jersey-barrier profile (that taper would misrepresent the box). One hazard band per face across the upper panels: a charcoal backing with 8 yellow diagonal stripes. Nothing else is marked.
- **Art rule applied:** bevels only on exposed edges (plinth and cap edges, the panel seam edges). Plinth, panels and cap meet on flat faces with no chamfer across a joint. Verified by explicit checks.
- **Hitbox fidelity (measured on the saved model):** front silhouette 100% of the 12 x 6 face (no openings), top view 100% of the footprint, identical side profile along the whole length (no taper), side profile 85.7%, horizontal sections 100% (plinth), 80% (body) and 90% (cap), volume 74.3% of the hitbox. Nothing sticks out: the markings stand 0.05 proud of the panels and stop at z 0.85.
- **Palette:** concrete_palette_v001.png, 32 x 32, 8 swatches: six medium-grey concrete tones (a neutral grey, deliberately different from the cool blue-grey of the boulders), charcoal #36373c and hazard yellow #f2c01e. Subtle variation: a slightly cooler and a slightly warmer panel, a lighter cap and a darker plinth. At least 7 of the 8 tones are clearly different (colour distance) from the asphalt and 7 to 8 from dirt, gravel, grass and rocky ground.
- **Danger, not a target:** a first version with a thin stripe on the cap was too timid and was replaced by one bold band on the upper panels; a limit of one band covering under a fifth of the face (14.9%) keeps it selective. Neutral grey with yellow and charcoal sets it apart from the warm wooden and orange breakables in the comparison preview.
- **Previews:** hero, multi-angle sheet (six views), detail close-ups (hazard band, panel seam and plinth joint, wall end, end profile), hitbox coverage, distance readability, terrain matrix (the wall and the standard boulder on asphalt, dirt, gravel, grass and rocky ground) and a comparison with the boulder, crate and fence.
- **Verification:** verify-wall.mjs, 27 of 27: dimensions, origin, triangle budget, winding and outward faces, no loose vertices, no z-fighting, palette, no openings, no taper, mass, nothing outside the hitbox, flush joints, bevel placement, symmetry, panel layout, marking count and coverage, hierarchy, no debris files, OBJ, GLB, FBX. Every earlier asset's verifier still passes.
- **Limitations:** (1) The panels are plain by request ("simple and visually appealing"); the only detail is the seams and the band. (2) The markings are 180 of the 384 triangles (47%) because the stripes are real geometry; flat colour faces would be cheaper if the budget ever matters. (3) The concrete tones are close in brightness to gravel, so the contrast there comes from the darker plinth, the charcoal and yellow band and the hue difference; the terrain matrix shows it holds. (4) Preview lighting differs from Roblox lighting and is untested. (5) Nothing is imported or tested in Roblox.

### Tire repair kit V001 (TR-PUP-001), built 2026-12-17
Initial model by Claude from the owner's brief, using the approved assets as references. The last asset of the MVP queue. Status: **awaiting visual approval**; not integrated, not tested. A beneficial pickup: collected, not destroyed, so no debris. **Batch integration does not start automatically; it waits for the owner's explicit approval.**
- **Fit:** 3 x 3 x 2.26 studs (the width and height use the full 3), origin at the centre of the existing Repair hitbox. Gameplay values read from the repo and untouched: Heal 10, Damage 0, Score 0, and the spawner rules (first pickup at 800 studs, 1,500 apart, between two boulders, hovering 1 stud above the ground). The placeholder (a glowing green cross) and hitbox are unchanged.
- **Triangles:** **788** (Case 88, Band 44, Guards 176, Handle 68, Latches 120, Emblem 292), inside the 300 to 800 budget but close to the top.
- **Design:** a compact repair toolbox. A green lower body, a charcoal band and a lighter green lid meet on flat joints; a charcoal bridge handle; eight charcoal corner protectors; four cream latches with charcoal studs. The emblem is a **wheel with a wrench across it** (charcoal rubber disc, white rim, charcoal hub cap, light-green wrench) on **both faces**, so it reads as the pickup turns. No medical cross and no text.
- **Emblem finding:** the first emblem, a white 8-sided ring with a wrench, read as a hex nut rather than a tire, and its hub was coplanar with the wrench (z-fighting). It was redone as a rubber disc with a white rim and a hub cap raised above the wrench, which is both clearer and clean.
- **Art rule applied:** bevels only on exposed edges (the body's bottom and vertical edges, the lid's top and vertical edges, the bar, the band, the guards' outer corner edges); the body, band, lid, handle posts and handle bar meet on shared flat planes. Verified by explicit checks.
- **Not grass:** the primary green is an emerald (#18c964, hue 146) against the game's grass (hue 101): at least 116 colour distance and 44 degrees of hue from both grass colours, and 265 or more from asphalt, dirt, gravel and rocky ground. The geometry (a charcoal-trimmed, latched case with an emblem) is also nothing like foliage. The terrain matrix shows the kit on all five grounds.
- **Palette:** repairkit_palette_v001.png, 32 x 32: green 52% of the surface, charcoal 43%, cream and white 4%.
- **Hitbox fit (measured on closed pieces):** silhouette 82.7% from the front, 57.8% from the side and 68.9% from above; volume 49.1% of the 3-stud cube. A toolbox does not fill a cube; the kit is a beneficial pickup, so a smaller visual is not an unfairness risk the way a hazard would be.
- **Previews:** hero, multi-angle sheet (six views, front and back emblem and the underside), emblem close-ups (straight on, three-quarter, wrench head, back face), hitbox coverage, distance readability, terrain matrix (five grounds, kit at its hover height), and the **collection lineup**.
- **Verification:** verify-repair-kit.mjs, 28 of 28: dimensions, origin, triangle budget, winding, no loose vertices, no z-fighting, palette and grass distinction, colour shares, hitbox fit, flush joints, bevel placement, corner protectors, latches, symmetry, emblem on both faces and its parts, hierarchy, no debris files, OBJ, GLB, FBX. Every earlier asset's verifier still passes. During production the verifier also caught a flaw in its own coverage measurement (open pieces inflated it to 92%), fixed before the numbers above were taken.
- **Limitations:** (1) At 788 triangles the kit is the heaviest obstacle or pickup after the tire and crate; the emblem is 292 of them and could be flat colour faces if the budget matters. (2) The corner protectors are the heaviest-looking detail; they could shrink or go if the owner wants a subtler look. (3) The wrench is small at a distance: at 4x the distance the kit reads as a green box with dark corners, at 8x as a green dot. (4) Preview lighting differs from Roblox and is untested. (5) Nothing is imported or tested in Roblox.

### Proposed repair kit cosmetic behaviour, FIRST DRAFT (superseded by the owner's list in the V002 section below)
- **Idle:** a gentle vertical floating motion and a slow Y-axis rotation of the visual, plus a subtle green glow or a ground indicator. The pickup already hovers 1 stud above the ground where the spawner puts it; the float is a small bob of the visual around that height.
- **Collection:** a brief green and white particle burst, a quick shrink or fade of the kit, and an optional repair sound.
- **Independence:** all of it is cosmetic and procedural, driven by the client from the visual part only. The invisible Hitbox never moves, so the gameplay hit test, Heal 10, the spawner placement and the existing collection logic are unchanged. Because the existing code hides a collected pickup instantly (`setSeeThrough` 1), the shrink or fade would play on a clone of the visual.
- The glow and the glow-like indicator belong to the effect layer; the model itself has no glow, per the art direction.

### MVP collection lineup (generated 2026-12-17, for assessing overall consistency before batch integration)
`Previews/Earlier-Versions/Collections/mvp_collection_lineup_v001.png` shows all seven MVP categories at true relative scale (1 unit = 1 stud) with the approved variants: back row the wall (12 wide) and the starter tire; middle row the fence and the standard, jagged and rounded boulders; front row the traffic cone, the bent cone, the crate and the repair kit (at its hover height), plus a 10-stud ruler. Observations:
- **One visual language:** flat shading, subtle bevels on manufactured edges, palette-based colour and no photographic texture carry across all seven.
- **Colour roles:** warm wood and orange are the breakables, cool or neutral grey (the boulders, the concrete wall) are the hazards, the tire is dark with a yellow hub, and the emerald kit is the only green, so it pops as a pickup.
- **Scale:** the kit and the cone are the smallest things on the road (3 and 2.4 studs wide) next to a 12-stud wall and 6-stud boulders, so colour has to carry their readability.
- **Detail level:** the tire (about 2,000 triangles) and the crate (about 1,000) are the most detailed; the boulders (70 to 130) are the simplest, which suits natural stone. The kit's heavy charcoal corner protectors are the least subtle detail in the set.
- **Gaps:** nothing is wrong enough to block integration; the owner decides.

### Tire repair kit V002 (TR-PUP-001), built 2026-12-17: owner review changes
V001 passed its initial visual review with minor revisions. The toolbox design, proportions, green palette, handle, latches, corner protectors and art direction were satisfactory, and the owner said **not to redesign the model**. V002 is a new versioned file; **every V001 file is kept unchanged** (V001 verifier still 28/28). Status: **awaiting visual approval**; not integrated, not tested. **Batch integration does not start until the owner explicitly approves.**
- **Fit:** 3 x 3 x 2.26 studs, origin at the centre of the existing hitbox. **Triangles: 732** (Case 88, Band 44, Guards 176, Handle 68, Latches 120, Emblem 236), down from 788 and inside 300 to 800.
- **Emblem changes** (both faces; the back is the front turned 180 degrees about Y):
  - Kept: the charcoal tire disc and the metallic inner wheel.
  - The wrench is now **warm cream** (the latch colour) instead of green.
  - It is **one continuous shape**: a single extruded outline with an open-ended U-jaw head, a handle that tapers from the tail toward the head, and chamfered ends. V001 built it from five separate boxes.
  - The **hub cap was removed**: it sat above the wrench and interrupted it, and the wrench crosses the wheel centre anyway. Nothing now overlaps the wrench; it is the highest point of the emblem.
  - The wrench sits directly on the wheel (0.12 stud proud of the case face), so it is lightweight and stays inside the tire disc.
- **A change the owner did not list:** the inner wheel went from white to a mid **steel grey** (#8a93a1). A cream wrench on a white wheel would have had almost no contrast (both near-white), so the wheel was darkened a little to keep it metallic and make the wrench stand out. The white swatch is no longer used. Revert it if you prefer the lighter wheel and accept a lower wrench contrast.
- **Contrast (luminance, 0 to 255):** wrench 239, steel wheel 146, charcoal rubber 48, green body 156. The wrench is 93 lighter than the wheel and 191 lighter than the rubber. The green body never touches the wrench (the rubber disc surrounds it), so the body contrast (83) is informational. My verifier first demanded 100+ against the body, which failed; I dropped that threshold after seeing the number because the body is not adjacent, and that is recorded in the verifier.
- **Corner protectors:** 11.5% smaller (0.46 across against 0.52), still 8, still at the outer corners (outer extents unchanged, so the model is still exactly 3 wide and 3 tall). Not removed.
- **Unchanged:** silhouette, green body and lid, charcoal handle, cream latches, bevel treatment, flush joints, palette greens (still at least 116 colour distance and 44 degrees of hue from the grass).
- **Hitbox fit:** silhouette 82.4% from the front, 57.3% from the side, 68.4% from above; volume 48.5%.
- **Previews:** hero, multi-angle sheet, emblem close-ups, **V001 versus V002 comparison** (iso, emblem close-up, front), hitbox coverage, distance readability, terrain matrix, the **complete MVP lineup** (`mvp_collection_lineup_v002.png`) and a **separate debris and cosmetic variants overview** (`mvp_debris_and_variants_v002.png`). The V001 lineup is kept.
- **Verification:** verify-repair-kit-v002.mjs, 32 of 32, plus every earlier verifier still passing. FBX exported from Blockbench at scale 100.
- **Limitations:** (1) At roughly 4x distance the wrench is a small cream mark on a dark disc; at 8x the kit is a green block, as before. (2) Preview lighting differs from Roblox. (3) Nothing is imported or tested in Studio. (4) The debris overview shows the pieces at true scale on a grid, so the tiny splinters are small next to the long planks.

### Proposed repair kit cosmetic behaviour (owner list, PROPOSED for the later batch integration; not implemented, not approved as final tuning)
- **Idle:** gentle vertical bobbing; slow Y-axis rotation, about **one revolution every 4 to 6 seconds**; a subtle green ground indicator; a soft green and white glow; occasional lightweight sparkle particles.
- **Collection:** a quick flash and shrink; **green HUD feedback showing the actual restored HP** (the real amount healed, not a fixed number, so a heal capped by full health shows what was actually restored); a short mechanical repair sound.
- **Rules:** every visual effect is independent of the gameplay hitbox (only the visual moves; the invisible Hitbox never does) and must not alter the pickup collection rules, Heal 10, or spawning. Procedural in Roblox, done during batch integration, pooled and mobile-limited per the Integration Plan. The model has no glow of its own, per the art direction.
- **To check at integration:** the existing code hides a collected pickup instantly, so the flash and shrink would play on a clone of the visual; and a "restored HP" readout needs the health change to be reported to the client, which is new client work outside this asset task.

### MVP lineup V002 and debris overview (generated 2026-12-17)
- `Previews/Earlier-Versions/Collections/mvp_collection_lineup_v002.png`: the complete set at true relative scale (1 unit = 1 stud), one shared ground plane, one camera and one lighting: back row wall V001 and starter tire V002; middle row fence V001 and the three boulder V002 variants; front row cone V001, bent cone, crate V002 and repair kit V002 (hovering at its in-game height), with a 10-stud ruler. The V001 lineup is kept.
- `Previews/Earlier-Versions/Collections/mvp_debris_and_variants_v002.png`: crate debris V002 (18 pieces), fence debris V001 (its 10 new pieces; the other 7 are reused crate pieces), the three boulder variants, and the intact and bent cone.

### Final production report (2026-12-17)
**Project status:** MVP model production **complete**. Visual approval **complete** (7 of 7 categories). Technical validation **complete: 0 issues, 2 notes**. Roblox integration **not started**. Gameplay validation **pending**.

- **Approved set:** Starter Tire V002; Traffic Cone V001 (+ Bent Cone V001); Wooden Crate V002 (+ Crate Debris V002, 18 pieces); Wooden Fence V001 (+ Fence Debris V001, 10 new pieces plus 7 shared crate pieces); Boulder V002 (standard, jagged, rounded); Concrete Wall V001; Tire Repair Kit V002. Additional: Small Environmental Rocks V001 (2 pieces), kept as an **environment** asset, separate from the gameplay hazards.
- **Kit V001** is archived as an earlier prototype (superseded, every file kept). Other superseded versions (tire V001, crate V001 and debris V001, boulder V001) are likewise kept and are not in the import package.
- **Technical audit** (`Tools/audit-approved.mjs`; report `audit/final-audit.md` and `.json`): re-reads the saved files of all 10 models and the 3 collections and runs the 7 per-asset verifiers (296 checks, 0 failed). It checks dimensions, origin, axis, triangle counts (bbmodel = OBJ = GLB = FBX), geometry (no degenerate faces, loose vertices, reused edges or inward pieces), normals, texture mapping (UVs on swatch centres, texture embedded equals the file), exports, shared texture dependencies, debris pivots (all 30 pieces have independent pivots inside their own bounds and individual OBJ, GLB and MTL files), hitbox fit and missing or duplicate files. It was shown to fail on a deliberately damaged wall (wrong size, hitbox overflow, bad winding, export mismatch), so the clean result is meaningful.
- **Findings:** 0 issues. **Notes:** the rounded boulder (bounds centre -0.2 in y) and the bent cone (-0.049) sit slightly below the hitbox centre; recorded in the manifest, to check in the pilot. Documentation fixes made (no model touched): the registry named tire V001's file stem and the boulder's V001 palette and export list; corrected. The same palette and MTL files appear more than once inside Exports (kept; the import package stores each palette once).
- **Import package:** `Tire Runner Assets/ImportPackage/`: tires, breakables, hazards, pickups, debris, environment, textures (6 palettes, once each), `manifest.json`, `INDEX.md`, `IMPORT-CHECKLIST.md`. 142 files, approved versions only, FBX primary with GLB and OBJ fallbacks, one OBJ, GLB and MTL per debris piece, asset id placeholders, expected sizes, pivots, orientation and texture dependencies; verified against the sources with 0 problems. Built by `Tools/build-import-package.mjs`.
- **Final previews** (`Previews`): `mvp_collection_lineup_v002.png` (three-quarter, all seven), `final_lineup_front.png` (front view, shared ground line, real sizes), `final_collection_breakables.png`, `final_collection_hazards.png`, `final_collection_debris.png`, `final_collection_variants.png`, `final_collection_environment.png`. Nothing is rescaled to look alike.
- **Not done, by instruction:** no import, upload, publishing, placeholder replacement, gameplay code, hitbox, effect or new asset (no additional tire skins or environmental assets).
- **Next:** [[Roblox Batch Import Procedure]]; wait for the owner's explicit authorization.

## V005-A Roadside Infrastructure (2026-12-20, awaiting visual approval)
100 new models in `Tire Runner Assets`: `Infrastructure/V005-A/` (sources and README with specifications and placement rules), `Exports/Infrastructure/V005-A/`, previews in `Previews/Awaiting-Approval/Infrastructure/V005-A/` and `Previews/Awaiting-Approval/Mockups/V005-A/`. Reuses the approved downhill sign, triple chevrons, delineators, distance marker and crossarm pole. One shared 1024 atlas. Do not run organize-previews over these until approval. Not imported or tested in Studio.

## V005-B to V005-B-R4 (2026-12-21, visually approved, not integrated)
V005-B (108 models) and V005-B-R1 (61 revised, `_v002`, plus the R2 ravine terrace without FBX) are approved. R3 not approved. R4 waterfall approved as a prototype, built in code (`Tools/waterfall-r4.luau.part`); water C, A as fallback; grounded environments A, B, C, E, F approved. Preview bug fixed in R4: generated meshes had been placed raised by half their height. Records: `registry.json`. Not uploaded, not in the game. Standalone revisions closed.
