# AGENTS.md

## Project status

Greenfield — no commits, no scaffolded code. This repo scaffolds a recruitment web app using OpenSpec spec-driven workflow.

## Vision (docs/vision.md)

A recruitment web app:
- **Frontend**: React + Vite, PrimeReact, react-hook-form, Vitest. Responsive UI.
- **Backend**: REST API, SQLite, Jest. Separate folder from frontend.
- **Testing**: TDD required. All implementation must have unit tests.
- **CVs**: PDF only, viewable in a modal.
- **UI**: Alerts for API responses. Candidates table: B2+ green, B1 yellow, lower red.
- **Out of scope**: auth, notifications, creating positions, replying to candidates.

## Workflow (OpenSpec / OPSX)

This repo uses `openspec` with the spec-driven schema. All changes go through this lifecycle:

| Command | Purpose |
|---|---|
| `/opsx-new <name>` | Start a change (scaffold, show first artifact template) |
| `/opsx-propose <name>` | Create a change + all artifacts in one shot |
| `/opsx-continue` | Continue on the current change |
| `/opsx-apply` | Implement pending tasks |
| `/opsx-explore` | Explore/investigate before or during a change |
| `/opsx-verify` | Validate implementation matches artifacts |
| `/opsx-sync` | Sync delta specs to main specs |
| `/opsx-archive` | Archive a completed change |

### OpenSpec config rules (openspec/config.yaml)
- **proposal** → must use `grill-me` skill
- **design** → must use `c4-architecture` skill
- **adr** → must use `architecture-decision-records` skill
- **spec** → must use `smithery-ai-cli` skill

### Workspace layout
- `openspec/changes/` — active changes
- `openspec/specs/` — main specs
- `openspec/changes/archive/` — archived changes

## Installed skills (.agents/skills/ + skills-lock.json)
- `architecture-decision-records`
- `c4-architecture`
- `grill-me`
- `prompts-register`
- `smithery-ai-cli`

## Gotchas
- `.opencode/.gitignore` ignores `node_modules`, `package.json`, `package-lock.json`, `bun.lock`, `.gitignore` — do not commit those from `.opencode/`.
- The `.opencode/` directory has its own `package.json` and `node_modules` for the OpenCode plugin tooling — not the app's dependencies.
- No README yet, no CI, no build scripts. The first real task is to scaffold the project.
