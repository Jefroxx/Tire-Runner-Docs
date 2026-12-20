---
title: "Forest Environment V002"
type: system
project: "Tire Runner"
status: active
tags: [project, environment, performance]
last_updated: "2026-12-20"
verified: true
---
# Forest Environment V002

Local integration on branch `asset-integration`, not committed. How it is built and switched off: `tools/studio/README.md` in the game repo. V001 is saved at `refs/snapshots/forest-v001`. Not approved until Matt, Rogi and visual QA review it.

## Why V001 read as an elevated road
- Land fell 45 studs within 55 studs of both edges.
- Beyond that were flat tilted plates, with hill models standing on them as lone domes.
- Trees were on the ground strip plus a thin scatter outside it.
- Slope stripes: a separate tilted box every 25 studs.
- Sky band: Roblox does not draw far meshes (tested in V002), and haze washed distant ground to sky colour.

## Measured (Studio desktop playtest, 2026-12-20; not a phone)
| Setup | FPS | Draw calls | Triangles | V001 triangles |
| --- | --- | --- | --- | --- |
| Environment and forest off | 60 | 17-27 | 39-50k | same |
| Open Valley | 59 | 127 | 197k | 160k |
| Mountainside | 60 | 141 | 286k | 137k |
| Dense Forest | 59 | 114 | 487k | 321k |

- Natural mix, 100 s runs: 59 fps, 120-143 draw calls, 207-414k triangles, 6.2-7.0k instances.
- Frames over 50 ms: 7 in 100 s (54-96 ms) with a shortened 2,500-stud rebase; V001 had 3 in 90 s. Before slicing the terrain build there were 44.
- Terrain mesh build: 20-40 ms of work, now spread over frames.
- Studio process memory 2.2-2.4 GB (V001 2.0-2.14); steady over long runs, not a measure of mesh memory.

## Gradient
Track slope is 8-16 degrees (about 10 typical). The camera looks down about 8.6 degrees (calculated), nearly the same, so the road itself looks almost level; the surroundings carry the descent. Nothing changed. Changing that means camera or physics, which needs Matt's approval.

## Known limits
- Falling off a rising side shows the hillside from underneath until the results screen.
- Horizon depends on drawing distance; low graphics quality and phones untested.
- Rock cut reads as a flat dark band in shade; distant trees are simple cones.
- Grass-to-dirt edges stay hard rectangles (they show wear).

## Decisions for Matt
Accept the look; keep or change the fall presentation; keep the red fall line or approve a replacement; mobile budget after a phone test; whether a stronger sense of slope is wanted (camera or gradient).
