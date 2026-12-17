---
title: "Tire Runner Development Decisions"
type: decisions
project: "Tire Runner"
status: draft
tags: [project, decisions]
last_updated: "2026-12-10"
verified: false
---
# Development Decisions

Append-only, newest last. Format: [[Record Decision]].

## D-001 · 2026-12-17 · Approved assets ship as one de-duplicated import package
Status: accepted
Context: seven MVP categories are visually approved and the owner asked for an import-ready package of the approved versions only.
Decision: `Tire Runner Assets/ImportPackage/` holds only approved versions, organised by tires, breakables, hazards, pickups, debris, environment, textures; each palette is stored once and the copied MTL files point at it; the fence reuses 7 crate debris pieces by reference; the package is built and re-verified by script and lives outside the game repo and the docs vault.
Why: one source of truth for the batch import without duplicate textures or debris; rejected: copying every export folder as is (duplicates and old versions) and committing binaries to the docs repo.
Consequences: the package must be rebuilt (`Tools/build-import-package.mjs`) after any approved model changes; ids get written back into the manifests after upload.

## D-002 · 2026-12-17 · Batch integration is a visual-only swap behind a switch, starting from a pilot
Status: proposed
Context: assets must replace placeholders without touching hitboxes, colliders, damage, score, wear or spawning.
Decision: consolidated MeshPart `Visual` as a direct child of each obstacle Model, `GameConfig.Visuals.UseImportedModels` default off, hitbox snapshot guard rail, assets held in a hand-made `ReplicatedStorage.Assets` that Rojo does not map, templates versus ids decided after a pilot import.
Why: instant rollback and no gameplay risk; rejected: replacing placeholder code outright and mapping assets through Rojo (sync could delete them).
Consequences: needs the owner's explicit authorization, a clean committed repo baseline, and the pilot results before the rest; see [[Roblox Batch Import Procedure]].
