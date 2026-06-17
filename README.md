# Recruitment Web App

A full-stack recruitment application that allows candidates to apply to open positions and administrators to manage candidate records.

## Tech Stack

### Backend
- **Runtime:** Node.js
- **Framework:** Express 5
- **Database:** SQLite (better-sqlite3)
- **File Uploads:** multer
- **Testing:** Jest + Supertest

### Frontend
- **Framework:** React 19 + Vite
- **UI Library:** PrimeReact 10
- **Forms:** react-hook-form
- **HTTP Client:** axios
- **Routing:** react-router-dom v7
- **Testing:** Vitest + @testing-library/react

## Project Structure

```
/
├── backend/                   # REST API
│   ├── src/
│   │   ├── app.js            # Express app setup
│   │   ├── db.js             # SQLite database initialization
│   │   ├── index.js          # Server entry point
│   │   ├── routes/
│   │   │   ├── candidates.js # POST/GET candidates
│   │   │   ├── status.js     # PATCH candidate status
│   │   │   └── cv.js         # POST/GET CV files
│   │   ├── services/         # Business logic
│   │   ├── repositories/     # Database queries
│   │   └── middleware/        # Multer upload config
│   ├── tests/                # Jest test suites
│   ├── uploads/              # Stored PDF CVs
│   └── package.json
│
├── frontend/                  # React SPA
│   ├── src/
│   │   ├── App.jsx           # Router + layout
│   │   ├── components/
│   │   │   ├── CandidateForm.jsx  # Application form
│   │   │   ├── AdminTable.jsx     # Candidates table
│   │   │   ├── StatusButtons.jsx  # Status action buttons
│   │   │   └── CvModal.jsx        # CV viewer modal
│   │   ├── services/
│   │   │   └── api.js        # Axios API client
│   │   └── test/
│   ├── tests/                # Vitest test suites
│   └── package.json
│
├── docs/                     # Documentation
│   ├── vision.md            # Project vision
│   ├── data-model.md        # Database schema
│   └── prompts/              # Prompt history
│
├── openspec/                 # OpenSpec change management
│   ├── changes/
│   │   ├── backend-candidate-api/  # Backend change artifacts
│   │   └── frontend-candidate-ui/  # Frontend change artifacts
│   └── specs/
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### 1. Backend Setup

```bash
cd backend
npm install
npm start
```

Server starts at `http://localhost:3000`.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App opens at `http://localhost:5173`.

The Vite dev server proxies `/api` requests to the backend, so no CORS issues during development.

### 3. Open the App

| Route | Page | Description |
|-------|------|-------------|
| `http://localhost:5173/` | Application Form | Candidates submit their application |
| `http://localhost:5173/admin` | Admin Panel | View and manage candidates |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/candidates` | Create a new candidate |
| `GET` | `/api/candidates` | List all candidates |
| `GET` | `/api/candidates/:id` | Get candidate by ID |
| `PATCH` | `/api/candidates/:id/status` | Update candidate status |
| `POST` | `/api/candidates/:id/cv` | Upload PDF CV (multipart, field: `cv`) |
| `GET` | `/api/candidates/:id/cv` | Serve CV file |

Full OpenAPI spec at `openspec/changes/backend-candidate-api/openapi.yaml`.

## Data Model

### Candidate

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| id | UUID (string) | yes | Auto-generated |
| name | string | yes | |
| email | string | yes | Validated format |
| phone | string | no | |
| age | string | no | |
| country | string | no | |
| city | string | no | |
| english_level | integer | no | 0=A1, 1=A2, 2=B1, 3=B2, 4=C1, 5=C2 |
| status | string | no | Accepted / Rejected / In review (default) |
| pdf_reference | string | no | CV filename (empty if none) |
| createdAt | datetime | yes | Auto-set |
| updatedAt | datetime | yes | Auto-set |

### English Level Colors (Admin Table)

| Level | Value | Color |
|-------|-------|-------|
| B2, C1, C2 | ≥ 3 | Green |
| B1 | 2 | Yellow |
| A1, A2 | < 2 | Red |

## Running Tests

### Backend (Jest)

```bash
cd backend
npm test
```

34 tests across 3 suites (candidates, status, CV).

### Frontend (Vitest)

```bash
cd frontend
npm test
```

15 tests across 3 suites (API service, form, admin table).

## OpenSpec Changes

This project uses OpenSpec for spec-driven development:

| Change | Purpose | Status |
|--------|---------|--------|
| `backend-candidate-api` | REST API for candidate CRUD, status, CV | Complete |
| `frontend-candidate-ui` | Candidate form + admin table UI | Complete |

## Out of Scope

- Authentication / authorization
- Email notifications
- Creating open positions
- Replying to candidates
