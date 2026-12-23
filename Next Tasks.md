---
title: "Tire Runner Next Tasks"
type: tasks
project: "Tire Runner"
status: active
tags: [project, tasks]
last_updated: 2026-12-23
verified: false
---
# Next Tasks

## Now
- [x] Matt: merge assets branch `assets/lobby-tires-audio` (2026-12-23)
- [x] Matt: V005-I1 and I2 merged to main, game PRs 170 and 184 (2026-12-23); technical acceptance and peer review were not recorded
- [ ] Matt: approve the Tire Collection V008.1 obstacle-reaction fix
- [ ] Audio (paused): listen in a playtest, remake Dragonforge, then merge `feature/audio-v001`
- [ ] Add the uploaded models and the tire collection to the game (needs Matt's approval)
- [ ] Matt: decide the documentation follow-up recorded in the game repository
- [ ] Core Gameplay: decide how to treat visual width beyond Tire.Width before any tire integration
- [ ] Matt: instructions for the next creative development phase
- [ ] Lobby V004 integration (needs Matt's approval per step): lighting, mesh upload, collision; see the package's Reports\HANDOFF.md
- [ ] Device testing: phone, low-end and lowest graphics quality (accepted lobby limitation)
- [ ] Matt and ChatGPT: review the playable alpha report; approve the sequence and open decisions before implementation
- [ ] Matt: gameplay test of V005-I2 when convenient, including a fast ravine entry
- [ ] Codex (targeted): terrain seam gaps up to 1.88 studs; brief in repo docs/HANDOFF.md
- [ ] Peer review and technical acceptance of V005-I1-Combined a2ff034 plus the checkerboard fix 50f1895 (Matt visually approved and played it 2026-12-22). Constrained hardware and phone still untested.
- [ ] Consolidated V005-I1 review pull request, game PR 170 (draft): peer review, then merge decision. Remaining technical items: origin rebasing hitch (investigated, not resolved; see Later), manual real-physics run, phone and constrained hardware (publishing decision), peer review. Docs PR 171. Checklist: repo docs/v005/V005-I1_ACCEPTANCE.md
- [ ] One pull request for the combined build; the draft ones (167, 168, 169) stay separate until then
- [ ] Matt and peer review V005-I1-Combined. Drive both 4040 routes, check tree and verge clearance, grounding and rebase flicker. Repeat on constrained hardware before release.
- [ ] Retest both 4040 routes in Terrain-Stability R2 at 2700 and 3230. Check other dips and tree clearance.
- [ ] Review PR 169 in local review package Terrain-Stability Test constrained devices and V005-I1 integration before acceptance.
- [ ] V005-I1 step 2 refinement: visual review and Matt's playtest (local review package V005-I1)
- [x] V005-I1 step 1 reviewed and step 2 built (2026-12-21)
- [x] V005-I1 spacing, forest categories, route framing and water decided (2026-12-21)
- [x] Water: mesh (A) selected (2026-12-21)
- [ ] Name designated reviewers (TR-D-011); proposal in the V005-I1 review folder
- [ ] Review pull requests: game 164, 167; assets 2, then 3
- [ ] V004: retrospective peer review (TR-F-401) and Matt's playtest (TR-T-014), checklists on the issues
- [ ] Decide: wall collision, PathScenery clear-zone hook, uploads (D-002)
- [ ] Forest Environment V003: review the tree LOD sheets and 10 screenshots (Tire Runner Assets/Previews/Awaiting-Approval/Environment-V003-*), then Matt and Rogi playtest; decide on commit
- [ ] Group creation deferred (2026-12-18, no Robux yet); D-002 unchanged. No production uploads until the owner approves. To play with pilot models without uploads, owner may enable Allow Mesh / Image APIs
- [ ] Asset integration: owner opens the Tire Runner place, enables Studio as MCP server, decides who owns uploads (D-002 says the lead's group); then pilot import with tools/studio/TidyImport.luau and Tire Runner Assets/StudioImport
- [ ] Test Phase 4.5.6 alternative routes — done when: user accepts it
- [x] Test Phase 4.5.5A curved landscape — accepted 2026-12-17
- [x] Test Phase 4.5.5B variable widths — accepted 2026-12-17
- [x] Test Phase 4.5.4 terrain — accepted 2026-12-17
- [ ] Confirm the combo refinement (progress readout, floating points)
- [ ] Decide whether curves should force steering (see Roadmap)

## Asset workstream (separate from gameplay, batch production)
- [x] TR-ENV-002 pine trees V002 visually approved 2026-12-18 (integration and testing pending)
- [x] TR-ENV-003 broadleaf trees V002 visually approved 2026-12-18 (integration and testing pending)
- [x] TR-ENV-004 bushes V002 visually approved 2026-12-18 (integration and testing pending)
- [x] TR-ENV-005 grass V002 visually approved 2026-12-18 (integration and testing pending)
- [x] TR-ENV-006 medium rocks V001 visually approved 2026-12-18 (integration and testing pending)
- [x] TR-ENV-007 wildflowers V001 visually approved 2026-12-18; Environment Starter Pack visually complete
- [ ] ChatGPT and Gemini review of Downhill Forest mockup V001 (Roadside Prop Collection waits for this)
- Roblox integration authorized again 2026-12-18 (was postponed earlier that day)
- [x] Starter tire V002 visually approved 2026-12-17
- [x] Wooden crate V002 and debris V002 visually approved 2026-12-17 (integration and testing pending the batch phase)
- [x] Traffic cone V001 and bent variant visually approved 2026-12-17 (integration and testing pending the batch phase)
- [x] Wooden fence V001 and debris visually approved 2026-12-17 (integration and testing pending the batch phase)
- [x] Boulder V002 (standard, jagged, rounded) and the small environmental rocks visually approved 2026-12-17 (integration and testing pending the batch phase)
- [x] Concrete wall V001 visually approved 2026-12-17 (integration and testing pending the batch phase)
- [x] Repair kit V002 visually approved 2026-12-17 (V001 archived). All 7 MVP categories approved; final audit 0 issues; import package built (Tire Runner Assets/ImportPackage)
- [x] Owner authorized Roblox batch integration 2026-12-17; the owner runs the pilot import and uploads in Studio, guided step by step. Procedure: [[Roblox Batch Import Procedure]]
- [ ] Phase I1 pilot (Starter Tire V002): owner follows Systems/Pilot Import I1 - Starter Tire (Stage A local import, then Stage B upload once the owning account or group is chosen) and reports the results; the assistant records ids. Phase I2 (remaining assets) waits for the owner's confirmation
- [x] Baseline committed in the game repo (75ccafa on master, contents unreviewed by the assistant); work happens on branch asset-integration
- [x] Batch integration plan and import manifest documented 2026-12-17 (proposed only; see Systems/Asset Integration Plan)
- [ ] Batch Roblox integration: only after all 7 are visually approved and the owner authorizes it; it starts with the pilot import

## Later
- [ ] Performance: origin rebasing hitch, 106 to 167 ms per rebase. Deferred until real gameplay and mobile evidence; see the Roadmap section "Performance optimization: origin rebasing" (branch codex/v005-i1-hitch, f14bdd4, 0f71d03)
- Decide game name and art style
