---
title: "Asset Integration Plan (batch import into Roblox)"
type: system
project: "Tire Runner"
status: proposed
tags: [project, assets, integration, plan]
last_updated: "2026-12-17"
verified: false
---
# Asset integration plan (batch import into Roblox)

> **PROPOSED ARCHITECTURE. NOTHING IN THIS NOTE IS IMPLEMENTED.**
> No asset has been imported, uploaded or wired in. No gameplay code, hitbox, Rojo file or place file was changed. This note only records the plan and what the repo looks like today. Integration starts only when **all seven MVP assets are visually approved and the owner explicitly authorizes it**.

Related: [[Roblox Batch Import Procedure]] (the exact step-by-step procedure and who does what), [[Asset Production]] (how models are made and approved), [[Import Manifest]] (the per-asset table), `Tire Runner Assets/import-manifest.json` (the machine-readable manifest, authoritative), `Tire Runner Assets/registry.json`.

## 1. Where things stand (read from the repo on 2026-12-17, read-only)

| Fact | Where | Why it matters |
|---|---|---|
| Rojo maps only three source folders: `src/shared` to `ReplicatedStorage.Shared`, `src/server` to `ServerScriptService.Server`, `src/client` to `StarterPlayerScripts.Client`. `ReplicatedStorage.Remotes` is an empty Folder. Workspace and Lighting are not in the project file (Studio owns them). | `default.project.json`, `CLAUDE.md` | New Luau files inside those three folders appear in Studio with no project-file change. |
| Each obstacle is a `Model`: an invisible anchored `Hitbox` Part (the `PrimaryPart`, sized from `GameConfig.Obstacles.Types[name].Size`) plus placeholder Parts added by `builders[name]`. It is tagged `Obstacle` with a `Type` attribute. | `ObstacleSpawner.build` | The swap point is the `builders` table. The Hitbox is never touched. |
| Hits are detected by sweeping the Hitbox (`ObstacleHit.sweep`), on the client in `ImpactController` and separately on the server in `ImpactService`. | `ImpactController`, `ImpactService` | Visual meshes must never take part in hit tests. |
| Breakables today: `shatter()` clones the model's **direct child** Parts (except the Hitbox) at 0.6 size, flings them without collision, `Debris` removes them after 1 s, and the original is hidden with `LocalTransparencyModifier = 1`. Hazards: `setSeeThrough(0.6)` then restored after `HazardFadeTime`, plus camera shake and HUD. Repairs: `setSeeThrough(1)` plus a HUD flash. | `ImpactController` | `setSeeThrough` and `shatter` only look at **direct children** of the model, so an imported visual must be a direct-child MeshPart (or those helpers get updated later, with approval). |
| Tire: `TireFactory` builds an invisible ball `Collider` (the physics), a `Visual` cylinder with `Rim`, `SpokeA` and `SpokeB` welded to it, and a `Motor6D` named `SpinMotor` (Part0 = Collider, Part1 = Visual). `TireVisualController` sets `motor.Transform` (lean and spin about X). | `TireFactory`, `TireVisualController` | The imported tire replaces `Visual` and its Rim and Spokes. The Collider, the motor and all stats stay. |
| Placeholder sizes: Cone 2.4 x 3 x 2.4, Crate 4 x 4 x 4, Fence 10 x 3.5 x 1, Boulder 6 x 6 x 6 (a plain ball), Wall 12 x 6 x 2, Repair 3 x 3 x 3. Gameplay values seen: Cone Damage 2 Score 5; Crate 4 and 25; Fence 7 and 50; Boulder Damage 30, SpeedKept 0.6. | `GameConfig` | The visual models were built to these boxes; none of these numbers change. |

## 2. Principles (owner decisions)

