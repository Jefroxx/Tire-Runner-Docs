---
title: "Tire Runner Known Bugs"
type: bugs
project: "Tire Runner"
status: draft
tags: [project, bugs]
last_updated: 2026-12-22
verified: false
---
# Known Bugs

## Open
| ID | Symptom | Repro | Suspected cause / tried | Found |
|---|---|---|---|---|
| Seam gaps | Chunk joins exceed the 0.005-stud specification, up to 1.88 studs | tools/studio/seam-check.server.luau, five seeds, 206 chunks | Same with and without ravines, so inherited from V005-I1. Targeted Codex task; do not reopen terrain generation | 2026-12-22 |
| V005-I2 fast entry | A fast, deep entry climbs far up the hillside; one run did not return | Ravines on, seed 6, hard steer, brake released early | Not diagnosed; try by hand | 2026-12-22 |
| V005-I1 combined | Transient late terrain and offset readings | Studio tracker 1,000 studs/s, seed 1 off and 3/5 on for missing samples | Isolated 1 off and 3 on repeats had zero misses. Review replication during rebases and check scenic bounds. | 2026-12-21 |
| PR 169 R2 | Daylight under fork and tree on road | Seed 4040 at 2700 and 3230 | Two gaps closed in Studio, no overlap in sampled tree positions. Exact player tree unconfirmed. | 2026-12-21 |
| PR 169 | Terrain gaps and unsupported woods | Seed 4040 boundary 4500 or transient first mesh failure | Shared edges and retry gate in draft. Validate V005-I1 and low-memory devices. | 2026-12-21 |
| TR-B-007 | Woods stand on the road where the trail parts or rejoins | V004, seed 4040, fork near 2,440 | Fixed in game pull request 164, awaiting review | 2026-12-20 |
| TR-B-006 | Off road, tree crowns hide the tire | V004, drive onto the country | Camera avoidance or fading needed | 2026-12-20 |

## Fixed (move to archive when long)

## HUD observations (TR-T-016, not bugs yet)
- Speed units: the value is studs per second under a KM/H label (within 1% at 0.28 m per stud); confirm intended.
- The durability panel could be slightly more compact.
- Contrast and phone readability are not validated.
