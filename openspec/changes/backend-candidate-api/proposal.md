## Why

Greenfield project — there is no backend yet. A REST API is required to persist candidate applications, manage their profiles, store CVs, and enable admins to review and update application statuses.

## What Changes

- Create new `/backend` project folder with Node.js + Express + SQLite
- Implement REST endpoints for candidate CRUD
- Implement PDF CV upload and serving
- Implement candidate status management (Accepted / Rejected / In review)
- Full unit/integration test coverage using Jest + Supertest following TDD

## Capabilities

### New Capabilities
- `candidate-profiles`: Create a new candidate profile, list all candidates, and view a single candidate profile by ID.
- `candidate-status`: Update a candidate's status to Accepted, Rejected, or In review.
- `cv-management`: Upload a PDF CV for a candidate and serve the stored CV file for viewing.

### Modified Capabilities
- None (no existing capabilities).

## Impact

- New `/backend` directory at the repo root
- Dependencies: Express, better-sqlite3, multer, uuid, Jest, Supertest
- Database schema: SQLite with a `candidates` table matching the data model in `docs/data-model.md`
- No changes to existing code
