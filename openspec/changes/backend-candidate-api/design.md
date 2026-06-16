## Context

Greenfield recruitment web app backend. No existing API, database, or infrastructure. The backend must expose a REST API for candidate profile management, CV upload/serving, and status updates. Data is persisted in SQLite. The frontend will be built separately (React + Vite).

## Goals / Non-Goals

**Goals:**
- RESTful API for candidate CRUD operations
- PDF CV upload and serving
- Candidate status management (Accepted / Rejected / In review)
- SQLite persistence with the schema from `docs/data-model.md`
- Full test coverage with Jest + Supertest following TDD
- Clean separation from frontend in a `/backend` folder

**Non-Goals:**
- Authentication / authorization
- Notifications
- Creating open positions
- Replying to candidates
- Frontend implementation

## Decisions

### 1. Express.js as web framework
**Why:** Minimal, well-known, lightweight. Sufficient for a simple REST API without the overhead of NestJS or Fastify. Large ecosystem and Jest integration maturity.

### 2. better-sqlite3 for SQLite
**Why:** Synchronous API is simpler for this scale. No async/await complexity for single-user database ops. Zero-config, fast, and well-tested. Alternative considered: sqlite3 (async, callback-based) — avoided due to callback complexity.

### 3. multer for file uploads
**Why:** Standard Express middleware for `multipart/form-data`. Handles file size limits, type filtering, and disk storage. Alternative considered: busboy (lower-level, more boilerplate).

### 4. uuid package for candidate IDs
**Why:** UUID v4 generation. Simple, no need for DB auto-increment. Alternatives considered: crypto.randomUUID() (native) — available in Node 18+ but uuid package is more explicit and testable.

### 5. Single Express app with route-based separation (no controllers layer)
**Why:** For this scope (3 route groups, simple CRUD), a routes + services pattern is sufficient. No need for a full layered architecture. Routes handle HTTP concerns, services handle business logic, and a repository layer handles DB access.

### 6. File storage on local disk (not S3/cloud)
**Why:** No cloud infrastructure. CVs stored in `/backend/uploads/` directory. The `pdf_reference` field stores the relative file path. This is a non-goal to add cloud storage.

### 7. Integration tests over unit tests for routes
**Why:** Use Supertest to test the full Express app with an in-memory or test SQLite database. This validates the entire request-response cycle including middleware, validation, DB, and file operations.

### 8. In-memory SQLite for tests
**Why:** Use `:memory:` database for fast, isolated test runs. Each test suite gets a fresh database. Alternative considered: separate test file — slower, cleanup overhead.

## C4 Architecture

### System Context (Level 1)

```mermaid
C4Context
  title System Context - Recruitment Backend

  Person(candidate, "Candidate", "Applies to open positions via the form")
  Person(admin, "Administrator", "Reviews and manages candidate records")
  System(backend, "Recruitment API", "Node.js + Express REST API for candidate management")
  System_Ext(frontend, "Recruitment Frontend", "React + Vite web application")

  Rel(candidate, frontend, "Submits application", "HTTPS")
  Rel(admin, frontend, "Manages candidates", "HTTPS")
  Rel(frontend, backend, "API calls", "JSON/HTTPS")
```

### Container Diagram (Level 2)

```mermaid
C4Container
  title Container Diagram - Recruitment API

  Person(candidate, "Candidate", "Applies to open positions")
  Person(admin, "Administrator", "Reviews candidates")
  System_Ext(frontend, "Frontend App", "React + Vite")

  Container_Boundary(api, "Recruitment API") {
    Container(express, "Express Server", "Node.js, Express", "Handles HTTP requests and routing")
    Container(uploads, "Uploads Directory", "Local filesystem", "Stores uploaded PDF CVs")
    ContainerDb(sqlite, "SQLite Database", "better-sqlite3", "Persists candidate profile data")
  }

  Rel(candidate, frontend, "Submits application", "HTTPS")
  Rel(admin, frontend, "Manages candidates", "HTTPS")
  Rel(frontend, express, "API calls", "JSON/HTTPS")
  Rel(express, sqlite, "Reads/writes candidate data", "SQL")
  Rel(express, uploads, "Stores and serves CV files", "File I/O")
```

## Data Model

```sql
CREATE TABLE candidates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  age TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  english_level INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'In review',
  pdf_reference TEXT NOT NULL DEFAULT '',
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
```

The `status` field is an addition not in the original data model but required by the vision (Accepted / Rejected / In review). Default is "In review".

## API Routes

| Method | Path | Handler | Description |
|--------|------|---------|-------------|
| POST | /api/candidates | createCandidate | Create a new candidate |
| GET | /api/candidates | listCandidates | List all candidates |
| GET | /api/candidates/:id | getCandidate | Get candidate by ID |
| PATCH | /api/candidates/:id/status | updateStatus | Update candidate status |
| POST | /api/candidates/:id/cv | uploadCv | Upload CV (PDF) |
| GET | /api/candidates/:id/cv | serveCv | Serve CV file |

## Risks / Trade-offs

- **Local file storage** → [Risk] CVs lost if server is redeployed without persistent volume. [Mitigation] Acceptable for development; cloud storage can be added later.
- **SQLite concurrency** → [Risk] Write contention under concurrent access. [Mitigation] Single-server deployment; SQLite handles this adequately for low-traffic recruitment apps.
- **No validation library** → [Risk] Manual validation is error-prone. [Mitigation] Use lightweight validation in service layer; consider Joi/Zod if validation grows complex.

## Project Structure

```
/backend
  /src
    /routes
      candidates.js
      status.js
      cv.js
    /services
      candidateService.js
      cvService.js
    /repositories
      candidateRepository.js
    /middleware
      upload.js
    app.js
    db.js
  /tests
    candidates.test.js
    status.test.js
    cv.test.js
  /uploads
  package.json
  jest.config.js
```

## Open Questions

- Should tests use the `:memory:` database or a separate test file? **Decision: `:memory:` — faster and isolated.**
- Multer disk storage or memory storage? **Decision: disk storage to `uploads/` directory.**
