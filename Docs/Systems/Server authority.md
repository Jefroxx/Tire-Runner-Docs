---
title: "Server authority"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-10
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

- The client drives its own tire, for responsive steering (changed 2026-12-01).
- The server holds the tire during the start delay, then hands over control.
- The server owns distance, collisions, score and cash.
- The server resets a tire that moves too fast.
