# Frontend Candidate UI

## Prompt

Create the frontend side for the recruitment app based on docs/vision.md and docs/data-model.md. We already have the backend API. Need to create:
- A candidate application form page (responsive, react-hook-form, PrimeReact)
- An admin page with candidates table, status actions (Accepted/Rejected/In review buttons), CV modal view, english level highlighting (B2+ green, B1 yellow, lower red)
- Alerts for API responses
- TDD with Vitest

## Response

Created new OpenSpec change named `frontend-candidate-ui` using the spec-driven schema. Located at `openspec/changes/frontend-candidate-ui/`. First artifact (proposal) is ready.

## Date

2026-06-15

---

## Prompt 2

Apply the frontend-candidate-ui change — implement all tasks. Create React/Vite frontend with PrimeReact, react-hook-form, TDD with Vitest.

## Response

Implemented the full frontend React application. All 42 tasks completed:

**Frontend structure** (`/frontend`):
- `src/App.jsx` — BrowserRouter with Menubar, routes `/` and `/admin`
- `src/App.css` — Responsive layout, english level color classes (B2+ green, B1 yellow, lower red)
- `src/components/CandidateForm.jsx` — Form with all fields, english level dropdown, CV file upload, react-hook-form validation, toast alerts
- `src/components/AdminTable.jsx` — PrimeReact DataTable with status + CV action columns, english level highlighting
- `src/components/StatusButtons.jsx` — Accepted/Rejected/In review buttons per row
- `src/components/CvModal.jsx` — Dialog with iframe to display PDF CV
- `src/services/api.js` — Axios client with createCandidate, listCandidates, getCandidate, updateStatus, uploadCv

**Tests** (15 passing):
- `api.test.js` — 5 tests mocking axios
- `CandidateForm.test.jsx` — 5 tests (render fields, validation, submit, errors)
- `AdminTable.test.jsx` — 5 tests (load candidates, empty, level highlighting)

## Date

2026-06-15
