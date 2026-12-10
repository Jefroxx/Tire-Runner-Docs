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

**Phase:** 3
**Focus:** obstacles and impacts, PC first

## Working (and how it was verified)
- **[Verified]** Driving (speed, brake, steering, jump, bounce), animation and camera accepted by the user in Studio (2026-12-10).

- **[Verified]** Endless track and rebasing accepted by the user (2026-12-10).

## Built but untested
- **[Assumption]** Phase 1 passes stylua, selene, luau-lsp and rojo build.
- **[Experimental]** Obstacles and impacts (`ObstacleSpawner`, `ImpactService`, `ImpactController`), untested in Studio.
- **[Assumption]** Client and server detect hits separately; a graze could show an effect without HP change, or the reverse.
- Put off: mobile buttons and server speed check tests.

## Broken or blocked
- **[Assumption]** Open questions: speed cap vs upgrades, brake limit.

## Last checkpoint
none
