---
title: "Driving and controls"
type: design
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-20
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

| Item | Default |
| --- | --- |
| Steer | A/D or arrow keys |
| Jump | Space |
| Brake | S; a gentle slow-down to 85% speed |
| Boost | Shift (later) |
| Mobile | Hold buttons or thumbstick |
| Speed | Builds up from rest, then rises with distance from 45 to a 125 studs/s cap |
| Steering feel | Heavy and grounded: turns up to 12° while rolling, builds over about a second, 16 studs/s sideways at most, none in the air. Middle to edge takes about 3–4 s |
| Landing | Pronounced bounce, 65% of the landing speed |

Open: [speed cap against upgrades, and a brake limit](../Open%20questions.md).

## Proposed core design — awaiting approval

- Momentum is the main driving fantasy: the tire rolls forward automatically, feels weighty during turns, and recovers speed after disruption. Avoid turning this into a lane-switching runner.
- Steering is the primary skill. Jump is for deliberate obstacle clearance, not a general escape from bad positioning; existing no-air-steering behavior stays in the baseline.
- Brake is a precision tool, not a way to stop the run. First test the existing 85% speed target without a cooldown or energy meter. Add a restriction only if testing shows holding brake is an exploit or makes maximum speed irrelevant.
- Preserve the current 125 studs/s final speed ceiling as the proposed default for all tires and upgrades until the track can guarantee safe encounters at higher speeds.
- Boost, drift, stamina and extra active abilities are outside this first core-mechanics proposal.

### Playtest questions

Can a new player understand the controls in one run? Does braking make a meaningful positioning difference? Does a skilled player maintain momentum without sacrificing reasonable control? Are impacts and recovery predictable? Do not change the baseline tuning until the owner approves a test candidate.

## Approved speed design direction

Speed progression trades greater momentum and potential scoring opportunities for shorter reaction windows and more demanding control. Other tire stats should complement speed rather than making speed automatically superior. Higher-speed jump reach and impact force are candidate gameplay benefits requiring Studio validation; speed-dependent collision damage remains a proposal. The existing 125 studs/s cap remains the baseline, with the final upgraded cap unresolved. Track reachability and warning distances must be validated before raising speed.

## Handling, grip and off-road direction

Handling and grip are separate stats: handling describes steering response, while grip describes the tire's ability to maintain traction on varying surfaces. Players can leave the main road and steer over traversable surrounding terrain at increased wear cost. Grip may reduce surface-induced sliding or drag; exact effects and steering curves remain proposals. Preserve free steering and no-air-steering baseline; validate curved routes against actual movement before changing controls.

## Manual road following — approved

The tire follows its physical downhill momentum; the player actively steers to follow road curves. No automatic road following, lane snapping or forced steering back onto the road. Leaving the road onto traversable ground is allowed and increases rolling wear; returning restores normal surface wear. Falling off the actual playable landscape ends the run. Preserve the accepted heavy steering feel and validate road curvature against actual steering capability. Exact geometry and tuning remain open.

## Implementation status (V004, 2026-12-20)

What the code does now, for the design owner to reconcile. It does not change the
design above. Built on a branch, tested automatically, not yet played by a person.

- The tire has its own heading, turned by input, with momentum; steering weakens with speed and on loose ground (V004-B.2.2, preset B; A and C selectable in Studio).
- Surface steering: road 100%, dirt 75%, gravel and rocky 60%, grass 35%.
- The tire rides the ground by ray; obstacle hits still use the hit box.
