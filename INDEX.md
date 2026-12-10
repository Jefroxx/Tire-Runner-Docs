---
title: "Tire Runner Index"
type: project-index
project: "Tire Runner"
status: active
tags: [project]
last_updated: "2026-12-10"
verified: false
---
# Tire Runner

**Pitch:** Endless downhill tire runner.
**Source repo:** the `Roblox Tires` project folder (authoritative)
**Website:** https://jefroxx.github.io/Tire-Runner-Docs/ (publishes `Docs/` only; redeploys on every change to GitHub `main`)
**Run / check:** `rojo serve` · `rojo build -o build/test.rbxl` · `stylua src` · `selene src` · luau-lsp (see repo CLAUDE.md)

## Always
- [Current State](Current%20State.md)
- [Next Tasks](Next%20Tasks.md)

## When needed
- **Design (published to the website):** [Docs home](Docs/index.md) (design, roadmap, changelog)
- [Design sources](Game%20Design.md) · [Architecture](Architecture.md)
- [Development Decisions](Development%20Decisions.md) · [Known Bugs](Known%20Bugs.md)
- `Systems/` · `References/` · `Testing/` · `Session History/`

## Systems map
| System | Note | Source |
|---|---|---|

## Who edits what
This folder syncs both ways with the `Tire-Runner-Docs` GitHub repo (public) about every 5 minutes.
- **ChatGPT:** game design and documentation (`Docs/Design`, `Docs/Systems`, `Docs/Content`, `Docs/Open questions.md`). Commit to `main`; only `.md` and image files; never force push.
- **Claude:** development, implementation notes, and test results in `Docs/Changelog.md` and `Docs/Roadmap.md`.
- Claude: run `node "07 - Agent Instructions/Scripts/sync-tire-runner.mjs"` from the vault before starting work.

## Project rules
- One GDD phase at a time; the user tests in Studio before the next.
- Client drives its own tire; server owns distance, score, collisions and currency.
- All tuning numbers in `GameConfig`. Don't name a module `RunService`.
- After every change, add a row to `Docs/Changelog.md`; tick `Docs/Roadmap.md` only once tested.
