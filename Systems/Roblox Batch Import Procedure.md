---
title: "Roblox Batch Import Procedure"
type: system
project: "Tire Runner"
status: proposed
tags: [project, assets, integration, procedure]
last_updated: "2026-12-17"
verified: false
---
# Roblox batch import procedure

> **PROPOSED PROCEDURE. NOTHING IN THIS NOTE HAS BEEN DONE.** No asset has been imported, uploaded, published or wired in, no placeholder was replaced, and no gameplay code, hitbox, collider or Rojo file was changed. Integration starts only when the owner explicitly authorizes it. All seven MVP categories are visually approved (2026-12-17).

Phase I1, the pilot with the Starter Tire, is prepared in [[Pilot Import I1 - Starter Tire]] (the owner chose the tire for the pilot instead of the crate). Related: [[Asset Integration Plan]] (architecture, effects, pilot checks, owner decisions), [[Asset Production]] (how the models were made), [[Import Manifest]]. The package is `Tire Runner Assets/ImportPackage/` (142 files; `manifest.json`, `INDEX.md`, `IMPORT-CHECKLIST.md`). The technical audit is `Tire Runner Assets/audit/final-audit.md` (0 issues, 2 notes).

**Legend.** **[M]** needs the owner in Roblox Studio (their account, import dialogs, publishing). **[A]** the agent can do it by editing files, running scripts or, when the Studio MCP is connected, `execute_luau`. **[M+A]** the agent prepares, the owner confirms or performs the account step. Things marked *(verify)* are believed from Roblox documentation or the plan and have not been tested here.

## 1. Who does what

| Operation | Who | Notes |
|---|---|---|
| Pilot import | **[M]** | Studio's Universal Importer (File > Import, Ctrl+M, or Asset Manager > Import). Observed by hand first. |
| Mesh scale verification | **[A]** if the Studio MCP is connected (`execute_luau` reading `MeshPart.Size`), else **[M]** | Compares with the manifest sizes. |
| Texture attachment | **[A]** (`TextureID` on the MeshPart) after **[M]** uploads the palette | One shared palette per family. |
| Asset publishing (upload) | **[M]**, or **[M+A]** through `open_cloud_invoke` | Uploads create permanent assets owned by the game's owner and enter moderation. The MCP route needs the folder approved in MCP Permissions and the owner's go-ahead per upload *(verify)*. |
| Asset ID registration | **[A]** | Write ids into `import-manifest.json`, `registry.json`, `ImportPackage/manifest.json`, `AssetManifest.luau`. |
| Rojo-compatible asset storage | **[M]** creates `ReplicatedStorage.Assets` in Studio; **[A]** verifies | Never mapped by Rojo. Dummy-folder survival test. |
| Placeholder visual replacement | **[A]** code, owner approval first | `VisualFactory` + `AssetManifest` under the already-mapped folders; behind a switch, default off. |
| Procedural destruction effects | **[A]** code, owner approval first; **[M]** play test | Client-side, pooled. |
| Pickup animation and collection effects | **[A]** code, owner approval first; **[M]** play test | HUD restored-HP readout is new client work (section 9). |
| Hazard cosmetic variants | **[A]** code, owner approval first | Independent hash of position. |
| Gameplay regression testing | **[A]** snapshots and the repo's `tests/` specs; **[M]** play test | |
| Mobile performance testing | **[M]** on a real device; **[A]** the Studio device simulator where available *(verify)* | |

## 2. Preconditions (before step 3)

1. **[M]** The owner authorizes integration, names the account or group that owns the assets, and picks the holding method after the pilot (templates or ids).
2. **[A]** A clean baseline in the game repo. On 2026-12-17 `git status` of `Roblox Tires` showed 8 modified and 8 untracked gameplay files (landscape, route, repair spacing work) that are not mine. Integration must start from a committed baseline, on its own branch, so a visual swap can be reverted cleanly.
3. **[A]** `node Tools/audit-approved.mjs` then `node Tools/build-import-package.mjs` report 0 problems.
4. **[A]** Record the guard-rail baseline: every obstacle type's Hitbox size, tags, attributes and the `GameConfig` values (Cone 2.4x3x2.4 Damage 2; Crate 4^3 Damage 4; Fence 10x3.5x1 Damage 7; Boulder 6^3 Damage 30 SpeedKept 0.6; Wall 12x6x2 Damage 50 SpeedKept 0.35; Repair 3^3 Heal 10).

