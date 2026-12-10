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
| Cone | 5 | 2 |
| Crate | 25 | 4 |
| Fence | 50 | 7 |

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

At the approved base wear of 5 HP per 100 studs and zero resistance, a proposed 10 HP repair buys 200 studs (about 2.7 seconds at an illustrative 75 studs/s). A proposed 1,500-stud minimum spacing consumes 75 HP in rolling wear between opportunities, before impact damage. Revisit spacing and restoration for future upgraded tires; avoid net-positive durability loops. These numerical settings are not approved or tested.

### Proposed asset brief

TR-PUP-001: tire repair kit, one readable base model with a distinct repair symbol (e.g. wrench and tire patch), optional subtle glow and collection effect. Must read differently from coins and hazards at speed. Final art style and scale pending. No asset completion claimed.

### HP scale review — pending

The 200 starter HP candidate is withdrawn; retain the 100 HP starter baseline. Approved base wear is 5 HP per 100 studs. Candidate smash costs: cone 2 HP, crate 4 HP, fence 7 HP. Existing hazard defaults remain boulder 30 HP and wall 50 HP. Candidate repair stays 10 HP, restoring 200 studs at zero resistance. At the candidate 1,500-stud minimum spacing, base wear consumes 75 HP; review spacing and restoration at maximum resistance. Earlier balance examples are historical, not current candidates. Impact and repair numerical tuning remains unapproved.

Impact resistance is approved to reduce both successful smash HP costs and solid hazard damage. It does not alter passive wear or prevent falling off the track. The exact reduction formula, values and minimum effective damage remain open; obstacle base damage values are unchanged by this decision.

## Phase 3 collision tuning — recommended test candidates

Pending owner approval and Studio validation: below the existing 25 studs/s destruction threshold, a breakable is pushed or knocked aside without destruction, score, HP loss or combo increase; retain 90% of pre-impact forward speed once per contact episode. It remains eligible for a later qualifying impact. At or above the threshold, successful destruction retains 100% of pre-impact forward speed as an initial arcade tuning candidate, with normal smash HP cost and score. Cosmetic debris must not cause additional damage.

Boulder: retain 60% of pre-impact forward speed (40% loss), existing 30 HP base damage. Concrete wall: retain 35% (65% loss), existing 50 HP base damage. Apply slowdown once per distinct valid hazard impact, respecting the existing hit cooldown; do not repeatedly multiply speed during continuous overlap. Resume normal downhill acceleration afterward. Ensure collision resolution allows recovery without clipping or becoming trapped. Keep all values configurable; test actual impact behavior and revise with owner approval. These are recommendations, not verified implementation or finalized balance.

## Off-road encounter balance — approved initial testing direction

Reuse existing placeholder boulders on grass; retain their existing damage and slowdown. Target approximately 30–50% of road obstacle density per comparable area, configurable and subject to testing. Most destructibles remain on the road. Grass retains 1.25× rolling wear. Off-road should generally be less advantageous for sustained travel but useful for avoiding specific road hazards. Keep hazards readable and avoidable, leave viable re-entry routes, and vary density so not every detour contains a hazard. Future natural props (shrubs, fallen branches, small rocks, stumps and trees) and their individual damage/score values remain proposals, not part of this initial implementation.
