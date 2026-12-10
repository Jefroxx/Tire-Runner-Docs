---
title: "Run loop and scoring"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-10
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

Run states: Lobby → Countdown → Running → Ending → Results.

| Item | Default |
| --- | --- |
| Durability | 100 to start; 0.6 s damage cooldown after a hit |
| Distance score | 1 point per 10 studs forward |
| Combo | Starts x1, +1 every 3 smashes, cap x10; resets after 4 s or on damage |

Point and damage values per object are on [Obstacles](../Content/Obstacles.md).

## Proposed core design — awaiting approval

- Surviving should earn a reliable distance score. Destruction should be the higher-skill path to larger scores, not a mandatory survival mechanic.
- Use the combo multiplier for smash points only, not passive distance or collected currency. This is a proposed clarification; the existing multiplier and timer values stay unchanged pending approval.
- Proposed award order: the successful smash receives the multiplier active immediately before the hit; every third smash then raises the multiplier for subsequent hits.
- Safe routes should remain valid even when taking one means letting a combo expire. The existing damage reset makes choosing a dangerous reward route consequential.
- Do not add passive durability drain or automatic healing for the initial MVP design proposal. The existing damage and fall failure conditions remain the baseline.
- A run should communicate the cause of failure, distance, destruction score and best combo, followed by a clear restart option. Cash and unlocks are for the later progression phase.

### Balance checks

Compare a cautious run with a skilled destruction-focused run at similar distances. Verify that breakable spacing makes a 4-second combo window achievable without unsafe forced turns, and that hazard damage remains readable. Review the three-smash step and x10 ceiling after testing; no new tuning values are approved here.