## 3. Pilot asset import (**[M]**, observed)

Pilot set: crate + one debris piece, tire, crate debris FBX, bent cone, rounded boulder.
1. In Studio, File > Import (Ctrl+M). Settings to start from: **Scale Unit = Studs**, Anchored on. **Merge Meshes ON for consolidated visuals** (an FBX has one geometry per Blockbench element: the tire has 5, so it imports as several MeshParts unless merged; or use the single-mesh OBJ or GLB), **OFF for debris** (each piece must stay separate). Upload to Roblox off for the first local look, on only after the owner chooses the owning account. (Corrected 2026-12-17: an earlier version of this note said Merge Meshes off for everything.) Import `ImportPackage/breakables/crate_wooden_v002.fbx`.
2. Look at the result's hierarchy. An FBX is expected to arrive as a `MeshPart` directly inside the top-level `Model`; a GLB as a nested `Model` with one `MeshPart` per primitive. Do not assume; record what you see.
3. Import the palette `ImportPackage/textures/crate_palette_v002.png` as an image.
4. Repeat for the tire, the bent cone, the rounded boulder, and the crate debris FBX (does it split into independent MeshParts with per-piece pivots?). Compare with one per-piece OBJ import.
5. The importer can change scale, rotation, colours and anchoring; write down every difference from the manifest.
6. Outputs: observed sizes, pivots, orientation, texture result, and a short pilot report in the vault.

## 4. Mesh scale verification (**[A]** or **[M]**)

For each imported MeshPart compare `Size` with `expected_roblox_size_studs` in `manifest.json` (tire 3 x 7.199 x 7.199; cone 2.4 x 3 x 2.4; bent cone 2.4 x 2.903 x 2.4; crate 4^3; fence 10 x 3.5 x 1; boulders 6 x 6 x 6 and rounded 6 x 5.6 x 6; wall 12 x 6 x 2; kit 3 x 3 x 2.26). Pass when each axis is within 0.01. FBX was written at scale 100 so 1 unit = 1 stud; the audit confirmed the FBX sizes equal the model sizes. If the importer rescales, record the ratio and fix it with `Size` in `VisualFactory`, not by editing models.

Also record each part's centre against the mesh bounds centre. For the **rounded boulder** (-0.2 in y) and the **bent cone** (-0.049) the visual must be offset by `bounds_centre_offset_studs` to stay lined up with the hitbox *(verify)*.

## 5. Texture attachment (**[M]** upload, **[A]** assign)

Each family shares one 32 x 32 palette (tire, cone, crate + fence + their debris, stone for boulders and small rocks, concrete, repair kit). Set `TextureID` to the uploaded image, `Material` SmoothPlastic, `Color` white. Check that each facet shows its swatch, that flat shading survived, and that no swatch **bleeds** at mid and far distance (mip-mapping in a 4 x 4 palette). If it bleeds, test larger swatches or padding in the palette (a model change, so it needs owner approval).

## 6. Asset publishing and ID registration

1. **[M]** Upload with Upload to Roblox on (or **[M+A]** via the Open Cloud route after the owner approves the upload folder). Uploads are permanent and go through moderation; wait for approval before testing in a published place.
2. **[A]** Replace every `PLACEHOLDER_NOT_UPLOADED` with the real mesh and texture ids in `ImportPackage/manifest.json` and `import-manifest.json`; set `import_status` to "Imported"; add the ids to `src/shared/Config/AssetManifest.luau` once that file exists.
3. **[A]** Keep git the source of truth: the ids live in the manifest and `AssetManifest`, not only in the saved place.

## 7. Rojo-compatible asset storage

