---
title: "Tire Runner Current State"
type: state
project: "Tire Runner"
status: active
tags: [project, state]
last_updated: "2026-12-20"
verified: false
---
# Current State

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

## Forest Environment V002 (2026-12-20)
- **[Verified]** Built and tested by Claude in Studio on desktop; see [Forest Environment](Systems/Forest%20Environment.md). V001 was sent back for major revision. Uncommitted on `asset-integration`; review of V002 pending.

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
