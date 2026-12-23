---
title: "Tire Runner Current State"
type: state
project: "Tire Runner"
status: active
tags: [project, state]
last_updated: 2026-12-23
verified: false
---
# Current State
**2026-12-23:** Tire Collection V008 (all 40 tires) is approved as the visual baseline; the V008.1 obstacle-reaction fix waits for approval. Obstacle, repair, combo, movement and most flagship sounds are approved (Dragonforge to be remade). The seven approved models and the approved sounds are uploaded to the Roblox group. Sounds are wired on game branch `feature/audio-v001` (off by default, not merged, partly playtested; clashes with main since the V005 merge and needs fixing before merging). Audio work is paused. Lobby and tire collection are not in the game. Lobby, tire and audio files are merged into the assets repo main. V005-I1 and I2 are merged into the game main (PRs 170, 184); ravines and compositions stay off by default.

**2026-12-22 (tires V002):** Tire Collection V002 (prestige redesign, animation and effects, [[Development Decisions]] D-015) is produced and waits for Matt's visual review: `local review package Tire-Collection-V002`. V001 is conditionally approved as the foundation and is preserved. Not integrated, uploaded or committed. Checkpoint: [[2026-12-22 Tire Collection V002]].

**2026-12-22 (tires):** Phase C Tire Collection V001 is produced (40 designs, [[Development Decisions]] D-014) and waits for Matt's visual review: `local review package Tire-Collection-V001`. Not integrated, uploaded or committed.

**2026-12-22 (newest):** Lobby V004 approved by Matt as the final creative baseline; the mountain summit lobby's creative development is complete. Handoff: `local review package Lobby-V004/Reports/HANDOFF.md`. Not integrated or uploaded. No V005 lobby pass. Waiting for the next creative phase. Checkpoint: [[2026-12-22 Lobby V004 Approved]].

**2026-12-22 (latest):** V005-I2 visually approved by Matt (abf65ae, pushed, draft PR 172 on top of 170). Not human-tested for gameplay, not technically accepted, not merged. Environment work is closed for now; the priority is a complete playable alpha (lobby, progression, full loop). Development report given to Matt; nothing new is being implemented. See [[Development Decisions]] D-011 and D-012.

**2026-12-22 (later):** V005-I2 (ravines and waterfalls) is refined on `feature/v005-i2-water` and waits for Matt's review; package `local review package V005-I2`. Matt chose drivable scenery with no water effect (Option A). Found while testing: V005-I1 itself has seam gaps up to 1.9 studs at a few chunk joins (not investigated). I1 technical acceptance and peer review stay open. Checkpoint: [[2026-12-22 V005-I2 Implementation]].

**2026-12-22:** V005-I1 combined (a2ff034 = terrain fixes fac6422 + step 2 15a10fb): **Matt visually approved it and completed a human gameplay playtest.** Technical acceptance, peer review and merge are still open, and nothing is merged, published or uploaded. Gates: see [[Development Decisions]] D-010 and the repo file docs/HANDOFF.md. V005-I2 (waterfall and ravine): direction approved 2026-12-22, specification final and awaiting approval, nothing built, Phase 1 waits for the V005-I1 technical gate and Matt: [[V005-I2 Specification]].

V005-I1 Combined a2ff034 is ready for human testing only. See [[2026-12-21 V005-I1 Combined]]. No main merge or publishing.
Terrain review R2 fac6422 supersedes the original PR 169 preview. See [[2026-12-21 Terrain stability]].
Terrain fix in draft game PR 169 based on main, separate from V005-I1. See [[2026-12-21 Terrain stability]] for results and integration.

## Environment art V005 (2026-12-21), newest
Visual approval is not technical validation, and neither is production integration. **Nothing from V005 is in the game or uploaded.**