`default.project.json` maps only `src/shared`, `src/server` and `src/client`. Create `ReplicatedStorage.Assets` **by hand in Studio** (**[M]**), never mapped, never under `ReplicatedStorage.Shared` (it has a `$path`). Folders: Tires, Breakables, Hazards, HazardVariants, Pickups, Debris.Shared, Debris.Crate, Debris.Fence, Environment, Effects. Pilot test: put a dummy Folder there, disconnect and reconnect Rojo, confirm it survives; confirm `rojo build` and `rojo serve` still work *(verify)*. If templates are chosen, remember a place built with `rojo build` has none of them, so `VisualFactory` must fall back to the existing placeholders. If ids are chosen, load each mesh once with `AssetService:CreateMeshPartAsync` and cache it *(verify; `MeshId` is not assignable at runtime)*.

## 8. Placeholder visual replacement (**[A]**, after approval, behind `GameConfig.Visuals.UseImportedModels`, default off)

Recipe: a MeshPart named `Visual`, a **direct child** of the obstacle Model (because `setSeeThrough` and `shatter` only touch direct children), `Anchored`, `CanCollide`/`CanQuery`/`CanTouch` off, `Massless`, `CollisionFidelity` Box, `CFrame = hitboxCFrame * CFrame.new(boundsCentreOffset)`, `Size` from the manifest. The Hitbox, the `Obstacle` tag and the `Type` attribute are untouched. The swap point is the `builders` table in `ObstacleSpawner.build`; the tire replaces `Visual`, `Rim`, `SpokeA`, `SpokeB` in `TireFactory` while the `Collider`, `SpinMotor` and stats stay. Order: crate, cone, fence, boulder, wall, repair kit, tire, running the guard rail and a play test after each.

## 9. Effects (**[A]** code, approval first, all client-side and cosmetic)

- **Destruction (crate, fence):** one `EffectsController` Heartbeat loop integrates pooled debris MeshParts (no physics, collisions off). Crate shows about 8 to 12 of its 18 pieces, fence about 12 to 16 (10 new + the shared crate pieces), both with dust, 0.7 to 1.5 s, then fade or shrink. Replaces `shatter()`, which needs approval.
- **Cone tumble:** 70% intact, 30% bent cone, no debris.
- **Pickup (repair kit):** idle bobbing, a slow Y rotation of about one revolution per 4 to 6 s, a subtle green ground indicator, a soft green and white glow, occasional sparkles; on collection a quick flash and shrink **on a clone** (the existing code hides the collected pickup instantly), a green HUD readout of the **actual** HP restored, and a short mechanical sound. The readout needs the real health change reported to the client: new client work to agree first. The Hitbox never moves; Heal 10 and spawning are unchanged.
- **Hazard cosmetic variants:** boulder standard 40%, jagged 30%, rounded 30%, chosen from an independent hash of the obstacle position so the spawner's random sequence and therefore placement do not change. Random Y rotation only in 90-degree steps (arbitrary angles overhang the footprint by up to 6.6%). Needs approval; not implemented.
- **Mobile budget (starting numbers):** at most 48 live pieces on mobile, 96 on desktop, at most 3 simultaneous effects, pooled and capped, halved when frame time stays above 1/45 s.

## 10. Regression and performance testing

1. **[A]** Before and after each swap: Hitbox snapshot identical; `GameConfig` unchanged; same obstacle placement for the same seed (spawn determinism); the repo's existing `tests/*.spec.luau` pass.
2. **[M]** Play test: smash (crate, fence, cone), bump (boulder, wall), hazard feedback, repair pickup, results screen, and rollback with the switch off.
3. **[M]** Mobile: frame rate and memory with many obstacles and debris on a real phone (and the Studio device simulator where available).
4. Only after all of it: mark assets Integrated, then Tested, then Completed.

## 11. Rollback

Switch `UseImportedModels` off: the existing placeholders return with no other change. Assets, ids and the package stay.

## 12. Open items needing the owner

Asset-owning account or group; templates versus ids (after the pilot); approval to replace `shatter()`; approval of boulder variant selection and any hazard dust; the mobile debris caps; whether the HUD restored-HP readout is wanted; permission to upload through the MCP route.
