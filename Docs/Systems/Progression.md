---
title: "Progression"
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
| Cash | `floor(score / 10 × tire income multiplier) + coins picked up` |
| Upgrades | Levels 0–10, cost `floor(250 × 1.5^level)` |

## Durability progression

Approved core direction: rolling wear and destruction limit each run even when hazards are avoided. This creates a reason to progress toward longer runs.

Proposed Phase 5 design: tires and durability upgrades can increase maximum HP or reduce rolling wear. Keep a positive wear rate and meaningful destruction costs so progression extends runs without removing the risk/reward loop. Other upgrade effects, prices and caps remain undecided; the existing cash and cost formulas are unchanged.

Approved starter target: typical runs of 30–60 seconds, not a hard time cap. Proposed later typical durations: early game 60–90 seconds, mid game 90–150 seconds, late game 2–4 minutes, endgame 4+ minutes. Later targets are not approved and should be reviewed against replay pacing, track capacity and playtest data.

## Wear resistance — approved stat direction

Retain wear resistance as a meaningful tire stat; increase the underlying rolling wear rather than removing this stat. Proposed distinction: durability increases maximum HP (protects against all HP loss), whereas wear resistance reduces passive rolling wear only (not smash or hazard damage). Candidate calculation: effective rolling wear = base rolling wear × (1 − wear resistance percentage). Example resistance values of 0%, 20%, 40% reduce the approved base 5 HP per 100 studs to 5, 4, 3 HP respectively. At 100 HP and no impacts or repairs, these correspond to 2,000, 2,500 and about 3,333 studs. Retain 100 starter HP; the owner rejected increasing HP merely to offset wear. Higher maximum HP can remain a progression benefit, with specific values pending. Preserve fractional HP internally as a design requirement for fair percentage effects; display rounding is a UX choice. Base wear of 5 HP per 100 studs is approved; the starter upgrade curve and its percentage-based calculation are approved; innate resistance stacking, global caps, other tire stats and upgrade costs remain pending. Recheck repair availability against the lowest attainable effective wear so recovery cannot sustain an indefinite run.

## Approved wear resistance upgrade curve

Levels 0–10 grant cumulative percentage resistance as follows. Apply the resistance to passive rolling wear only, using the approved base of 5 HP per 100 studs. These are approved design values, not tested implementation.

| Level | Cumulative resistance | Effective wear per 100 studs |
| --- | --- | --- |
| 0 | 0% | 5.00 HP |
| 1 | 10% | 4.50 HP |
| 2 | 18% | 4.10 HP |
| 3 | 25% | 3.75 HP |
| 4 | 31% | 3.45 HP |
| 5 | 36% | 3.20 HP |
| 6 | 40% | 3.00 HP |
| 7 | 44% | 2.80 HP |
| 8 | 47% | 2.65 HP |
| 9 | 49% | 2.55 HP |
| 10 | 50% | 2.50 HP |

At 100 HP, zero innate resistance, no impacts and no repairs, the starter tire reaches 2,000 studs at level 0 and 4,000 studs at level 10. Diminishing percentage-point gains make the earliest purchases especially meaningful. Higher-tier tires may have innate wear resistance (approved direction); exact values, how innate and upgraded resistance combine, and overall resistance caps remain open. The 50% figure is the starter upgrade curve endpoint, not a confirmed global cap. Maintain positive wear and validate repair balance, affordability and run duration. No new upgrade cost formula is approved here.

## Impact resistance — approved stat direction

Impact resistance reduces HP loss from successful destruction and solid hazard collisions, not passive rolling wear or falling off the hill. Endurance builds prioritize wear resistance and exploration; destruction builds prioritize impact resistance and combo scoring. Both should be viable reward paths, subject to economy balancing.

Proposed percentage-based calculation: effective impact damage = base impact damage × (1 − impact resistance). Proposed cumulative upgrade levels 0–10: 0%, 8%, 15%, 21%, 26%, 30%, 33%, 36%, 38%, 39%, 40%. This is a candidate curve, not an approved cap or tested tuning. Retain fractional damage internally; avoid zero-cost destruction. Innate impact resistance and stacking rules remain open.

## Speed — approved stat direction

Speed is a high-risk, high-reward statistic rather than a direct distance or durability bonus. Faster travel reduces real-time reaction windows and consumes distance-based wear faster per second, but does not increase wear per stud. Handling, grip, impact resistance, wear resistance and durability provide complementary ways to manage these risks. Intended benefits include faster access to combo opportunities, more momentum, potentially longer jumps and more runs per unit time. Heavier speed-gated breakables and speed-dependent impact damage are candidate mechanics, not approved numerical rules. Exact speed upgrade curve, tire-specific speed limits and reward balance remain open. Preserve existing movement tuning until approved and tested.

## Handling and grip — approved distinction

Handling improves responsiveness to steering input; grip improves traction and predictability across surfaces. Off-road travel is approved with additional rolling wear, making terrain specialization meaningful. Proposed: grip moderates surface handling penalties, while wear resistance reduces rolling HP loss including off-road wear; neither should erase all tradeoffs. Exact stat curves, surface interactions and innate tire bonuses remain open.