1. Imported models replace **only the visual components** of the placeholders. Hitboxes, colliders, physics, scoring, damage, wear, durability and obstacle spawning behaviour are preserved exactly.
2. Intact obstacles are **consolidated visual meshes** (one MeshPart each, from the OBJ or GLB). Destruction debris stays **independently instantiable** (one mesh per piece).
3. Every cosmetic effect is client-side, independent of gameplay authority, and adds no gameplay collisions or damage.
4. No folder structure that conflicts with the Rojo project or that Rojo could overwrite or delete on sync.
5. Nothing is assumed to work until the pilot import has tested it (see section 7).

## 3. Proposed asset library (PROPOSED)

### 3.1 Studio side: one library folder

`ReplicatedStorage.Assets` (created by hand in Studio; **not** mapped by Rojo). Everything the client may need is in `ReplicatedStorage` because effects run on the client and the server builds obstacles from the same templates.

| Folder | Holds |
|---|---|
| `Assets.Tires` | Starter tire (template named after the `TireConfig` key, `OldTire`); future tire tiers |
| `Assets.Breakables` | Crate, Cone, Fence, and the bent cone (impact visual only) |
| `Assets.Hazards` | Boulder (primary), Wall |
| `Assets.HazardVariants` | Cosmetic boulder variants (standard, jagged, rounded) |
| `Assets.Pickups` | Repair kit |
| `Assets.Debris.Shared` | Pieces reused across assets: 5 splinters, corner chunk, nail |
| `Assets.Debris.Crate` | The 18 crate debris pieces |
| `Assets.Debris.Fence` | The 10 new fence debris pieces |
| `Assets.Environment` | Small rocks and later decorations (not MVP) |
| `Assets.Effects` | Particle emitter templates, effect presets |

### 3.2 Repo side: code only, inside the existing Rojo paths

| Proposed file | Role |
|---|---|
| `src/shared/Config/AssetManifest.luau` | Mesh and texture ids, expected sizes, bounds-centre offsets, version, per asset. Mirrors `import-manifest.json`. |
| `src/shared/Visuals/VisualFactory.luau` | Returns a configured visual MeshPart for a type, or `nil` when the asset is missing (the caller then builds the existing placeholder). Used by `ObstacleSpawner` and `TireFactory`. |
| `src/client/Effects/*.luau` | `EffectsController`, `DebrisPool`, `DustBurst`, `CrateBreak`, `FenceBreak`, `ConeTumble`, `HazardImpact`, `RepairKitFx`. |

No change to `default.project.json` is needed. These files land under the three folders that are already mapped.

### 3.3 Two ways to hold the meshes (decide after the pilot)

- **A. Templates.** MeshParts imported by hand into `ReplicatedStorage.Assets` and cloned. Simple and robust. Risk: the templates live only in the saved place, not in git, and a place built with `rojo build` has none of them. So `VisualFactory` must fall back to the placeholders when a template is missing.
- **B. From ids.** `AssetManifest` holds mesh and texture ids; `VisualFactory` loads each mesh once at startup with `AssetService:CreateMeshPartAsync` and caches it. Everything is in git and there are no manual instances. Risk: the API and permission behaviour must be confirmed (`MeshId` is not assignable on a script-created MeshPart, which is why this call is needed).
- In both cases the ids are recorded in `AssetManifest` so git remains the source of truth.

### 3.4 Rojo safety rules

1. Never map a `$path` onto `ReplicatedStorage.Assets`, and never place assets under `ReplicatedStorage.Shared` (it has a `$path`, so unknown children there may be deleted on sync).
2. Leave `Assets` out of `default.project.json`. If it is ever declared, declare it as `$className: Folder` with `$ignoreUnknownInstances: true`.
3. Believed from the Rojo docs, to be **verified in the pilot**: instances in the project file that have no `$path` ignore unknown children by default, which is why a hand-made folder under `ReplicatedStorage` should survive a sync.
4. Pilot test: put a dummy Folder under `ReplicatedStorage.Assets`, disconnect and reconnect Rojo, confirm it survives.

## 4. Import manifest (PROPOSED, generated, not yet used)

