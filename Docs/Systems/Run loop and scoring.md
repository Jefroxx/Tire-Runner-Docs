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
| Durability | 100 to start; base rolling wear 5 HP per 100 studs; impact damage; existing 0.6 s hit cooldown (interaction with breakables needs review) |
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
- Approved base rolling wear: 5 HP per 100 studs before wear resistance, with 100 starter HP retained.
- Successful destruction consumes tire HP in exchange for score and combo opportunities.
- Solid hazards continue to deal damage. Zero HP or falling off ends the run.
- Rare repair pickups extend runs only when the player successfully navigates a challenging route. They must not make sustained infinite runs easy. See the [repair pickup design](../Content/Obstacles.md#repair-pickups).
- Physics-based handling combined with exaggerated arcade destruction is the approved gameplay direction.

## Proposed initial tuning — not approved or tested

The owner approved 5 HP per 100 studs and retained 100 starter HP. This replaces the 3 HP candidate; no compensating HP inflation. At zero resistance, collision-free distance is 2,000 studs (about 27 seconds at an illustrative 75 studs/s), or 1,600 studs (about 21 seconds) after 20 HP impact loss. This exposes a potential conflict with the approved 30–60 second typical starter target. Measure real speed, impacts and repairs in Studio before deciding whether to revise the duration target or other tuning. The starter wear resistance upgrade begins at 0% and reaches 50% at level 10, as approved in [Progression](Progression.md). Higher-tier innate resistance and total caps remain open. The wear rate is approved for design but not yet verified in gameplay.

Apply passive wear only during active movement in a run. Suggested scoring clarification: wear and successful smash damage do not reset combo; hazard damage and the existing four-second expiry do. Each successful smash should cost HP once even if another object was hit recently; review the existing hazard cooldown separately. Decide whether the final smash awards points before ending at zero HP (recommend yes). All these detailed rules and rates require approval and playtesting.

## Approved damage-source distinction

Wear resistance affects passive rolling wear; impact resistance affects successful smash damage and solid hazard damage. Neither prevents the run ending when the tire falls off the hill. See [Progression](Progression.md) for the proposed impact resistance curve. Exact collision costs and combo reset rules remain pending.

## Off-road wear

Approved: traversing off-road terrain increases rolling wear relative to the normal main route. Leaving the road does not itself end a run. Proposed formula: effective wear = 5 HP per 100 studs × surface wear multiplier × (1 − effective wear resistance). Candidate multipliers: normal route 1.0, grass 1.25, dirt/gravel 1.5, rough rock 2.0. Surface multipliers and application of resistance to the extra wear remain pending approval. For curved and branching routes, propose measuring actual grounded travel for wear, while keeping forward downhill progress for distance scoring and biome gates; validate against jumping exploits and path geometry. No changes to approved base HP or wear.
