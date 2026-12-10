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
