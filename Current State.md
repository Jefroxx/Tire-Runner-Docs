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

**Phase:** 2
**Focus:** endless track, PC first

## Working (and how it was verified)
- **[Verified]** Driving (speed, brake, steering, jump, bounce), animation and camera accepted by the user in Studio (2026-12-10).

## Built but untested
- **[Assumption]** Phase 1 passes stylua, selene, luau-lsp and rojo build.
- **[Experimental]** Endless pooled track and rebasing (`src/server/Services/ChunkManager.luau`, `TireMovementService`), untested in Studio.
- **[Assumption]** Rebasing relies on track moves and the remote arriving in the same frame; check for a flicker.
- Put off: mobile buttons and server speed check tests.

## Broken or blocked
- **[Assumption]** Open questions: speed cap vs upgrades, brake limit.

## Last checkpoint
none
