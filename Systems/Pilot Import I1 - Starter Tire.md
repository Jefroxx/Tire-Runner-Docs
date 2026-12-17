---
title: "Pilot Import I1 - Starter Tire V002"
type: system
project: "Tire Runner"
status: proposed
tags: [project, assets, integration, pilot]
last_updated: "2026-12-17"
verified: false
---
# Phase I1: pilot import of Starter Tire V002 (TR-TIR-001)

> **PREPARED, NOT PERFORMED.** The package and the instructions are ready. **No manual Studio step has been done**: nothing is imported, uploaded or published, no asset id exists, and no result below has been observed in Studio. The game repo was not changed (branch `asset-integration`, clean). Phase I2 (the remaining assets) does not start until the owner confirms the pilot.

Related: [[Roblox Batch Import Procedure]], [[Asset Integration Plan]], [[Asset Production]].

## 1. Pre-integration verification (done 2026-12-17)

| Check | Result |
|---|---|
| Seven MVP categories have approved versions | Yes: tire V002, cone V001 (+ bent), crate V002 (+ debris), fence V001 (+ debris), boulder V002 (3 variants), wall V001, repair kit V002 (V001 archived) |
| Final technical audit completed | Yes, re-run today: **0 issues, 2 notes** (`audit/final-audit.md`); 7 verifiers, 296 checks, 0 failed |
| Import package available | Yes: `Tire Runner Assets/ImportPackage/` (142 files); the pilot files match their sources (sha256) |
| Mesh exports and palette exist | Yes: `tires/tire_starter_v002.fbx` (primary), `.glb`, `.obj`, `.mtl`, `textures/tire_palette_v002.png` |
| Shared dependencies documented | Yes: the tire palette is used by the tire only (`manifest.json` `texture_dependencies`; audit "Shared textures") |
| Technical blockers | **None for the pilot.** Findings and risks are in section 5. |

Pilot asset facts (audit): 3 x 7.199 x 7.199 studs, 1,992 triangles, bounds centre (0, 0, 0), axle X, Y up, 5 elements (Rubber, Tread_Lugs, Rim, Hub, Spokes), texture 32 x 32 with 8 swatches, UVs on swatch centres, flat per-polygon normals, OBJ = GLB = FBX = 1,992 triangles.

## 2. Existing Roblox architecture (read-only inspection, 2026-12-17)

| Area | Finding | Effect on the pilot |
|---|---|---|
| Rojo | `default.project.json` maps only `src/shared`, `src/server`, `src/client` and an empty `ReplicatedStorage.Remotes`. Workspace is not managed by Rojo. `rojo build` (Rojo 7.7.1) succeeds on the branch, output to a scratch file, repo unchanged. | A test folder in **Workspace** is outside Rojo and safe. |
| Asset storage | No `ReplicatedStorage.Assets` exists in the repo or the project file. | Not needed for I1; created by hand in Studio in I2 (see the procedure). |
| `TireFactory.build` | Invisible ball `Collider` (Size 7 = `Tire.Radius` 3.5 x 2); placeholder `Visual` cylinder sized (2.85, 7.2, 7.2) with `Rim`, `SpokeA`, `SpokeB` welded to it; `Motor6D` named `SpinMotor` (Part0 = Collider, Part1 = Visual, default C0 and C1); `model.PrimaryPart = Collider`. | The imported tire is the future `Visual`. Its model is 3 x 7.199 x 7.199 (width equals `Tire.Width` 3; the placeholder was 2.85 plus a 3.1 rim). |
| `TireVisualController` | Finds `Collider` then `SpinMotor` **by name** in `workspace.ActiveRuns`; only sets `motor.Transform = lean/yaw * Angles(spin, 0, 0)`; spin is `velocity.Z / radius * dt`, so forward (toward -Z) is a **negative** turn about X. It never looks up `Visual` or its children. | A MeshPart named `Visual` needs no controller change. Tread direction must be judged in motion (I2). |
| Other references | Only `TireFactory.build` mentions `Visual`, `Rim`, `SpokeA`, `SpokeB`. | The later swap is confined to one function. |
| Hit detection | Uses `GameConfig.Tire.Width` and `Radius` (`ObstacleHit`, `ImpactService`, `TireDriveController`), not the visual. | The visual size cannot change a hit. |
| `ObstacleSpawner` | `builders` table for Cone, Crate, Fence, Boulder, Repair, Wall; each model has an invisible anchored `Hitbox` from `GameConfig` sizes. **No tire builder.** | Untouched in I1 and not used by the tire. |
| Gameplay workstream | The other workstream's 16 uncommitted files were committed as-is as baseline `75ccafa` on master (contents not reviewed by the assistant) and work is on `asset-integration`. | I1 edits nothing in the repo, so there is nothing to conflict with. |

