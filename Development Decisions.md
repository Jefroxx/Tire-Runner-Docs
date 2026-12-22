---
title: "Tire Runner Development Decisions"
type: decisions
project: "Tire Runner"
status: draft
tags: [project, decisions]
last_updated: 2026-12-22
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
Decision: private GitHub repositories Tire-Runner-Game (source, Issues, technical discussion) and Tire-Runner-Assets (shared asset workspace); one private GitHub Project "Tire Runner — Development HQ" open to all seven members is authoritative for task assignment and progress; Obsidian/Quartz stays authoritative for design and technical specs; the Tire-Runner-Docs repo and Quartz site are retained. Protection of main with required review is not used: GitHub requires a paid plan for private repositories and the owner decided (2026-12-17) not to buy one for now. See D-007.

## D-005 · 2026-12-17 · Documentation ownership
Status: accepted
Decision: Creative & Design owns game design, art direction, asset standards and creative documentation; Core Gameplay owns core gameplay technical documentation; Game Systems owns supporting systems documentation; both engineering teams maintain shared architecture documentation; all members may add bug reports, testing documentation, implementation notes and changelogs; project leadership keeps authority over the roadmap, confirmed design decisions and changes to approved requirements. Claude and ChatGPT are development assistants, not exclusive documentation owners.

## D-006 · 2026-12-17 · Audio ownership
Status: accepted
Decision: audio production, selection and direction belong to Creative & Design; technical implementation belongs to the relevant engineering team.

## D-007 · 2026-12-17 · Manually enforced development rules instead of branch protection
Status: accepted (owner, 2026-12-17)
Context: GitHub branch protection and required reviews are unavailable on private repositories without a paid plan.
Decision: no GitHub Pro and no branch protection for now. The team follows mandatory development rules in CONTRIBUTING.md in the game repository, which is authoritative for technical and process rules: no direct or force pushes to main; approved-issue-only work; tasks claimed before starting; one branch per task named by Task ID; a pull request for every change to main; at least one non-author reviewer; only designated reviewers merge and nobody merges their own work; an approval matrix that keeps game design, balancing, approved mechanics, creative direction and production releases with project leadership while routine technical changes are peer-reviewed; a Definition of Done; accountability for AI-generated code; no credentials in the repository; an accurate Project. Designated reviewers are defined by role (Creative & Design: Project Lead and Creative Partner; Core Gameplay: two technical reviewers; Game Systems: both developers) with GitHub usernames pending assignment; regular team development starts when the project lead finishes task TR-D-011. PR #96 (the setup PR) was merged under a one-time project lead exception.
Why: seven people can work in parallel without spending money, and the project lead is not a bottleneck for routine changes.
Consequences: enforcement is by the team and by reverting violations; revisit if a paid plan is bought. Quartz carries only an onboarding page that links to CONTRIBUTING.md and must not copy its rules.

## D-008 · 2026-12-21 · Waterfall water: hybrid, with mesh fallback
Status: accepted (owner, 2026-12-21)
Context: V005-B-R4 showed mesh, Terrain water and hybrid versions.
Decision: C (Terrain water pool and stream, mesh fall). A (all mesh) if C is not compatible with procedural generation. The R4 waterfall is a visual prototype; the standalone environment revision cycle is closed.
Why: C looked best up close; A has no dependency on Terrain.
Consequences: before D is integrated, C must survive origin rebasing (Terrain does not move with models), chunk cleanup, ground riding raycasts and the game-wide Terrain water colour. Failing any of these selects A.

## D-009 · 2026-12-21 · V004 merged without review: recorded exception
Status: accepted (owner)
Context: pull request 154 reached main with no review.
Decision: do not revert for that reason. Retrospective peer review and Matt's playtest are still required before V004 counts as accepted. V005-I1 step 1 may proceed meanwhile, behind flags.

## D-008 update · 2026-12-21
The compatibility probe failed hybrid water with the game unchanged (rebase voxel alignment, ground ray hits water), so under D-008 mesh water (A) applies. See [[V005-I1 Specification]].

## D-008 update 2 · 2026-12-21
Owner selected A (stylized mesh water). Origin rebasing is not to be modified to support hybrid water.

