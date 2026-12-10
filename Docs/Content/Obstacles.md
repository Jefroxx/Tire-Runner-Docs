---
title: "Obstacles"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-10
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

MVP set. GDD suggested defaults, not tested balance.

## Breakables

| Object | Points | Proposed HP cost per successful smash |
| --- | --- | --- |
| Cone | 5 | 1 |
| Crate | 25 | 3 |
| Fence | 50 | 5 |

Minimum impact speed to smash: 25 studs/s.

## Hazards

| Object | Damage |
| --- | --- |
| Boulder | 30 |
| Concrete wall | 50 |


## Gameplay roles

Breakables are intentional targets that reward successful impacts at the existing minimum smash speed. Hazards are obstacles to avoid: they deal damage and slow the tire. A breakable scores only once. Successful destruction also costs tire HP (approved); the individual HP costs above are proposals, not tested or approved tuning. Exact slow-down and low-speed impact behavior are not specified here.

Obstacle placement must respect the [endless track fairness rules](../Systems/Endless%20track.md), including a reachable route and sufficient warning. Do not assume the player can instantly change lanes: steering is free and has weight.

## MVP model requirements

The following is a proposed production brief for the five existing obstacle types. It does not add new gameplay mechanics or alter the points and damage above. Model counts and visual treatments are recommendations, not completed assets.

| ID | Asset | Required base model | Proposed additional visual pieces | Readability |
| --- | --- | --- | --- | --- |
| TR-BRK-001 | Traffic cone | One cone with broad base | Detached cone or simple tumble visual | Bright orange, recognizable silhouette |
| TR-BRK-002 | Wooden crate | One closed crate | Broken boards and splinters | Clearly wooden, compact target |
| TR-BRK-003 | Wooden fence | One fence section with posts | Detached rails and posts | Wide but visibly fragile |
| TR-HAZ-001 | Boulder | One solid rock | Optional shape variants after the base is accepted | Heavy, irregular silhouette |
| TR-HAZ-002 | Concrete wall | One wall section | No broken variant required for MVP | Solid, broad, distinct from wooden fence |

All five base assets may use simple Roblox Parts during testing. Final style, dimensions and material palette remain subject to approval. Debris is visual only unless a later design explicitly changes that rule.

## Proposed encounter patterns

- Starter: isolated cone or crate in a wide, readable stretch.
- Choice: optional breakable target beside a clear safe route.
- Hazard: single boulder or wall with sufficient room to steer around it.
- Mixed: breakables near hazards to create a deliberate risk/reward choice.

These are design proposals, not a request to change the current spawner. Avoid patterns that require an impossible last-second turn or obscure a hazard behind a breakable.

## Model review checklist

- [ ] Recognizable at gameplay camera distance.
- [ ] Distinct breakable versus hazard silhouettes.
- [ ] Scale reviewed against the actual tire and track in Studio.
- [ ] Breakable intact and impact visuals are distinguishable.
- [ ] No extra gameplay behavior inferred from cosmetic debris.

## Repair pickups

**Approved:** rare, effort-based tire repair pickups. Collection must reward deliberate maneuvering rather than automatic travel or luck alone.

### Proposed tuning and behavior — pending approval

| Property | Candidate |
| --- | --- |
| Restoration | 10 HP, capped at maximum tire HP |
| Availability | At most one opportunity per 1,500 studs; not guaranteed |
| Collection | Direct contact during an active run; consumed once |
| Storage | None; instant restoration |
| Combo | No multiplier increase or reset |

Place pickups on optional, clearly visible precision routes. Example: steer through a narrow but reachable gap between hazards, or choose a longer lateral approach that requires early positioning. Missing the pickup must leave a viable safe route. Do not require taking guaranteed damage. No automatic regeneration or post-death revival from pickups.

At the proposed wear of 2 HP per 100 studs, 10 HP buys 500 studs (about 6.7 seconds at an illustrative 75 studs/s). A 1,500-stud minimum spacing would consume at least 30 HP in rolling wear between opportunities, before impact damage. Revisit spacing and restoration for future upgraded tires; avoid net-positive durability loops. These numerical settings are not approved or tested.

### Proposed asset brief

TR-PUP-001: tire repair kit, one readable base model with a distinct repair symbol (e.g. wrench and tire patch), optional subtle glow and collection effect. Must read differently from coins and hazards at speed. Final art style and scale pending. No asset completion claimed.

### HP scale review — pending

The latest wear candidate is 200 starter HP and 5 HP per 100 studs before resistance; these numbers are not approved. The earlier repair example above uses the old 100 HP / 2 HP wear candidate and should not be used as the latest balance estimate. At the new candidate rate, 10 HP restores 200 studs at zero resistance; a proposed 20 HP alternative restores 400 studs. Review repair amount and spacing jointly with maximum resistance. Example impact scaling for discussion only: cone 2 HP, crate 6 HP, fence 10 HP, boulder 60 HP, wall 100 HP, preserving the prior candidate damage fractions at 200 HP. No existing impact defaults are replaced until approved.
