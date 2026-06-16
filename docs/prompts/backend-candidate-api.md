# Backend Candidate API

## Prompt

Create an API REST to store and show data based on the information stored for candidate profile using docs/vision.md and docs/data-model.md. Follow TDD and create a CRUD to accomplish what is saved in the vision document.

## Response

Created a new OpenSpec change named `backend-candidate-api` using the spec-driven schema. The change is located at `openspec/changes/backend-candidate-api/`. The first artifact (proposal) is ready to be created. The artifact sequence is: proposal → design → specs → tasks.

## Date

2026-06-15

---

## Prompt 2

Continue the backend-candidate-api change by creating the next artifacts: proposal, specs, design, and tasks.

## Response

Created all 4 artifacts:
1. **proposal.md** - Defines why (greenfield), what changes (5 endpoints), capabilities (candidate-profiles, candidate-status, cv-management), and impact (Node.js/Express/SQLite stack)
2. **design.md** - Architecture document with C4 Context and Container diagrams, data model (SQLite candidates table with status field), API routes table, project structure, and 8 key technical decisions
3. **specs/** - Three spec files:
   - `candidate-profiles/spec.md`: Create, list, view requirements with scenarios
   - `candidate-status/spec.md`: Status update requirements with valid/invalid scenarios
   - `cv-management/spec.md`: CV upload/serve requirements with scenarios
4. **tasks.md** - 38 checkboxed tasks across 8 groups: Setup, Create, List, View, Status, CV Upload, CV Serve, Final Integration

## Date

2026-06-15

---

## Prompt 3

Apply the backend-candidate-api change — implement all tasks.

## Response

Implemented the full backend API following TDD. All 55 tasks completed across 8 sections:

**Backend structure** (`/backend`):
- `src/app.js` — Express app with CORS, JSON parsing, request logging, error handling
- `src/db.js` — SQLite database with `candidates` table schema
- `src/index.js` — Server startup on port 3000
- `src/routes/candidates.js` — POST (create), GET (list), GET /:id (view single)
- `src/routes/status.js` — PATCH /:id/status (Accepted/Rejected/In review)
- `src/routes/cv.js` — POST /:id/cv (upload), GET /:id/cv (serve)
- `src/services/candidateService.js` — Validation + business logic
- `src/services/cvService.js` — CV upload/serve logic
- `src/repositories/candidateRepository.js` — SQLite queries
- `src/middleware/upload.js` — Multer config (PDF filter, 5MB limit)

**Tests** (17 passing):
- `tests/candidates.test.js` — 7 tests (create validation, list, view)
- `tests/status.test.js` — 5 tests (status transitions, errors)
- `tests/cv.test.js` — 5 tests (upload, oversized, non-PDF, serve)

## Date

2026-06-15
