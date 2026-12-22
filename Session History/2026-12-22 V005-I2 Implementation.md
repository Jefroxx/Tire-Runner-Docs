---
title: "2026-12-22 V005-I2 Implementation"
type: checkpoint
project: "Tire Runner"
status: active
tags: [session]
last_updated: "2026-12-22"
verified: false
---
# 2026-12-22 · V005-I2 ravines and waterfalls

## Completed
Complete implementation (planner, carve, water, dressing, culvert), off by default. Review package `Documents\Tire Runner Reviews\V005-I2\`.

## Files modified
Game repo, branch `feature/v005-i2-water`, commit 78e9059 (local, not pushed). Rollback tag `pre-v005-i2`.

## Decisions
Matt authorized one implementation stage plus refinement, replacing the four phases and the I1-first gate.

## Status
Tested: 24 specs, lint, types, 100-seed placement, desktop Studio runs (details in the package's Reports).
Untested: human playtest, mobile, seam tolerance, 200-chunk geometry run, deliberate drive into a ravine.

## Unresolved
Tire can reach the ravine (the specification assumes it cannot). Rarer than target. About 8x collision parts in a ravine strip. I1 technical acceptance, peer review, rebasing hitch. `docs/HANDOFF.md` not updated.
Lesson: the harness camera does not exercise ground collision; drive with the real tire (attribute `Autopilot`) before calling terrain work done.

## Next action
Matt opens `Tire Runner Reviews\V005-I2\START_HERE.md`, playtests, and picks option A, B or C.

## Refinement (same day)

- Decision: ravines stay drivable; water has no gameplay effect.
- Water, banks, small cascades and collision count refined; results in the review package.
- Lesson: the test attribute `Autopilot` takes a route name ("main"), not `true`. Earlier "autopilot" runs did not steer.
- Lesson: tightening the carve's cut limit buries the water; the spec now counts water below its bed.
- Seam probe `tools/studio/seam-check.server.luau` must key chunks by `PathSeed`, not `TestSeed`.
- Next: Matt's playtest.