## 3. What can be automated now, and what cannot

The Roblox Studio MCP tools are **not connected** in this session (the tool search found none), so nothing can be imported, inspected or uploaded from here.

| Operation | Automated now? |
|---|---|
| Export validation (dimensions, triangles, normals, UVs, texture, OBJ/GLB/FBX agreement, package integrity) | **Yes, done** |
| Repo architecture inspection, `rojo build` check | **Yes, done** |
| Pilot helper scripts written and parse-checked with stylua | **Yes, done** (`Tire Runner Assets/PilotKit/I1_StarterTire/`); not yet run in Studio |
| Import into Studio, mesh and texture upload, asset id retrieval, visual checks, Rojo reconnect test | **No: manual (owner).** Becomes automatable only if the Studio MCP is connected (and uploads would still need the owner's approval). |

## 4. Step-by-step for the owner (manual; nothing below has been done)

Files (relative to `Tire Runner Assets`): mesh `ImportPackage\tires\tire_starter_v002.fbx` (fallbacks `.glb`, `.obj` in the same folder); texture `ImportPackage\textures\tire_palette_v002.png`; helper scripts `PilotKit\I1_StarterTire\`. Option names vary a little between Studio versions; if one is missing or different, say so rather than guessing.

**Stage 0: prepare (5 minutes)**
1. Open the place with Rojo connected (branch `asset-integration`). Optional safety copy: File > Save to File As.
2. In the Explorer, insert a **Folder** into Workspace and name it `PilotImport`. All pilot objects go here; this is the temporary location. Rojo does not manage Workspace.

**Stage A: local import, nothing uploaded (no permanent asset, no account involved)**
3. File > Import 3D (or Ctrl+M) and pick `tire_starter_v002.fbx`. In the importer set: **Scale Unit = Studs**, **Anchored = on**, **Upload to Roblox = OFF**, Add to Workspace = on, Import as Package = off.
4. First import with **Merge Meshes = OFF**: the FBX holds 5 geometries (one per Blockbench element), so expect up to 5 MeshParts. Rename the result `Tire_FBX_Separate`, move it into `PilotImport`.
5. Import the same file again with **Merge Meshes = ON**. The game needs one MeshPart named `Visual`, so this is the result that matters. Rename `Tire_FBX_Merged`.
6. Repeat step 3 with `tire_starter_v002.glb` (a single mesh with an embedded texture; Merge Meshes as needed to get one MeshPart; name `Tire_GLB`) and with `tire_starter_v002.obj` (name `Tire_OBJ`). The FBX is tried first; GLB and OBJ are fallbacks.
7. For each result: select it, paste `PilotInspect.luau` into View > Command Bar, press Enter, and copy the Output to me. It prints the hierarchy and PASS/FAIL for size, pivot, PivotOffset and rotation.
8. **Texture, local:** import `tire_palette_v002.png` the same way (Upload OFF) and set the MeshPart's **TextureID** to it, Material = SmoothPlastic, Color = white. (An FBX from Blockbench carries no material link, so the texture is expected to be missing until you set it; the GLB may arrive with it. Please note which.)
9. **Look at it** (zoom close, then far) and compare with `Previews\tire_starter_v002_hero.png` and `..._sheet.png`: facets must look flat (not smoothed), swatch colours as below, tread lugs dark with a lighter edge, hub gold.
10. Select the best candidate, press **Run (F8)**, paste `PilotSpinRig.luau` into the command bar and watch 8 seconds: it should turn about its centre with no wobble or drift. Stop, and delete `PilotImport/SpinRig`.

**Stage B: upload and ids (permanent; do this only after Stage A looks right and you have chosen the owner account or group)**
11. Decide which creator owns the assets: the account you are signed in with, or the group that owns the experience. Uploads are **permanent**, cannot be deleted by Open Cloud (only from the Creator Dashboard) and go through moderation. Tell me before you upload.
12. Import `tire_palette_v002.png` with **Upload to Roblox ON**. It appears in View > Asset Manager > Images. Right-click > **Copy ID**. (If the texture later shows blank, tell me which id type you copied.)
13. Import the chosen mesh with **Upload ON** (same settings as Stage A). In Asset Manager > Meshes right-click > **Copy ID**; the MeshPart's `MeshId` property shows the same.
14. Set `TextureID` to `rbxassetid://<texture id>`. Wait for moderation if the image does not show yet.
15. Send me: the two ids, the mesh format and settings that worked, and the Output of `PilotInspect`. **I record them** in `import-manifest.json`, `ImportPackage/manifest.json` and the registry (I do not invent ids).
16. Optional, builds on step 13: paste `PilotCreateFromId.luau` after setting `MESH_ID` to test building the mesh from its id at runtime (holding method B).

**Stage C: Rojo compatibility (still no repo change)**
17. In `ReplicatedStorage` make a Folder `Assets` with one dummy Folder inside. Disconnect and reconnect Rojo (and optionally restart the server). Confirm `Assets` and `PilotImport` survive. Then delete the dummy, keep or remove `Assets` as you prefer.

**Where it stays:** the pilot tire remains in `Workspace.PilotImport`, unwired. The gameplay tire is not replaced.

## 5. Validation matrix (what is verified, what is prepared)

| Property | Expected | Status | How |
|---|---|---|---|
| Model dimensions | 3 x 7.199 x 7.199 (placeholder visual 2.85 x 7.2 x 7.2) | Export **verified** (bbmodel, OBJ, GLB, FBX at scale 100). Studio result **pending** | `PilotInspect` |
| Orientation | Y up, axle X, no importer rotation | Export **verified** (axle X). Studio **pending** | `PilotInspect` (Orientation), `PilotSpinRig` |
| Pivot alignment | Bounds centre (0, 0, 0) | Export **verified** (offset 0). Studio **pending** | `PilotInspect` (PivotOffset, pivot vs bounds centre), `PilotSpinRig` |
| Surface normals | Outward, unit, flat per polygon | Export **verified** (winding, OBJ normals unit and agree, FBX `ByPolygon`, GLB `NORMAL`). Studio **pending** | visual |
| Flat shading | Each facet one colour | Exported correctly; **pending** whether Roblox keeps it | visual close-up vs preview |
| Texture mapping | Each face on its swatch (UVs on swatch centres) | Export **verified** (0 off-centre UVs, 8 swatches, none transparent). Studio **pending** | visual; watch for swatch bleeding at distance |
| Colour accuracy | Swatches #2b2d35 #3d3f4a #8a95a4 #d3dae3 #ffb81c #f1ead2 #c6cedb #262a35 | Palette verified. Studio **pending**. Expect Roblox lighting to look brighter than the software previews. | visual vs `tire_starter_v002_hero.png` |
| Geometry integrity | 1,992 triangles, no holes or inverted faces | Export **verified** (0 degenerate, 0 loose, 0 reused edges, 0 inward) | Studio: triangle count not shown by a script; look for holes |
| Asset permissions | Mesh and texture owned by the experience's creator, load for other accounts | **Not testable yet** (needs upload) | open the published place as another account, in I2 |
| Rojo synchronization | Workspace pilot objects survive; `rojo build` works | `rojo build` **verified**; reconnect test **pending** | Stage C |

## 6. Findings and risks

1. **The FBX has 5 geometries and no material or texture link.** A plain FBX import is expected to give 5 MeshParts with no texture. For the single `Visual` MeshPart, import with **Merge Meshes ON** (or use the GLB or OBJ, which are single meshes). This corrects my earlier advice to import with Merge Meshes off, which is right only for debris. Whether merging keeps the flat normals and a centred pivot is part of what the pilot tests.
2. **GLB sampler:** the GLB asks for nearest-neighbour texture filtering (good for flat palette swatches); Roblox may ignore it, so swatch bleeding at distance is still the main texture risk.
3. **Width:** the model is 3 wide against the placeholder visual's 2.85 (rim 3.1); this matches `Tire.Width` and does not affect hits.
4. **Tread direction** (zigzag chevrons) can only be judged while rolling toward -Z; checked at the I2 swap, not in the pilot.
5. **Studio MCP not connected:** every Studio check is manual until it is.
6. The two pivot notes (rounded boulder -0.2, bent cone -0.049) are for I2; the tire's offset is exactly 0.

## 7. Integration tracker (actual progress, TR-TIR-001)

| Stage | State |
|---|---|
| Export validated | **Done** (2026-12-17) |
| Pilot instructions and helper scripts prepared | **Done** (not run in Studio) |
| Imported into Studio | **Not done** (owner) |
| Published (mesh and texture uploaded) | **Not done** (owner) |
| Asset ids registered | **Not done** (placeholders only) |
| Texture verified in Studio | **Not done** |
| Integration into the game (replace the placeholder `Visual`) | **Pending** (not part of I1) |
| Gameplay tested | **Not done** |

## 8. Restrictions kept in I1

The gameplay tire was not replaced; the ball collider, the Motor6D behaviour, tire physics and statistics are untouched; no other asset is imported; no destruction or pickup effect exists; no unrelated gameplay system was changed; `TireFactory`, `TireVisualController` and `ObstacleSpawner` were only read.

## 9. After the pilot

Owner confirms the results (or reports what differed), I record ids and findings, adjust the procedure and package if needed, and only then does Phase I2 begin.
