## Why

The backend API is already built. The frontend is needed so candidates can submit applications and admins can manage candidate records through a UI.

## What Changes

- Create new `/frontend` project folder with React + Vite + PrimeReact + react-hook-form
- Implement candidate application form page with all data model fields and PDF CV upload
- Implement admin page with candidates table, status management, CV modal viewer, and english level color highlighting
- Full test coverage with Vitest following TDD
- Alerts to display API responses

## Capabilities

### New Capabilities
- `candidate-application-form`: Responsive form using react-hook-form with all candidate profile fields, english level dropdown (A1-C2), and PDF CV upload.
- `admin-candidate-table`: PrimeReact DataTable listing all candidates with status action buttons (Accepted/Rejected/In review), english level highlighting (B2+ green, B1 yellow, lower red), CV modal viewer, and API response alerts.

### Modified Capabilities
- None.

## Impact

- New `/frontend` directory at the repo root
- Dependencies: React, Vite, PrimeReact, PrimeIcons, react-hook-form, axios, Vitest, @testing-library/react
- API calls to `http://localhost:3000/api/candidates` (the existing backend)
- No changes to existing backend or other code