## D-010 · 2026-12-22 · Agent roles and approval gates
Status: accepted (owner, 2026-12-22)
Decision: Claude Code is the primary implementation agent; Codex is the secondary refinement agent (fixes, regression tests, review, performance, cleanup); ChatGPT helps with design and visual review; Matt is final approval. One agent per branch at a time. Visual approval, human playtest, technical acceptance, peer review and merge are recorded as separate gates. Shared handoff: docs/HANDOFF.md in the repo.
Why: less duplicated work and AI usage, continuity.
Consequences: V005-I1 combined carries visual approval and a human playtest only; it is not technically accepted or merged.

## D-011 · 2026-12-22 · V005-I2 visually approved; environment work closed
Status: accepted (owner, 2026-12-22)
Decision: the refined V005-I2 (abf65ae, feature/v005-i2-water) is visually approved. Water stays decorative (no damage, slowdown or obstacle). Keep current placement and spacing and the V005-I1 compositions. No further major waterfall, ravine or forest iteration; only confirmed gameplay-breaking bugs.
Not covered: no human gameplay test of this version, no technical acceptance, peer review or merge.

## D-012 · 2026-12-22 · Priority: complete playable alpha
Status: accepted (owner, 2026-12-22)
Decision: game systems, progression, replayability and the full loop come before more environment content. Guiding loop, subject to approved design: walkable mountain-top lobby with the Roblox character, access tires and upgrades, start a run from the mountain, run, results, rewards, return to the lobby, upgrade, run again. New mechanics or changes to approved gameplay are discussed with Matt first. Ordinary features use one implementation and review cycle, not staged approvals.
Deferred, not resolved: waterfall foam, splash, mist, ripples and audio; cliff and rock model refinement; vegetation and rock placement; more compositions and biomes; ravine collision optimization unless a problem is shown; origin rebasing hitch; mobile optimization and testing. Terrain holes, missing ground, broken collision and loading failures in ordinary play are still fixed when found.
For design (ChatGPT): the lobby direction was "proposed, awaiting approval" in Docs/Design/Overview; Matt stated it as the guiding loop on 2026-12-22.

## D-013 · 2026-12-22 · Lobby V004 is the approved design baseline
Status: accepted (owner, 2026-12-22)
Decision: Lobby V004 is the final creative and visual baseline for the mountain summit lobby, including the lobby and forest lighting. The lowest graphics quality appearance is accepted for now as a known limitation for later device testing. No V005 or further visual refinement cycle.
Not covered: no production integration, upload, publish or merge; those need separate approval.

## D-014 · 2026-12-22 · Tire Collection V001: confirmed creative brief
Status: accepted (owner, 2026-12-22) for the brief; the 40 produced designs await visual review
Confirmed: 40 collectible tire designs including the approved Starter Tire V002; creative roster of Common 10, Uncommon 10, Rare 8, Epic 6, Legendary 4, Mythic 2 (not drop probabilities); no gameplay advantages; original stylized low-poly motorsport art, more fantastical at higher rarity; one standard rolling diameter; readability from the downhill camera is a main acceptance criterion; effects stay removable and restrained. This phase is art only.
Experimental technical choices (not decisions): one shared colour atlas; separate meshes for glow and moving parts; rolling radius 3.6 as measured from the Starter; the effect prototypes; wide protrusions beyond the current hit width on higher rarities; triangle budgets as proposed (some tires exceed them).
Not covered: integration, uploads, crates, inventory, statistics or monetization.

## D-015 · 2026-12-22 · Tire Collection V001 foundation accepted; V002 brief
Status: accepted (owner, 2026-12-22) for the brief; the V002 work awaits visual review
Confirmed: V001 is conditionally approved as the foundation (kit, rarity distribution, lower-rarity direction). Legendary and Mythic must break from the rubber-and-rim formula and read as prestigious even with effects off; signature animations and event reactions are cosmetic only; standard rolling diameter and pivot stay; recordings are needed to approve animation.
Experimental (not decisions): node-based rig; wear overlays and preview condition thresholds; 3.4 stud solid width; floating pieces beyond it; effect prototypes; triangle targets.
Not covered: integration, uploads, gameplay, crates, inventory or monetization.
