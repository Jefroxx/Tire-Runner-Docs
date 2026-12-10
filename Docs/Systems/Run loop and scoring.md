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