| Round | What | Visual approval | Technical check | In the game |
| --- | --- | --- | --- | --- |
| V005-A, A-R1 | Roadside infrastructure, 100 models plus revisions | Approved (9.0/10) | File checks | No (TR-F-406) |
| V005-B | Natural environment, 108 models | Approved | File checks | No |
| V005-B-R1 | 61 revised models, environments A to F | Approved (D not) | File checks, Studio preview | No |
| V005-B-R2 | Ravine terrace, rejoin fix, integration plan | A, B, C, E, F approved; D rejected | Studio preview | No |
| V005-B-R3 | Waterfall terrain correction | Not approved | Studio preview | No |
| V005-B-R4 | Natural waterfall, grounding fix | **Approved as a prototype**; grounded A, B, C, E, F approved | Studio preview, seed 4040, one PC | No |

- Water: C (hybrid) failed the compatibility probe with the game unchanged; **A (mesh)** applies (D-008). A's real meshes are untested.
- Standalone environment revisions are **closed**.
- V005-I1 step 1 (planner, off by default) conditionally approved (2026-12-21); step 2 foundation approved and quality refinement built, awaiting visual approval: game pull request 168 (draft, stacked on 167), [specification](Systems/V005-I1%20Specification.md). Visible compositions are on the development branch only, off by default.
- Assets repo: pull request 3 (V005-B to R4) stacked on pull request 2 (V005-A); neither merged.

## V004 endless road (2026-12-20)
- Path-based generator: merged into `main` (game pull request 154, 2026-12-20) with no recorded review. **Not accepted:** still waiting for peer review (TR-F-401) and Matt's playtest (TR-T-014). Automated Studio tests only.
- Playable file: `local backup v004/Tire_Runner_V004_Production_Preview.rbxl` (owner's PC).
- Where the older lines below describe the straight track, they describe the Legacy build.

**Phase:** 4.5.6
**Focus:** alternative routes (detour, destruction, repair), waiting for a Studio test

## Working (and how it was verified)
- **[Verified]** Driving (speed, brake, steering, jump, bounce), animation and camera accepted by the user in Studio (2026-12-10).

- **[Verified]** Endless track and rebasing accepted by the user (2026-12-10).

- **[Verified]** Obstacles and impacts: positive play test (2026-12-10); low-speed bump and back-to-back hazards not separately confirmed.

- **[Verified]** Wider terrain, surface wear and off-road boulders accepted by the user (2026-12-10).

- **[Verified]** Curved road, including rebasing, accepted by the user (2026-12-10).

- **[Verified]** Dirt, gravel and rocky surfaces accepted by the user (2026-12-10).

- **[Verified]** Bumps, dips and uneven terrain, including the seam fix, accepted by the user (2026-12-17).

- **[Verified]** Curved landscape with the 25-stud collision floor accepted by the user (2026-12-17).

- **[Verified]** Variable terrain widths accepted by the user (2026-12-17).

## Forest Environment V003 (2026-12-20)
- **[Verified]** Built and tested by Claude in Studio on desktop; see [Forest Environment](Systems/Forest%20Environment.md). Now in `main` through pull request 154; visual review and playtest pending.

## Built but untested
- **[Experimental]** Alternative routes (`RouteLayout`, `RepairSpacing`, `ChunkManager`, `ObstacleSpawner`); tests and static checks pass, untested in Studio.
- **[Assumption]** Phase 1 passes stylua, selene, luau-lsp and rojo build.
- **[Experimental]** Batch combo rule, progress readout and floating points (`RunRules.smashAll`, `RunHud`), untested in Studio.
- **[Assumption]** Run loop, HUD and results: owner played them; restart and death cases not individually confirmed.
- **[Verified]** Run rules pass `tests/RunRules.spec.luau` (standalone Luau, 2026-12-10).
- **[Assumption]** Client and server detect hits separately; a graze could show an effect without HP change, or the reverse.
- Put off: mobile buttons and server speed check tests.

## Broken or blocked
- **[Assumption]** Open questions: speed cap vs upgrades, brake limit.

## Last checkpoint
none
