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

Proposed Phase 5 design: tires and durability upgrades can increase maximum HP or reduce rolling wear. Keep a positive wear rate and meaningful destruction costs so progression extends runs without removing the risk/reward loop. Exact upgrade effects, prices and caps remain undecided; the existing cash and cost formulas are unchanged.
