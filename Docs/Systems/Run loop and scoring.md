---
title: "Run loop and scoring"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-20
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

Run states: Lobby → Countdown → Running → Ending → Results.

| Item | Default |
| --- | --- |
| Durability | 100 to start; base rolling wear 5 HP per 100 studs; impact damage; existing 0.6 s hit cooldown (interaction with breakables needs review) |
| Distance score | 1 point per 10 studs forward |
| Combo | Starts x1, +1 every 3 destroyed objects, cap x10; resets after 4 s without destruction or solid hazard contact |

Point and damage values per object are on [Obstacles](../Content/Obstacles.md).

## Core design — approved rules and remaining proposals

- Surviving should earn a reliable distance score. Destruction should be the higher-skill path to larger scores, not a mandatory survival mechanic.
- Approved: use the combo multiplier for smash points only, not passive distance or collected currency.
- Approved award order: each distinct destroyed object counts toward progression; simultaneous objects receive the multiplier active before the impact batch, and earned increases apply to subsequent impacts.
- Safe routes should remain valid even when taking one means letting a combo expire. Solid hazard contact resets the combo; ordinary rolling wear and successful smash damage do not (approved).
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

Apply passive wear only during active movement in a run. Approved scoring clarification: wear and successful smash damage do not reset combo; solid hazard contact and the existing four-second expiry do. Each successful smash should cost HP once even if another object was hit recently; review the existing hazard cooldown separately. A successful fatal smash awards its normal multiplied score before ending the run at zero HP. Include the award in the results; no new destruction scores after the run ends. This is the accepted design rule, matching the reported implementation. Independent smash HP charging and other unresolved tuning still require confirmation and playtesting.

## Approved damage-source distinction

Wear resistance affects passive rolling wear; impact resistance affects successful smash damage and solid hazard damage. Neither prevents the run ending when the tire falls off the hill. See [Progression](Progression.md) for the proposed impact resistance curve. Exact collision costs remain subject to tuning. Combo reset rules are approved: solid hazard contact or four seconds without destruction resets the combo; passive wear and successful smash damage do not.

## Off-road wear

Approved: traversing off-road terrain increases rolling wear relative to the normal main route. Leaving the road does not itself end a run. Proposed formula: effective wear = 5 HP per 100 studs × surface wear multiplier × (1 − effective wear resistance). Approved Phase 4.5 test multipliers: normal road 1.0, grass 1.25, dirt/gravel 1.5, rough rock 2.0. Application of resistance to extra wear and precise distance measurement remain pending approval. For curved and branching routes, propose measuring actual grounded travel for wear, while keeping forward downhill progress for distance scoring and biome gates; validate against jumping exploits and path geometry. No changes to approved base HP or wear.

## Approved combo counting and feedback

Count each unique successfully destroyed object once, including multiple objects destroyed in a simultaneous impact. Duplicate contact callbacks do not count. At x1, two simultaneous crates award 50 destruction points and advance progress to 2/3; a later third crate awards 25 and unlocks x2 for the next impact. A batch of three crates at x1 awards 75 and unlocks x2. Apply all batch score awards at the pre-batch multiplier, then advance progression by the number of distinct destroyed objects; cap at x10. Refresh the four-second expiry after successful destruction; a reset clears the multiplier and partial progress, not previously earned score. Show multiplier and progress toward next multiplier, a visible expiry bar and floating destruction score feedback. More elaborate sound and effects are deferred to polish. Exact technical grouping of simultaneous impacts is for development to determine and test. Owner reported Phase 4 completed; actual implementation of these refinements is not verified.

For initial surface testing, a zero-resistance starter loses 5, 6.25, 7.5, 7.5 and 10 HP per 100 studs on road, grass, dirt, gravel and rocky ground respectively. Surface changes should update the temporary HUD; no additional one-time HP charge simply for crossing a surface boundary. Preserve fractional HP internally. Test with the existing starter configuration before adding advanced grip physics.

## Implementation status (V004, 2026-12-20)

What the code does now, for the design owner to reconcile. It does not change the
design above. Built on a branch, tested automatically, not yet played by a person.

- Score rule unchanged. Distance is progress along the route driven, never decreases, and grows at most 1.6 studs per stud rolled, so reversing and circling earn nothing.
- New run end: "Left the course".
- With presets B and C, ground rolled off every route without gaining distance also wears the tire.