`Tire Runner Assets/import-manifest.json`, regenerated by `Tools/make-import-manifest.mjs` from `registry.json` and the saved model files (it measures size, triangles and bounds from the models, and records sha256 of each export). The table form is in [[Import Manifest]].

| Requirement | Where it is recorded |
|---|---|
| Editable Blockbench source, FBX, GLB fallback, OBJ fallback, palette texture | `source_bbmodel`, `exports`, `texture` |
| Dimensions in studs, triangle count, version, approval status | `dimensions_studs`, `triangles`, `approved_version`, `approval_status` |
| Origin, pivot, axis orientation | `origin`, `pivot`, `axis_orientation`, plus `bounds_centre_offset_studs` |
| Dependencies on shared textures or debris | `dependencies`, `texture.shared_with`, `debris` |
| Asset id, name, export and texture paths, expected size and pivot | the same fields |
| Intended Roblox instance type, proposed storage path | `roblox.instance_type`, `roblox.proposed_storage_path` |
| Mesh and texture asset id placeholders | `roblox.mesh_asset_id`, `roblox.texture_asset_id` (all `PLACEHOLDER_NOT_UPLOADED`) |
| Import, integration, testing status | `import_status`, `integration_status`, `testing_status` (all "Not ..." today) |

Current manifest state: **7 of 7 MVP assets approved** (all categories, 2026-12-17). Earlier in production it read 6 of 7 (tire V002, crate V002 with debris, cone V001 with bent variant, fence V001 with debris, boulder V002 with its three variants, concrete wall V001). The repair kit V002 is the last asset; it is made and awaiting approval (V001 passed initial review with revisions and is kept; the manifest entry points at V002). The small rocks are an approved non-MVP environmental asset.

**Pivot warning:** Roblox is believed to centre a MeshPart on the middle of its mesh **bounds**, not on the model origin. For the tire, crate, cone, fence and the standard boulder the two coincide. For the **rounded boulder** (top at +2.6, offset -0.2 in y) and the **bent cone** they do not, so the visual must be offset by `bounds_centre_offset_studs` to stay lined up with the hitbox. To be confirmed in the pilot.

## 5. Integration approach: visual-only swap (PROPOSED)

**Common recipe for an obstacle visual** (`VisualFactory`):

- A MeshPart named `Visual`, a direct child of the obstacle Model, `Anchored = true`, `CanCollide = false`, `CanQuery = false`, `CanTouch = false`, `Massless = true`, `CollisionFidelity = Box`.
- `CFrame = hitboxCFrame * CFrame.new(boundsCentreOffset)`; `Size` set from the manifest, which keeps it in studs even if the importer scales the mesh.
- `TextureID` = the shared palette, `Material = SmoothPlastic`, `Color = white`.
- The existing placeholder code stays as the fallback when the asset is missing.
- Hitbox untouched; the `Obstacle` tag and `Type` attribute untouched.

**Guard rail (proposed):** before and after the swap, snapshot every obstacle type's Hitbox size and offset, tags, attributes and the `GameConfig` values, and fail the check if anything differs.

| Asset | Swap |
|---|---|
| Tire | Replace `Visual`, `Rim`, `SpokeA` and `SpokeB` with one MeshPart named `Visual`; keep `Collider`, `SpinMotor` and every stat. Its pivot is the wheel centre, so the existing spin about X is unchanged. The Blockbench `roll_test` animation is **not** used. |
| Crate, Fence | One consolidated MeshPart. Debris is separate (section 6). |
| Cone | One consolidated MeshPart (intact). The bent cone is used only by the tumble effect. |
| Boulder | One consolidated MeshPart. The three approved variants are cosmetic, proposed 40% standard, 30% jagged, 30% rounded. Random Y rotation, if used, should be in 90-degree steps (arbitrary angles overhang the hitbox footprint by up to 6.6%; see the boulder note in Asset Production). Variant selection is **not implemented** and needs approval first; when built it should come from an independent hash of the obstacle position so the spawner's random sequence, and therefore obstacle placement, does not change. |
| Wall, Repair kit | Same recipe once approved. |
| Effects | Replace `shatter()` in `ImpactController` with the effect modules below (this touches gameplay-adjacent client code but no rule; needs approval). |

