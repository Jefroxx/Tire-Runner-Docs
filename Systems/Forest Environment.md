---
title: "Forest Environment V001"
type: system
project: "Tire Runner"
status: active
tags: [project, environment, performance]
last_updated: "2026-12-20"
verified: true
---
# Forest Environment V001

Local, reversible integration on branch `asset-integration` (not committed yet). How it is built and switched off: `tools/studio/README.md` in the game repo. Tuning values are provisional.

## Measured (Studio desktop playtest, 2026-12-20; not a phone)
| Setup | FPS | Draw calls | Triangles | Instances |
| --- | --- | --- | --- | --- |
| Environment and forest off | 60 | 17-27 | 39-50k | 3.8-5.0k |
| Open Valley | 59 | 105 | 160k | 6.1k |
| Mountainside | 60 | 113 | 137k | 6.5k |
| Dense Forest | 60 | 110 | 321k | 6.7k |
| Natural mix, long runs | 58-60 | 95-123 | 113-314k | 6.3-7.7k |

- Server scenery build per chunk: 8-29 ms.
- Frame spikes: chunk hitches removed by handing parts over in batches; rebases still cost about 100-140 ms (baseline worst frame seen 84 ms). A rebase comes every 10,000 studs.
- Memory: Studio process total 1.97-2.14 GB, baseline 2.10-2.15 GB; this does not isolate mesh memory.
- StreamingEnabled is on in the place and was left alone; chunks are persistent.

## Known limits
- Nothing collides: a tire leaving the ground passes through guardrails, poles, cliffs or the valley floor.
- The valley bank shows a slight sawtooth from above; a band of haze shows between the far plain and the horizon.
- Chevron boards past a chunk's end are placed without checking the next chunk's obstacles.
- Pole wires are not faded by the camera rule.
- Not tested: phone or tablet, published experience, the Allow Mesh / Image APIs setting turned off.

## Decisions for Matt
Keep the values; guardrail/cliff collision or fall design; whether dirt and gravel patches stay on their own surfaces only; mobile density budget.
