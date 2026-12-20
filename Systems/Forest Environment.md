---
title: "Forest Environment V003"
type: system
project: "Tire Runner"
status: active
tags: [project, environment, performance]
last_updated: "2026-12-20"
verified: true
---
# Forest Environment V003

Local integration on branch `asset-integration`, not committed. How it is built: `tools/studio/README.md` in the game repo. V001 and V002 are saved at `refs/snapshots/forest-v00N`. Not approved until Matt, Rogi and visual QA review it.

## Tree levels of detail (triangles)
| Tree | Original | LOD1 | LOD2 | LOD3 |
| --- | --- | --- | --- | --- |
| PineStandard | 282 | 76 | 52 | 10 |
| PineTall | 308 | 96 | 60 | 10 |
| PineWide | 344 | 84 | 60 | 10 |
| OakStandard | 442 | 188 | 104 | 26 |
| BirchTall | 490 | 214 | 108 | 26 |
| OakWide | 468 | 190 | 100 | 26 |

Placed by studs past the ground edge: originals to 24; mixed with LOD1 to 56; LOD1 to about 100; baked LOD2 from 88; LOD3 mixes in at 140 and is alone past 180; horizon ridges use LOD3.

## Causes of the V002 look (tested side by side in Studio)
- Cream faces: SmoothPlastic highlights. Fixed with matte Plastic.
- Near-black foliage and the dark step beside the shoulder: vertex colours render darker than the same colour as a texture. Fixed with a swatch texture.
- Also found: palette textures went black after a restart (the loader kept editable images). Fixed.

## Measured (Studio desktop, 2026-12-20; not a phone)
| Setup | FPS | Draw calls (V002) | Triangles (V002) |
| --- | --- | --- | --- |
| Open Valley | 59 | 171 (127) | 331k (197k) |
| Mountainside | 59 | 182 (141) | 411k (286k) |
| Dense Forest | 59 | 151 (114) | 665k (487k) |

- Natural mix, 100 s: 59 fps, 1 frame over 50 ms (one rebase at 10,000 studs). Not comparable with V002's 7, which had five rebases.
- Instances 6.3-8.3k (V002 6.2-7.0k). Mesh memory 35-36 MB (V002 37). Texture memory 59 MB (V002 60). Both steady.
- Woods mesh build: median 0.23 s of wall time over several frames; up to 3 s for the first ones.
- LOD1 saves about 210k of 690k instanced tree triangles in Dense Forest.

## Known limits
- Triangles are up about 40-70% on V002; phones untested.
- Trees stay where their level was chosen; far hillsides in Open and Mountainside are deliberately sparse.
- Distant broadleaves read as small rounded dots; rock faces are still the repeated cliff modules.
- The near-palette mountain models are replaced on the horizon by the far-palette versions of the same meshes.
- Falling off a rising side still shows the hillside from underneath.

## Decisions for Matt
Accept the look; triangle budget for mobile (test on a phone first); whether to thin Dense Forest if it costs too much.
