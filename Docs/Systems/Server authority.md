---
title: "Server authority"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-20
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

- The client drives its own tire, for responsive steering (changed 2026-12-01).
- The server holds the tire during the start delay, then hands over control.
- The server owns distance, collisions, score and cash.
- The server resets a tire that moves too fast.

## Implementation status (V004, 2026-12-20)

What the code does now, for the design owner to reconcile. It does not change the
design above. Built on a branch, tested automatically, not yet played by a person.

- The client still drives its tire. The server rebuilds the same road from the seed, tracks progress itself and keeps the speed check.
- One run at a time is unchanged; several players on the new road needs a decision (TR-DEC-29).
