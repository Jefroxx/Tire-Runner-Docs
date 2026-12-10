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
| Durability | 100 to start; rolling wear and impact damage; existing 0.6 s hit cooldown (interaction with breakables needs review) |
| Distance score | 1 point per 10 studs forward |
| Combo | Starts x1, +1 every 3 smashes, cap x10; resets after 4 s or on damage (legacy rule; distinguish damage sources as proposed below) |

Point and damage values per object are on [Obstacles](../Content/Obstacles.md).

## Proposed core design — awaiting approval

- Surviving should earn a reliable distance score. Destruction should be the higher-skill path to larger scores, not a mandatory survival mechanic.
- Use the combo multiplier for smash points only, not passive distance or collected currency. This is a proposed clarification; the existing multiplier and timer values stay unchanged pending approval.
- Proposed award order: the successful smash receives the multiplier active immediately before the hit; every third smash then raises the multiplier for subsequent hits.
- Safe routes should remain valid even when taking one means letting a combo expire. Hazard damage should reset the combo; ordinary rolling wear and successful smash damage should not reset it (proposed clarification).
- Passive durability drain is now an approved requirement, as is HP loss from destructible impacts. Automatic regeneration is not approved; rare skill-earned repair pickups are approved.
- A run should communicate the cause of failure, distance, destruction score and best combo, followed by a clear restart option. Cash and unlocks are for the later progression phase.

### Balance checks

Compare a cautious run with a skilled destruction-focused run at similar distances. Verify that breakable spacing makes a 4-second combo window achievable without unsafe forced turns, and that hazard damage remains readable. Review the three-smash step and x10 ceiling after testing; no new tuning values are approved here.

## Approved durability mechanics

- The track remains endless, but rolling naturally consumes tire HP even without collisions.
- Approved target: a typical starter-tire run lasts 30–60 seconds of active gameplay, excluding countdown and results. This is a balance target, not a hard timer; skilled players can exceed it.
- Successful destruction consumes tire HP in exchange for score and combo opportunities.
- Solid hazards continue to deal damage. Zero HP or falling off ends the run.
- Rare repair pickups extend runs only when the player successfully navigates a challenging route. They must not make sustained infinite runs easy. See the [repair pickup design](../Content/Obstacles.md#repair-pickups).
- Physics-based handling combined with exaggerated arcade destruction is the approved gameplay direction.

## Proposed initial tuning — not approved or tested

The owner wants wear resistance retained and a higher base rolling wear rate than the earlier low-damage proposal. New candidate (not approved or tested): 200 starting HP and 5 HP per 100 studs, with percentage-based wear resistance. At zero resistance, this allows 4,000 collision-free studs, or about 53 seconds at an illustrative average speed of 75 studs/s. With 20–40 HP of impact damage, the estimate is about 43–48 seconds. Existing 100 HP baseline is not yet replaced. Candidate impact and repair amounts need joint review on the revised HP scale; see the obstacle catalog. The 30–60 second typical starter target remains approved.

Apply passive wear only during active movement in a run. Suggested scoring clarification: wear and successful smash damage do not reset combo; hazard damage and the existing four-second expiry do. Each successful smash should cost HP once even if another object was hit recently; review the existing hazard cooldown separately. Decide whether the final smash awards points before ending at zero HP (recommend yes). All these detailed rules and rates require approval and playtesting.