## 6. Procedural effects plan (PROPOSED, all client-side and cosmetic)

**Shared infrastructure.** One `EffectsController` with a single `Heartbeat` loop integrates every live piece by hand (position, velocity, gravity, angular velocity). Pieces are plain MeshParts with `CanCollide`, `CanQuery` and `CanTouch` off, so there is no physics cost and no way to collide or hurt. Pieces come from pools and are recycled, not created and destroyed.

**Budget for mobile (starting numbers, to be tuned):** at most 48 live debris pieces on mobile and 96 on desktop; at most 3 simultaneous destruction effects; pool size equals the cap; if the cap is full the effect is skipped or reduced rather than queued; piece counts are halved when the frame time stays above 1/45 s or the graphics quality is low; particle bursts are small and use pooled emitters with `Emit`, not new instances; pieces farther than a set distance from the camera are not spawned; every effect ends by fading or shrinking and returns to its pool; `ImpactController.reset` and the end of a run clear everything. Effects never read or write HP, score, speed or hit state.

| Effect | Proposed behaviour (numbers are the owner-reviewed proposals) |
|---|---|
| **Wooden crate destruction** | Immediate on a valid smash. About 8 to 12 visible pieces from the 18 (a mix of boards, frame pieces and splinters). Forward and outward scatter, randomized tumbling, a small wood-coloured dust burst, about 0.7 to 1.2 s, fade or shrink before cleanup. |
| **Traffic cone tumble** | 70% intact cone, 30% bent cone. Knocked forward and outward, randomized tumbling about its centre pivot, about 0.8 to 1.2 s, fade or shrink. No debris. |
| **Wooden fence destruction** | About 12 to 16 pieces (subject to performance testing), wider outward scatter than the crate, randomized tumbling, pieces near the impact scatter more aggressively, a slightly stronger wood dust burst, about 1 to 1.5 s, fade or shrink. |
| **Hazard impact feedback** | The see-through fade, camera shake and HUD stay as they are (governed by the gameplay system). Optional cosmetic additions to consider: a short rock dust puff and a few small stone chips (reusing the small rocks) for about 0.6 s. Needs approval; the wall would need its own chip asset. |
| **Repair kit idle** | Owner-proposed: gentle vertical bobbing, slow Y rotation (about one revolution every 4 to 6 seconds), a subtle green ground indicator, a soft green and white glow and occasional lightweight sparkles. Kits near the camera are updated by one shared loop and paused when far away; sparkles pooled and capped for mobile. The Hitbox never moves. |
| **Repair kit collection** | Owner-proposed: a quick flash and shrink (played on a clone, because the existing code hides a collected pickup instantly with `setSeeThrough`), green HUD feedback showing the actual restored HP (needs the real health change reported to the client: new client work, to be agreed), and a short mechanical repair sound. Collection rules, Heal 10 and spawning are unchanged. |

## 7. Pilot import (PROPOSED; to run before any full import)

Nothing here is assumed to work. In particular, Blockbench animation export and automated importing are **not** assumed; the first import is done by hand with Studio's Asset Manager (Bulk Import) and observed. Automation through the Studio MCP or Open Cloud is only considered afterwards, and only if it is shown to work.

**Owner decision 2026-12-17: Phase I1 pilots the Starter Tire V002 first** (see [[Pilot Import I1 - Starter Tire]]); the rest of this pilot set follows in Phase I2. **Pilot set:** (1) the **crate** with one debris piece and the crate palette (scale, orientation, texture, flat shading); (2) the **tire** (pivot and the `SpinMotor`); (3) the crate debris **FBX** (does it split into independent MeshParts with correct per-piece pivots, and does the per-piece OBJ import match?); (4) the **bent cone** and the **rounded boulder** (the bounds-centre offset).

