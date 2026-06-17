# Recruitment App — Frontend

React SPA for the recruitment web application. Candidates can submit applications and admins can manage candidate records.

## Tech Stack

- **Framework:** React 19 + Vite
- **UI Library:** PrimeReact 10
- **Forms:** react-hook-form
- **HTTP Client:** axios
- **Routing:** react-router-dom v7
- **Testing:** Vitest + @testing-library/react

## Getting Started

```bash
npm install
npm run dev
```

App opens at `http://localhost:5173`.

The Vite dev server proxies `/api` requests to `http://localhost:3000` (the backend). No CORS issues during development.

## Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Application Form | Candidates fill in their profile and upload CV |
| `/admin` | Admin Panel | View candidates table, change status, view CV |

## Project Structure

```
frontend/
├── src/
│   ├── App.jsx                     # Router + navigation menu
│   ├── App.css                     # Layout, responsive, level colors
│   ├── main.jsx                    # Entry point
│   ├── components/
│   │   ├── CandidateForm.jsx       # React Hook Form with validation
│   │   ├── AdminTable.jsx          # PrimeReact DataTable
│   │   ├── StatusButtons.jsx       # Accepted/Rejected/In review buttons
│   │   └── CvModal.jsx             # PDF viewer dialog
│   ├── services/
│   │   └── api.js                  # Axios client
│   └── test/
│       └── setup.js                # Testing library setup
├── tests/                          # Vitest test files
└── vite.config.js                  # Vite config + proxy + Vitest
```

## Features

### Candidate Form
- All profile fields (name, email, phone, age, country, city)
- English level dropdown (A1–C2)
- PDF CV file upload (validates type and size)
- Client-side validation with react-hook-form
- Toast alerts for API responses

### Admin Table
- PrimeReact DataTable with all candidates
- English level color highlighting:
  - B2+ (≥3): Green
  - B1 (=2): Yellow
  - Lower (<2): Red
- Status action buttons (Accepted / Rejected / In review)
- CV viewer in modal dialog
- Toast alerts for all operations

## Running Tests

```bash
npm test
npm run test:watch   # Watch mode
```

15 tests across 3 suites (API service, CandidateForm, AdminTable).

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | (empty — uses same origin via Vite proxy) | Backend API base URL in production |

## Build for Production

```bash
npm run build
```

Output in `dist/`. Serve with any static file server, ensuring `/api` requests are proxied to the backend.
