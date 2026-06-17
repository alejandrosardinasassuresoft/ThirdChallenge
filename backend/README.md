# Recruitment API — Backend

REST API for candidate profile management, status updates, and CV upload/serving.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **Database:** SQLite (better-sqlite3)
- **File Uploads:** multer (PDF only, 5MB limit)
- **Testing:** Jest + Supertest

## Getting Started

```bash
npm install
npm start
```

Server starts at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/candidates` | Create a new candidate |
| `GET` | `/api/candidates` | List all candidates |
| `GET` | `/api/candidates/:id` | Get candidate by ID |
| `PATCH` | `/api/candidates/:id/status` | Update candidate status (Accepted/Rejected/In review) |
| `POST` | `/api/candidates/:id/cv` | Upload PDF CV (multipart, field: `cv`) |
| `GET` | `/api/candidates/:id/cv` | Serve CV file |

## Request Examples

### Create Candidate

```bash
curl -X POST http://localhost:3000/api/candidates \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "english_level": 3}'
```

### Update Status

```bash
curl -X PATCH http://localhost:3000/api/candidates/:id/status \
  -H "Content-Type: application/json" \
  -d '{"status": "Accepted"}'
```

### Upload CV

```bash
curl -X POST http://localhost:3000/api/candidates/:id/cv \
  -F "cv=@document.pdf"
```

## Project Structure

```
backend/
├── src/
│   ├── app.js              # Express app (CORS, JSON, logger, error handler)
│   ├── db.js               # SQLite init with candidates table
│   ├── index.js            # Server entry point
│   ├── routes/
│   │   ├── candidates.js   # POST / GET / GET :id
│   │   ├── status.js       # PATCH :id/status
│   │   └── cv.js           # POST/GET :id/cv
│   ├── services/           # Business logic + validation
│   ├── repositories/       # SQLite queries
│   └── middleware/          # Multer config
├── tests/                  # Jest test suites
├── uploads/                # Stored CV files
└── package.json
```

## Running Tests

```bash
npm test
```

17 tests across 3 suites (candidates, status, CV). Uses in-memory SQLite for isolation.

## Data Model

### candidates table

| Column | Type | Notes |
|--------|------|-------|
| id | TEXT (UUID) | Primary key, auto-generated |
| name | TEXT | Required |
| email | TEXT | Required, validated format |
| phone | TEXT | |
| age | TEXT | |
| country | TEXT | |
| city | TEXT | |
| english_level | INTEGER | 0=A1, 1=A2, 2=B1, 3=B2, 4=C1, 5=C2 |
| status | TEXT | Default: "In review" |
| pdf_reference | TEXT | CV filename |
| createdAt | TEXT | ISO datetime |
| updatedAt | TEXT | ISO datetime |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Server port |
