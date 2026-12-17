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
Status: accepted (owner, 2026-12-17, approved as written)
Context: assets must replace placeholders without touching hitboxes, colliders, damage, score, wear or spawning.
Decision: a Roblox group owned by the project lead owns the experience and production assets wherever supported; a local pilot import and technical validation (Phase I1) comes before any production upload; original source files live in the shared Tire-Runner-Assets repository; Creative & Design owns asset standards; consolidated MeshPart `Visual` as a direct child of each obstacle Model, `GameConfig.Visuals.UseImportedModels` default off, hitbox snapshot guard rail, assets held in a hand-made `ReplicatedStorage.Assets` that Rojo does not map, templates versus ids decided after a pilot import.
Why: instant rollback and no gameplay risk; rejected: replacing placeholder code outright and mapping assets through Rojo (sync could delete them).
Consequences: needs the owner's explicit authorization, a clean committed repo baseline, and the pilot results before the rest; see [[Roblox Batch Import Procedure]].

## D-003 · 2026-12-17 · Phase gate: parallel development outside Core Gameplay
Status: accepted
Context: the team grows to seven (Creative & Design 2, Core Gameplay Engineering 3, Game Systems Engineering 2).
Decision: the one-phase-at-a-time rule applies to Core Gameplay Engineering. Creative & Design and Game Systems may work on approved future-phase foundations using mock data, placeholders, isolated modules or feature flags. Unfinished systems must not change the stable gameplay build or bypass the current phase's acceptance requirements.
Why: lets all teams work in parallel without breaking tested gameplay.

## D-004 · 2026-12-17 · Task management and repositories
Status: accepted
Decision: private GitHub repositories Tire-Runner-Game (source, Issues, technical discussion) and Tire-Runner-Assets (shared asset workspace); one private GitHub Project "Tire Runner — Development HQ" open to all seven members is authoritative for task assignment and progress; Obsidian/Quartz stays authoritative for design and technical specs; the Tire-Runner-Docs repo and Quartz site are retained. Protection of main with required review was requested but GitHub refused it on this plan for private repos, so review is a team rule until a paid plan or another option is chosen (task TR-DEC-22).

## D-005 · 2026-12-17 · Documentation ownership
Status: accepted
Decision: Creative & Design owns game design, art direction, asset standards and creative documentation; Core Gameplay owns core gameplay technical documentation; Game Systems owns supporting systems documentation; both engineering teams maintain shared architecture documentation; all members may add bug reports, testing documentation, implementation notes and changelogs; project leadership keeps authority over the roadmap, confirmed design decisions and changes to approved requirements. Claude and ChatGPT are development assistants, not exclusive documentation owners.

## D-006 · 2026-12-17 · Audio ownership
Status: accepted
Decision: audio production, selection and direction belong to Creative & Design; technical implementation belongs to the relevant engineering team.
