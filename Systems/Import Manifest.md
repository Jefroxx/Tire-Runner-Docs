---
title: "Import Manifest"
type: system
project: "Tire Runner"
status: proposed
tags: [project, assets, integration]
last_updated: "2026-12-17"
verified: false
---
# Import manifest (table form)

**PROPOSED, NOT USED YET.** Nothing is imported, uploaded or integrated, and every Roblox asset id is a placeholder. The authoritative machine-readable file is `Tire Runner Assets/import-manifest.json` (regenerate with `node Tools/make-import-manifest.mjs`); this table is a readable copy made from it on 2026-12-17. Plan: [[Asset Integration Plan]]. Paths are relative to the `Tire Runner Assets` folder (outside the repo and this vault).

**MVP approval:** 6 of 7 approved. Gate: integration starts only when all seven are visually approved and the owner explicitly authorizes it.

| Asset ID | Name | Version | Export (FBX) | Texture | Roblox size (studs) | Expected pivot | Intended instance | Proposed storage path | Mesh asset id | Texture asset id | Import | Integration | Testing |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| TR-TIR-001 | Starter tire (Old Tire) | v002 (approved) | Exports/Tires/tire_starter_v002.fbx (GLB, OBJ alongside) | Textures/tire_palette_v002.png | 3 x 7.199 x 7.199 | wheel centre; the visual spins about its own X axle | MeshPart named Visual (Part1 of the existing SpinMotor Motor6D) | ReplicatedStorage.Assets.Tires.OldTire (template) or built from AssetManifest | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-BRK-002 | Wooden crate | v002 (approved) | Exports/Destructibles/crate_wooden_v002.fbx (GLB, OBJ alongside) | Textures/crate_palette_v002.png | 4 x 4 x 4 | centre of the model = centre of the Hitbox | one consolidated MeshPart, direct child of the obstacle Model | ReplicatedStorage.Assets.Breakables.Crate | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-BRK-001 | Traffic cone | v001 (approved) | Exports/Destructibles/cone_traffic_v001.fbx (GLB, OBJ alongside) | Textures/cone_palette_v001.png | 2.4 x 3 x 2.4 | centre of the model = centre of the Hitbox (also a tumbling pivot) | one consolidated MeshPart, direct child of the obstacle Model | ReplicatedStorage.Assets.Breakables.Cone | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-BRK-001 variant | bent cone | v001/v002 (Visually approved) | Exports/Destructibles/cone_traffic_bent_v001.fbx | Textures/cone_palette_v001.png | 2.4 x 2.903 x 2.4 | centre of the Hitbox; bounds centre offset [0,-0.049,0] | MeshPart template cloned by the cone tumble effect | ReplicatedStorage.Assets.Breakables.ConeBent | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-BRK-003 | Wooden fence | v001 (approved) | Exports/Destructibles/fence_wooden_v001.fbx (GLB, OBJ alongside) | Textures/crate_palette_v002.png | 10 x 3.5 x 1 | centre of the model = centre of the Hitbox | one consolidated MeshPart, direct child of the obstacle Model | ReplicatedStorage.Assets.Breakables.Fence | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-HAZ-001 | Boulder | v002 (approved) | Exports/Hazards/boulder_rock_standard_v002.fbx (GLB, OBJ alongside) | Textures/stone_palette_v002.png | 6 x 6 x 6 | centre of the Hitbox | one consolidated MeshPart, direct child of the obstacle Model | ReplicatedStorage.Assets.Hazards.Boulder | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-HAZ-001 variant | boulder standard | v001/v002 (Visually approved) | Exports/Hazards/boulder_rock_standard_v002.fbx | Textures/stone_palette_v002.png | 6 x 6 x 6 | centre of the Hitbox | one consolidated MeshPart, direct child of the obstacle Model | ReplicatedStorage.Assets.HazardVariants.BoulderStandard | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-HAZ-001 variant | boulder jagged | v001/v002 (Visually approved) | Exports/Hazards/boulder_rock_jagged_v002.fbx | Textures/stone_palette_v002.png | 6 x 6 x 6 | centre of the Hitbox | one consolidated MeshPart, direct child of the obstacle Model | ReplicatedStorage.Assets.HazardVariants.BoulderJagged | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-HAZ-001 variant | boulder rounded | v001/v002 (Visually approved) | Exports/Hazards/boulder_rock_rounded_v002.fbx | Textures/stone_palette_v002.png | 6 x 5.6 x 6 | centre of the Hitbox; bounds centre offset [0,-0.2,0] | one consolidated MeshPart, direct child of the obstacle Model | ReplicatedStorage.Assets.HazardVariants.BoulderRounded | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-HAZ-002 | Concrete wall | v001 (approved) | Exports/Hazards/wall_concrete_v001.fbx (GLB, OBJ alongside) | Textures/concrete_palette_v001.png | 12 x 6 x 2 | centre of the model = centre of the Hitbox | one consolidated MeshPart, direct child of the obstacle Model | ReplicatedStorage.Assets.Hazards.Wall | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-PUP-001 | Tire repair kit | v001 (Awaiting visual approval) | Exports/Pickups/repairkit_tire_v001.fbx (GLB, OBJ alongside) | Textures/repairkit_palette_v001.png | 3 x 3 x 2.26 | centre of the model = centre of the Hitbox (also the pivot for the proposed slow Y spin) | one consolidated MeshPart, direct child of the obstacle Model | ReplicatedStorage.Assets.Pickups.RepairKit | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |
| TR-ENV-001 | Small rocks (2 pieces, preserved from Boulder V001) | v001 (approved) | Exports/Environment/rock_small_v001.fbx | Textures/stone_palette_v002.png | per piece, see debris.pieces | centre of each piece | MeshPart template for environmental decoration (not part of the MVP set) | ReplicatedStorage.Assets.Environment.SmallRocks | PLACEHOLDER | PLACEHOLDER | Not imported | Not integrated | Not tested |

## Debris (independently exportable, one OBJ and one GLB per piece, each centred on its own pivot)

| Collection | Pieces | Triangles | Folder | Proposed storage path | Reuses |
|---|---|---|---|---|---|
| Wooden crate | 18 | 502 | Exports/Destructibles/crate_wooden_debris_v002 | ReplicatedStorage.Assets.Debris.Crate (shared splinters, nail and corner chunk live in Debris.Shared) | - |
| Wooden fence | 10 | 358 | Exports/Destructibles/fence_wooden_debris_v001 | ReplicatedStorage.Assets.Debris.Fence | 7 crate pieces (5 splinters, corner chunk, nail) by reference |

Every debris piece has its own mesh asset id placeholder in the JSON. The 7 shared pieces live once in `Assets.Debris.Shared`.

## Notes
- FBX files are written by Blockbench with scale 100 (1 unit = 1 stud). The OBJ and GLB are fallbacks; the OBJ merges parts into one mesh, which is what a consolidated MeshPart needs.
- Hitboxes are not part of the models and are never touched.
- The JSON also holds triangle counts, axis orientation, dependencies and sha256 of each export.
