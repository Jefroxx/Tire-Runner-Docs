---
title: "Open questions"
type: questions
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-10
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

Tick a question once it is decided, and record the answer in the [Decision log](Decision%20log.md).

- [ ] **Game name:** the GDD title is "Roll a Tire Down an Infinite Hill!" but the file says "Infinite Tire Runner". Put off for now.
- [ ] **Speed cap against upgrades:** speed upgrades and fast tires push past 125 studs/s. Do we cap final speed so the 1.5 s warning still holds?
- [ ] **Brake:** no limit is set on how long brake can be held (the GDD says "avoid indefinite stopping"). Time limit or cooldown?
- [ ] **Art style:** classic Roblox Parts look or the GDD's colorful low-poly? Placeholder Parts until then.

## Design workflow

New design proposals remain open until approved by the project owner. Approval does not imply implementation or successful Studio testing.


## Design decisions to prioritize

- [ ] **Player entry:** approve a walkable mountain-top lobby and physical launch area for the later lobby phase, or choose another entry experience?
- [ ] **Obstacle readability:** approve a consistent visual language for breakables and solid hazards before final models are made?
- [ ] **Low-speed impacts:** what happens when the tire contacts a breakable below its 25 studs/s smash threshold?
- [ ] **Model direction:** approve the base obstacle model briefs, then establish scale using the actual tire and track before producing variants?

These questions do not change the current phase or authorize implementation.

## Durability tuning

- [x] Starter-tire typical run duration: 30–60 seconds of active gameplay; not a hard limit.
- [x] Base rolling wear: 5 HP per 100 studs before resistance, with 100 starter HP retained.
- [ ] Validate the 30–60 second target against the approved wear rate; estimated collision-free duration at 75 studs/s and zero resistance is only about 27 seconds. Review actual playtest pacing before changing other values.
- [ ] Approve smash HP costs (candidate: cone 2, crate 4, fence 7).
- [x] Combo resets on solid hazard contact or four-second expiry, not ordinary wear or successful smashes.
- [ ] Confirm each smash charges HP independently of hazard hit cooldown.
- [x] A successful fatal smash awards its normal multiplied score before the run ends at zero HP.
- [ ] Determine how later durability upgrades affect maximum HP and wear rate.

- [x] Include rare repair pickups that require effort to collect.
- [ ] Approve repair restoration, minimum spacing and collection rules (candidate: 10 HP, at most one opportunity per 1,500 studs, direct contact and immediate use).
- [ ] Determine repair pickup introduction phase and balance against higher-tier wear resistance.

## Biome progression

- [x] Hybrid progression: fixed Grassy Foothills opening, followed by variable biome selection from distance-gated pools.
- [ ] Approve candidate biome distance gates and pool membership; ensure starters see meaningful terrain variety within the 30–60 second target.
- [ ] Determine biome stretch length, transition pieces, repeat avoidance, and whether easier biomes recur later.
- [ ] Choose the first production biome batch and validate its terrain behavior before expanding content.

## Tire stat direction

- [x] Retain wear resistance and increase base rolling wear so it has meaningful progression value.
- [x] Starter wear resistance: percentage-based levels 0–10, cumulative 0%, 10%, 18%, 25%, 31%, 36%, 40%, 44%, 47%, 49%, 50%.
- [x] Higher-tier tires may have innate wear resistance.
- [ ] Determine innate resistance values, stacking rule and overall cap; test alongside impact costs, repair values and starter run duration.
- [ ] Validate upgrade affordability and whether the existing cost formula is suitable for early wear resistance purchases.
- [ ] Finalize other tire statistics and upgrade effects.

## Impact resistance

- [x] Impact resistance reduces smash and solid hazard damage, not rolling wear or fall failure.
- [ ] Approve percentage formula and candidate levels 0–10 (0%, 8%, 15%, 21%, 26%, 30%, 33%, 36%, 38%, 39%, 40%).
- [ ] Decide innate resistance, stacking, overall cap and minimum effective collision damage.
- [ ] Balance endurance and destruction rewards against one another.

## Speed progression

- [x] Speed is a high-risk, high-reward stat complemented by handling, grip, durability and resistance upgrades.
- [ ] Determine speed upgrade curve and final speed cap; validate encounter reachability at upgraded speeds.
- [ ] Decide whether speed gates heavier destruction or changes impact damage and jump reach; test combo and reward pacing.

## Off-road and surface design

- [x] Include traversable off-road areas with increased rolling wear, rather than restricting runs to a straight road.
- [x] Keep handling and grip distinct: steering response versus terrain traction.
- [ ] Determine grip and wear resistance interactions and how wear distance is measured on curved routes; initial surface multipliers approved.
- [ ] Determine road curves, playable terrain widths, route re-entry, optional reward placement and the phase for expanding the prototype.

## Phase 3 collision tuning candidates

- [ ] Confirm low-speed breakable contact: push aside, no score/HP cost/combo gain, retain 90% speed once per contact; qualifying smash retains 100% speed.
- [ ] Confirm boulder retains 60% speed and wall 35%, with existing 30/50 HP damage and normal acceleration recovery; validate continuous-contact behavior in Studio.

## Combo refinement

- [x] Count distinct destroyed objects individually, including simultaneous smashes; three objects advance the multiplier by one, cap x10.
- [x] Score simultaneous destruction using the multiplier active before the impact batch; apply increases to subsequent impacts. Multiplier applies to destruction points only.
- [x] Show next-multiplier progress, expiry bar and floating score feedback; elaborate effects later.
- [ ] Validate batch grouping, duplicate-contact protection, timer/reset behavior and HUD feedback in Studio. Owner reported Phase 4 completed; specific combo refinements remain unverified.

- [x] Manual road following: player steers through curves; no automatic centerline following or forced return to road.
- [x] Phase 4.5 before permanent progression: 70-stud road, 35-stud shoulders each side, 140 studs total, existing 250-stud chunks, gentle manual curves and temporary Parts.
- [x] Initial surface wear multipliers: road 1.0, grass 1.25, dirt/gravel 1.5, rocky ground 2.0.
- [ ] Validate prototype geometry, surface wear, re-entry and reachability in Studio; coordinate roadmap sequencing with development.

## Off-road bypass balance

- [x] Main road is the preferred default; off-road is a situational evasion or shortcut option, not a permanent safe bypass.
- [x] Retain 1.25× grass wear and introduce sparse existing boulders on off-road ground for initial testing; approximately 30–50% of road obstacle density per comparable area, with most destructibles on the road.
- [ ] Validate off-road hazard density, avoidance and re-entry; adjust only after playtesting. Future natural obstacle roster and exact values remain open.

## Gentle road geometry

- [x] Initial curves: straight 140-stud landscape, 70-stud road, center offset up to ±20 studs, shoulders 15–55 studs; manual steering.
- [ ] Validate actual curvature, narrow-shoulder clearance, obstacle reachability, surface transitions and chunk joins in Studio. Fully curved landscape geometry remains later work.
