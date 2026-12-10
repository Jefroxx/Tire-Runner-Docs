---
title: "Tire Runner Current State"
type: state
project: "Tire Runner"
status: active
tags: [project, state]
last_updated: "2026-12-10"
verified: false
---
# Current State

**Phase:** 4.5.1
**Focus:** wider terrain and surface wear, PC first

## Working (and how it was verified)
- **[Verified]** Driving (speed, brake, steering, jump, bounce), animation and camera accepted by the user in Studio (2026-12-10).

- **[Verified]** Endless track and rebasing accepted by the user (2026-12-10).

- **[Verified]** Obstacles and impacts: positive play test (2026-12-10); low-speed bump and back-to-back hazards not separately confirmed.

## Built but untested
- **[Experimental]** Off-road boulders in open and hazardous stretches (`ShoulderLayout`, `ObstacleSpawner`), untested in Studio; placement passes `tests/ShoulderLayout.spec.luau`.
- **[Experimental]** Wider terrain, surface wear and surface readout (`ChunkManager`, `RunRules.advance`), untested in Studio.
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
