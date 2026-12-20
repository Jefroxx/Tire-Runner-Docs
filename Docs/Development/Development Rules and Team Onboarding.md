---
title: "Development Rules and Team Onboarding"
type: process
project: "Tire Runner"
status: active
tags: [tire-runner, process, onboarding]
last_updated: 2026-12-20
verified: false
---

How the seven-person Tire Runner team works, and how a new member gets started. This page explains where things live and suggests a first day. **It does not restate the rules.** The technical and process rules (branches, pull requests, review, Definition of Done, approval authority, designated reviewers, AI use, credentials) live in `CONTRIBUTING.md` in the private game repository, which is the single authoritative copy. If this page and that file ever disagree, the file wins.

## Who owns what

| Team | Size | Owns |
| --- | --- | --- |
| Creative & Design | 2 | game design, project direction, 3D, animation, UI/UX, VFX, world and environment design, audio direction, asset production and standards |
| Core Gameplay Engineering | 3 | core gameplay code, one gameplay phase at a time |
| Game Systems Engineering | 2 | supporting systems: profile and data, progression, server authority, tools |
| Project leadership | | roadmap, confirmed design decisions, changes to approved requirements, balancing, new mechanics, creative direction, production releases |

Routine technical implementation and bug fixes are reviewed by designated reviewers, not by the project lead. Who the designated reviewers are, and the full approval matrix, are in `CONTRIBUTING.md`.

## Where things live

| Need | Go to |
| --- | --- |
| What is assigned, blocked or done | the private GitHub Project "Tire Runner — Development HQ" (your team's view) |
| What the game should do (specs, decisions) | this site: [Design overview](../Design/Overview.md), [Roadmap](../Roadmap.md), [Decision log](../Decision%20log.md) |
| How to work (branches, reviews, rules) | `CONTRIBUTING.md` in the game repository |
| Game code | private repository Tire-Runner-Game |
| 3D source files and import package | private repository Tire-Runner-Assets |

Specs live here. Tasks live in the Project. Do not copy one into the other.

## Suggested first day

These steps are guidance for getting set up. The binding rules are in `CONTRIBUTING.md`.

1. **Accept the invitations** to the GitHub repositories and the Project sent by the project lead, and join the team's Roblox group when invited.
2. **Read:** this page, `CONTRIBUTING.md`, the [Design overview](../Design/Overview.md), the [Roadmap](../Roadmap.md), then the pages your first task links to.
3. **Install the tools** following the setup in the repository's `CLAUDE.md` (Rokit installs Rojo, stylua and selene; Roblox Studio with the Rojo plugin; VS Code with luau-lsp).
4. **Clone and build** Tire-Runner-Game: run `rojo build -o build/test.rbxl` and `rojo serve`, connect from Studio and press Play to watch the tire roll.
5. **Open your team's view** in the Project and look at the Ready Queue.
6. **Claim a task** by following the claiming steps in `CONTRIBUTING.md`, once the project lead has opened regular development.
7. **Ask in the issue** when a spec is unclear.

## What the project lead decides

Game design changes, balancing, approved mechanics, creative direction, roadmap and phase acceptance, and production releases stay with project leadership. If your work needs one of these, comment on the issue and wait for a decision, which is then recorded in the [Decision log](../Decision%20log.md).

## Phase gate and asset integration

The phase gate (D-003) and the asset integration rules (D-002) are recorded in the Development Decisions note and summarised in `CONTRIBUTING.md`.

## Review and enforcement

GitHub branch protection is not enabled: the team decided not to buy a paid plan for now (decision D-007). The rules are enforced by the team. This is deliberate, not an oversight.

## Task board (from 2026-12-20)

[Project board](https://github.com/users/Jefroxx/projects/2): [Ready Queue](https://github.com/users/Jefroxx/projects/2/views/6), [Blocked](https://github.com/users/Jefroxx/projects/2/views/7), [Pending Decisions](https://github.com/users/Jefroxx/projects/2/views/8).

- Every open task has the same sections, from Objective to Definition of Done.
- Take only tasks marked Ready for Development in your team's queue. Blocked ones name what they wait for.
- Effort: XS under 2 hours, S 2 to 4, M about a day, L 2 to 3 days, XL must be split first.
- Ready, In Progress, In Review, Done. One branch and pull request per task, reviewed by someone else; never merge your own.
