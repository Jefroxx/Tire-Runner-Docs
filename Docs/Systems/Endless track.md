---
title: "Endless track"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-10
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

| Item | Default |
| --- | --- |
| Corridor | 70 studs wide; falling off ends the run |
| Chunks | 250 studs long, 8–12° slope |
| Loaded chunks | 2 behind, 1 current, 5 ahead; pooled |
| Rebasing | Move the run world back to the origin around 10,000 studs |
| Fairness | 1.5 s warning (about 188 studs at top speed); always one reachable route |

## Proposed core design — awaiting approval

Build difficulty through readable arrangements rather than speed alone: first isolated obstacles, then optional reward routes, then combined hazards and terrain choices. Every encounter should allow at least one reachable safe path from the player's expected approach positions. A safe path can be less rewarding, but should not be a trap.

### Fairness check

The baseline warning is 1.5 seconds; at the documented 16 studs/s maximum lateral speed that allows at most 24 studs of sideways movement, and less while steering builds up. It is not enough to cross the entire 70-stud corridor. Keep the warning as a minimum, not a universal guarantee. Wider required moves need earlier visibility, shorter displacement or another reachable route. Verify actual steering, braking and jump behavior in Studio before setting encounter distances.

### Proposed difficulty progression

- Learn: isolated breakables, generous gaps, obvious safe routes.
- Build: reward clusters beside avoidable hazards.
- Master: mixed patterns with advance warning and a meaningful decision between safety and combo opportunities.

No fixed distance thresholds, new biome rules or generator implementation are approved by this proposal.

## Repair encounter placement

Approved direction: repair opportunities are rare and require deliberate player effort. Proposed placement rules: optional precision routes with advance visibility, reachable gaps and a safe bypass; never require unavoidable damage to collect a repair. Use the [repair pickup design](../Content/Obstacles.md#repair-pickups) for proposed spacing and restoration. Validate reachability against actual steering and speed, not just the minimum warning time.
