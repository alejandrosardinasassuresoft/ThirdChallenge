## Context

The backend API is complete and running. The frontend is a greenfield React application that will consume the existing API. Two user types interact: candidates (submit applications) and admins (manage candidates). No authentication is required.

## Goals / Non-Goals

**Goals:**
- Responsive candidate application form with validation, CV upload, and API submission
- Admin candidates table with status management, english level highlighting, CV modal
- Toast alerts for all API responses
- Full Vitest + Testing Library test coverage (TDD)
- PrimeReact component library throughout

**Non-Goals:**
- Authentication / authorization
- Notifications
- Creating open positions
- Replying to candidates
- Backend modifications

## C4 Architecture

### System Context (Level 1)

```mermaid
C4Context
  title System Context - Recruitment Frontend

  Person(candidate, "Candidate", "Submits job application via the form")
  Person(admin, "Administrator", "Manages candidate records")
  System(frontend, "Recruitment Frontend", "React SPA with PrimeReact UI")
  System_Ext(backend, "Recruitment API", "Node.js + Express REST API")

  Rel(candidate, frontend, "Fills application form", "HTTPS")
  Rel(admin, frontend, "Views and manages candidates", "HTTPS")
  Rel(frontend, backend, "API calls (REST)", "JSON/HTTPS")
```

### Container Diagram (Level 2)

```mermaid
C4Container
  title Container Diagram - Frontend Application

  Person(candidate, "Candidate", "Submits applications")
  Person(admin, "Administrator", "Manages candidates")
  System_Ext(api, "Recruitment API", "localhost:3000")

  Container_Boundary(frontend, "Frontend SPA") {
    Container(router, "React Router", "React Router v6", "Client-side routing between pages")
    Container(formPage, "Application Form Page", "React, PrimeReact", "Candidate form with react-hook-form")
    Container(adminPage, "Admin Candidates Page", "React, PrimeReact", "DataTable with status actions")
    Container(apiService, "API Service", "Axios", "HTTP client for backend communication")
    Container(toast, "Toast Notifications", "PrimeReact Toast", "Success/error alerts for API responses")
  }

  Rel(candidate, formPage, "Submits application")
  Rel(admin, adminPage, "Manages candidates")
  Rel(formPage, apiService, "POST /api/candidates")
  Rel(adminPage, apiService, "GET/PATCH /api/candidates")
  Rel(apiService, api, "HTTP requests", "JSON/HTTPS")
  Rel(formPage, toast, "Shows result alerts")
  Rel(adminPage, toast, "Shows result alerts")
```

## Decisions

### 1. Vite + React with JavaScript (not TypeScript)
**Why:** The vision specifies Vite. Using plain JSX keeps things simple and avoids TypeScript tooling overhead. Alternatives: CRA (deprecated), Next.js (overkill for 2 pages).

### 2. PrimeReact for UI components
**Why:** Mandated by the vision. Provides DataTable, Toast, Dialog (modal), Dropdown, FileUpload, etc. out of the box.

### 3. react-hook-form for form management
**Why:** Mandated by the vision. Provides performant form state management with built-in validation.

### 4. Axios for HTTP client
**Why:** Cleaner API than fetch for form data (multipart) and JSON. Interceptors for error handling. Alternatives: fetch (more boilerplate for multipart).

### 5. React Router v6 for routing
**Why:** Standard React routing. Two simple routes: `/` (form) and `/admin` (table). No nested routing needed.

### 6. Single component per page pattern
**Why:** Each page is self-contained. The form page has the form component inline. The admin page has DataTable + CV modal + status buttons in one component. No complex state management library needed (Redux, Zustand would be overkill).

### 7. Vitest + @testing-library/react for tests
**Why:** Mandated by the vision. Vitest is the Vite-native test runner. Testing Library provides component-level testing.

### 8. CSS with plain CSS modules or inline PrimeReact theme
**Why:** PrimeReact provides most styling. No need for Tailwind or styled-components. Basic responsive adjustments via CSS in `App.css`.

## Project Structure

```
/frontend
  /src
    /components
      CandidateForm.jsx
      AdminTable.jsx
      CvModal.jsx
      StatusButtons.jsx
    /services
      api.js
    App.jsx
    App.css
    main.jsx
  /tests
    CandidateForm.test.jsx
    AdminTable.test.jsx
  index.html
  vite.config.js
  package.json
```

## Risks / Trade-offs

- **No auth** → [Risk] Anyone can access admin page. [Mitigation] Explicitly out of scope per vision; implement if needed later.
- **No state management library** → [Risk] Prop drilling if more pages added. [Mitigation] Acceptable for 2-page app; add Zustand/Redux if app grows.
- **API base URL hardcoded** → [Risk] Must change for production. [Mitigation] Use VITE_API_URL env variable with `http://localhost:3000` as default.

## Open Questions

- Should the admin page be at `/admin` or a different path? **Decision: `/admin`.**
- Single form page or separate pages for each step? **Decision: Single page, one form.**
