## 1. Project Setup

- [x] 1.1 Initialize `/backend` folder with `npm init`
- [x] 1.2 Install dependencies: express, better-sqlite3, multer
- [x] 1.3 Install dev dependencies: jest, supertest
- [x] 1.4 Configure Jest (jest.config.js with testMatch for `.test.js`)
- [x] 1.5 Add npm scripts: `test`, `start` (with nodemon)
- [x] 1.6 Create folder structure: `src/routes/`, `src/services/`, `src/repositories/`, `src/middleware/`, `tests/`, `uploads/`
- [x] 1.7 Create SQLite database initialization module (`src/db.js`) with `candidates` table schema
- [x] 1.8 Create Express app entry point (`src/app.js`) with JSON body parser and CORS
- [x] 1.9 Create server startup script (`src/index.js`)
- [x] 1.10 Verify server starts without errors

## 2. Candidate Profiles — Create (TDD)

- [x] 2.1 Write test: POST /api/candidates returns 201 with valid data
- [x] 2.2 Write test: POST /api/candidates returns 400 when name is missing
- [x] 2.3 Write test: POST /api/candidates returns 400 with invalid email
- [x] 2.4 Implement candidate repository (`src/repositories/candidateRepository.js`) — insert method
- [x] 2.5 Implement candidate service (`src/services/candidateService.js`) — validation + create
- [x] 2.6 Implement POST /api/candidates route
- [x] 2.7 All create tests pass

## 3. Candidate Profiles — List (TDD)

- [x] 3.1 Write test: GET /api/candidates returns 200 with array
- [x] 3.2 Write test: GET /api/candidates returns empty array when no candidates
- [x] 3.3 Implement candidate repository — findAll method
- [x] 3.4 Implement GET /api/candidates route
- [x] 3.5 All list tests pass

## 4. Candidate Profiles — View Single (TDD)

- [x] 4.1 Write test: GET /api/candidates/:id returns 200 with candidate
- [x] 4.2 Write test: GET /api/candidates/:id returns 404 for non-existent id
- [x] 4.3 Implement candidate repository — findById method
- [x] 4.4 Implement GET /api/candidates/:id route
- [x] 4.5 All view tests pass

## 5. Candidate Status (TDD)

- [x] 5.1 Write test: PATCH /api/candidates/:id/status returns 200 with "Accepted"
- [x] 5.2 Write test: PATCH /api/candidates/:id/status returns 200 with "Rejected"
- [x] 5.3 Write test: PATCH /api/candidates/:id/status returns 200 with "In review"
- [x] 5.4 Write test: PATCH /api/candidates/:id/status returns 404 for non-existent id
- [x] 5.5 Write test: PATCH /api/candidates/:id/status returns 400 for invalid status
- [x] 5.6 Implement candidate repository — updateStatus method
- [x] 5.7 Implement candidate service — validateStatus + updateStatus
- [x] 5.8 Implement PATCH /api/candidates/:id/status route
- [x] 5.9 All status tests pass

## 6. CV Management — Upload (TDD)

- [x] 6.1 Write test: POST /api/candidates/:id/cv returns 200 with valid PDF
- [x] 6.2 Write test: POST /api/candidates/:id/cv returns 400 for non-PDF file
- [x] 6.3 Write test: POST /api/candidates/:id/cv returns 400 for oversized file
- [x] 6.4 Write test: POST /api/candidates/:id/cv returns 404 for non-existent candidate
- [x] 6.5 Implement multer upload middleware (`src/middleware/upload.js`) with PDF filter and size limit
- [x] 6.6 Implement CV service (`src/services/cvService.js`) — upload method
- [x] 6.7 Implement candidate repository — updatePdfReference method
- [x] 6.8 Implement POST /api/candidates/:id/cv route
- [x] 6.9 All upload tests pass

## 7. CV Management — Serve (TDD)

- [x] 7.1 Write test: GET /api/candidates/:id/cv returns 200 with PDF content
- [x] 7.2 Write test: GET /api/candidates/:id/cv returns 404 when no CV exists
- [x] 7.3 Implement CV service — serve method (file path resolution + streaming)
- [x] 7.4 Implement GET /api/candidates/:id/cv route
- [x] 7.5 All serve tests pass

## 8. Final Integration & Cleanup

- [x] 8.1 Run full test suite and confirm all tests pass
- [x] 8.2 Add error handling middleware for uncaught errors
- [x] 8.3 Add request logging (custom logger)
- [x] 8.4 Verify `uploads/` directory is gitignored
- [x] 8.5 Create `.gitkeep` in `uploads/` to preserve folder in git
