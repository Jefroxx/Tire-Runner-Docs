---
title: "Decision log"
type: decisions
project: "Tire Runner"
status: active
tags: [tire-runner]
last_updated: 2026-12-21
verified: false
source: "Claude Doc: Infinite Tire Runner Dev Tracker"
---

Newest first.

| Date | Decision | Why |
| --- | --- | --- |
| 2026-12-21 | V005-I1 step 2: procedural integration foundation approved and cliffside road approved. Refine cuttings, clearings and forest dressing; forest type influences composition choice and is not a hard boundary; no new model batch, no waterfall yet | Owner instruction |
| 2026-12-21 | V005-I1 step 1 approved (900 stud cells, frequency). Compositions follow the existing forests; ForestShortcut removed from the planner; cliffsides must use the real downhill side; no rigid spacing for performance; master override, unchanged-output check and rollback required; waterfalls stay off; step 2 (visible, development branch) authorised, stop for visual approval | Owner instruction |
| 2026-12-21 | Environment compositions: lengths 250 to 600, at least 150 end to start, soft 750 to 1,500 start spacing with no hard maximum, first 500 studs plain. Grove, Glade and Mountainside are preserved; no Woodland, Standard or Dense Forest categories. Route framing approved on real forks and rejoins; no special compositions near split routes at first. Mesh water; rebasing and ground detection unchanged | Owner clarification |
| 2026-12-21 | V005-I1 step 1 conditionally approved; the differences from the plan are not yet approved. Waterfall water: stylized mesh (A); rebasing is not to be changed for hybrid water. Route framing follows the existing fork and rejoin geometry | Owner review |
| 2026-12-21 | V005-I1 step 1 may start before V004 acceptance; everything off by default, no visible integration. V004's unreviewed merge is recorded as a process exception and not reverted | Owner instruction |
| 2026-12-21 | V005-B-R4: waterfall approved as a visual prototype; hybrid water (C), mesh water (A) as fallback if procedural compatibility is inadequate; grounded environments A, B, C, E, F approved; standalone environment revisions closed | Owner review. Visual approval only: technical validation and integration are separate and not done |
| 2026-12-20 | Owner approved V004-B.2.2 handling and authorised replacing the straight track with the path-based generator | Manual playtest of the prototype |
| 2026-12-20 | Provisional, awaiting review: Balanced preset; branch distance = length driven; course ends 385 studs from any route; trees have no collision | Needed to build; all configurable (TR-DEC-25 to 28) |
| 2026-12-17 | Manually enforced development rules instead of paid branch protection; CONTRIBUTING.md is authoritative for technical rules | Owner declined GitHub Pro; peer review keeps routine changes away from the project lead while design, balance, mechanics, creative direction and releases stay with leadership |
| 2026-12-10 | Retain multiple-surface prototype as working baseline | Owner reported successful playtest; final balance and physical surface effects remain open |
| 2026-12-10 | Initial gentle curves use a straight 140-stud landscape and 70-stud road with ±20-stud center offset | Owner accepted subtle road changes; shoulders vary 15–55 studs, full landscape curvature deferred |
| 2026-12-10 | Main road preferred by default; off-road is a situational detour with extra wear and sparse hazards | Owner approved retaining 1.25× grass wear and adding natural hazards rather than making off-road equally optimal or permanently safe; initial density is for testing |
| 2026-12-10 | Phase 4.5 environmental prototype before permanent progression: 140-stud landscape, 70-stud road, gentle manual curves and surface wear | Owner approved initial dimensions and wear multipliers for testing; advanced terrain and traction deferred |
| 2026-12-10 | Manual road following (Option B); no automatic centerline steering | Owner approved player-controlled navigation and off-road freedom; curvature and geometry remain open |
| 2026-12-10 | Successful fatal smash still awards destruction score before run ends | Preserve the reward for a successful final impact; matches reported Phase 4 implementation |
| 2026-12-10 | Combo counts every distinct destroyed object, including simultaneous hits; score at pre-impact batch multiplier | Owner approved per-object progression and combo feedback; retain three objects per multiplier step, x10 cap and four-second expiry |
| 2026-12-10 | Traversable off-road landscape with increased tire wear; handling and grip remain distinct | Owner wants a non-straight downhill experience and meaningful surface choices; geometry and numerical tuning remain open |
| 2026-12-10 | Speed is a high-risk, high-reward tire stat complemented by other upgrades | Owner approved stat synergy; exact speed curve, cap and impact mechanics remain open |
| 2026-12-10 | Impact resistance reduces successful smash and solid hazard damage, but not passive wear or fall failure | Owner approved distinct endurance and destruction playstyles; numerical tuning remains open |
| 2026-12-10 | Diminishing-return wear resistance upgrades, levels 0–10 from 0% to 50%; higher-tier tires may have innate resistance | Owner approved rewarding early upgrades; innate values, stacking, overall cap and economy remain open |
| 2026-12-10 | Base rolling wear is 5 HP per 100 studs; starter HP remains 100 | Owner approved higher wear without HP inflation; starter duration needs playtest validation |
| 2026-12-10 | Keep 100 starter HP rather than increasing HP to offset higher wear | Owner rejected compensating HP inflation; revised wear and impact values remain proposals |
| 2026-12-10 | Retain wear resistance as a tire stat and increase baseline rolling wear | Owner prefers meaningful wear resistance rather than removing the stat; exact numbers remain open |
| 2026-12-10 | Hybrid biome progression: fixed grassy opening followed by variable distance-gated biome pools | Owner approved replay variety with predictable difficulty progression; specific gates and pools remain proposals |
| 2026-12-10 | Distance-based terrain evolution using biome, terrain behavior and encounter overlays | Owner approved varied terrain throughout longer runs; individual effects, order and thresholds remain open |
| 2026-12-10 | Rare repair pickups require deliberate player effort to collect | Owner approved scarce, skill-earned recovery; exact tuning and placement rules remain proposals |
| 2026-12-10 | Typical starter-tire runs target 30–60 seconds of active gameplay | Owner approved quick arcade runs; not a hard timer, wear tuning remains open |
| 2026-12-10 | Physics-based movement plus exaggerated arcade destruction (Option C) | Owner approved physical handling with satisfying arcade impacts |
| 2026-12-10 | Rolling naturally reduces tire HP and successful destruction also costs HP | Owner wants finite runs and meaningful progression; exact rates remain open |
| 2026-12-10 | The tire stays on the ground and moves sideways only by turning gradually | Sliding sideways looked like floating |
| 2026-12-10 | Driving should feel like a heavy tire on a slope: gradual speed, gentle brake, heavier steering, big landing bounce | Play test: brake too strong, steering too quick. Replaces the GDD's 65% brake |
| 2026-12-01 | The client drives its own tire; the server checks speed and position | Steering felt unresponsive with server-owned physics |
| 2026-11-30 | The project is its own Rojo + VS Code folder, "Roblox Tires" | Same tools as Project M |