| Check | Pass when |
|---|---|
| Mesh scale | `MeshPart.Size` reads the manifest size (for example the crate 4 x 4 x 4, the tire 3 x 7.2 x 7.2); FBX scale 100 gives 1 unit = 1 stud |
| Orientation | Y up, front +Z, tire axle on X, with no extra rotation applied by the importer |
| Pivot | The imported part's centre equals the bounds centre; the offset to the model origin is as the manifest says |
| Texture mapping | Each facet shows its palette swatch; no swatch bleeding at mid and far distance (mip-mapping could blend neighbouring swatches in a 32 x 32 palette); if it bleeds, test larger swatches or padding |
| Material appearance | SmoothPlastic plus the palette matches the Blockbench preview in Studio lighting; flat shading is kept (the exported normals survive) |
| Mesh integrity | Triangle count matches the manifest; no inverted faces or holes |
| Roblox asset permissions | Meshes and textures upload under the account or group that owns the experience; they load for another account in a published test place |
| Rojo compatibility | The dummy-folder test (3.4) passes; `rojo build` and `rojo serve` still work; the new Luau files appear in Studio |
| Both holding methods | Templates (3.3 A) and `CreateMeshPartAsync` (3.3 B) both work, or one is chosen and the reason recorded |
| Hitbox safety | The Hitbox snapshot (section 5) is identical before and after |

**Outputs:** the mesh and texture ids written into `import-manifest.json` and `AssetManifest`, `import_status` set to "Imported (pilot)", and a short pilot report in the vault.

## 8. Batch rollout order (PROPOSED)

0. Owner authorizes integration (all seven approved).
1. Pilot import (section 7); fix anything it finds.
2. Owner decisions (section 9).
3. Upload and import everything; fill the manifest.
4. Add `AssetManifest` and `VisualFactory`; swap the visuals with a switch (proposed `GameConfig.Visuals.UseImportedModels`, default off until tested) so the placeholders can come back instantly.
5. Add the effects one at a time, starting with the crate; run the guard rail and a play test after each.
6. Test matrix: hitbox snapshot, spawn determinism (same placement as before), smash, bump, hazard, repair, results screen, mobile frame rate and memory, rollback.
7. Only then mark assets Integrated, then Tested, then Completed.

## 9. Decisions needed from the owner

1. Which account or group will own the uploaded assets.
2. Templates (3.3 A) or ids (3.3 B), after the pilot.
3. Approval to replace `shatter()` with the effect modules.
4. Whether variant selection for the boulder and the hazard dust and chips are wanted.
5. The debris caps for mobile.
6. Whether the repair kit and wall models change any of the proposals above once designed.

## 10. Proposed versus implemented

| Item | State |
|---|---|
| Asset library layout, `AssetManifest`, `VisualFactory`, effect modules | **Proposed**, not written |
| `import-manifest.json` and `Tools/make-import-manifest.mjs` | **Implemented** (a data file and a script outside the game repo; it changes no model and no game file) |
| Any import, upload, id, visual swap or effect | **Not done** |
| Models and exports for approved assets | **Implemented** (see [[Asset Production]]) |
| `Tire Runner Assets/ImportPackage/` (142 files, approved versions only, shared textures stored once) and `audit/final-audit.md` | **Implemented** (2026-12-17; files outside the game repo; nothing imported) |
| [[Roblox Batch Import Procedure]] | **Written, proposed**, nothing executed |

## Temporary in-memory pipeline (2026-12-18)

Development and testing only; D-002 unchanged, no production uploads. The server makes empty placeholders and each device builds the approved models in memory. Needs the experience setting Allow Mesh / Image APIs. How it works, fallbacks and regeneration: `tools/studio/README.md` in the game repo.
