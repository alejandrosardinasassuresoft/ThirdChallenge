## 1. Project Setup

- [x] 1.1 Scaffold Vite + React project in `/frontend` folder
- [x] 1.2 Install dependencies: primereact, primeicons, react-hook-form, axios, react-router-dom
- [x] 1.3 Install dev dependencies: vitest, @testing-library/react, @testing-library/jest-dom, jsdom
- [x] 1.4 Configure Vitest in `vite.config.js` with jsdom environment
- [x] 1.5 Add PrimeReact theme import and CSS reset in `main.jsx`
- [x] 1.6 Set up React Router with routes: `/` (form) and `/admin` (table)

## 2. API Service Layer (TDD)

- [x] 2.1 Write test: api.createCandidate sends POST and returns data
- [x] 2.2 Write test: api.listCandidates sends GET and returns array
- [x] 2.3 Write test: api.getCandidate sends GET with id and returns candidate
- [x] 2.4 Write test: api.updateStatus sends PATCH with status and returns updated candidate
- [x] 2.5 Write test: api.uploadCv sends POST with FormData
- [x] 2.6 Implement `src/services/api.js` with axios instance and all functions

## 3. Candidate Application Form (TDD)

- [x] 3.1 Write test: renders all form fields (name, email, phone, age, country, city, english level dropdown, CV upload)
- [x] 3.2 Write test: shows validation errors when name is empty on submit
- [x] 3.3 Write test: shows validation error for invalid email format
- [x] 3.4 Write test: calls api.createCandidate on valid submit and shows success toast
- [x] 3.5 Write test: shows error toast on API failure
- [x] 3.6 Write test: form is responsive (renders correctly on mobile viewport)
- [x] 3.7 Implement CandidateForm.jsx component with react-hook-form, validation, CV file input, and submit handler
- [x] 3.8 Wire form into App.jsx at route `/`

## 4. Admin Candidates Table (TDD)

- [x] 4.1 Write test: fetches and renders candidates in table on mount
- [x] 4.2 Write test: displays empty message when no candidates
- [x] 4.3 Write test: highlights B2+ english level in green
- [x] 4.4 Write test: highlights B1 english level in yellow
- [x] 4.5 Write test: highlights lower english level in red
- [x] 4.6 Write test: calls api.updateStatus with "Accepted" and shows success toast
- [x] 4.7 Write test: calls api.updateStatus with "Rejected" and shows success toast
- [x] 4.8 Write test: calls api.updateStatus with "In review" and shows success toast
- [x] 4.9 Write test: shows error toast on status update failure
- [x] 4.10 Write test: opens CV modal for candidate with CV
- [x] 4.11 Write test: shows no-CV message when candidate has no CV
- [x] 4.12 Implement AdminTable.jsx with DataTable, english level cell styling, status buttons
- [x] 4.13 Implement StatusButtons.jsx component with Accepted/Rejected/In review buttons
- [x] 4.14 Implement CvModal.jsx component that fetches and displays PDF
- [x] 4.15 Wire admin page into App.jsx at route `/admin`

## 5. Toast Notifications

- [x] 5.1 Add PrimeReact Toast component to App layout
- [x] 5.2 Implement showSuccess and showError helper functions
- [x] 5.3 Verify success toasts appear on all API operations
- [x] 5.4 Verify error toasts appear on all API failures

## 6. Final Integration

- [x] 6.1 Run full test suite and confirm all tests pass
- [x] 6.2 Start backend, then start frontend, verify manual flow: submit form → see in admin table → change status → view CV
- [x] 6.3 Verify responsive layout on mobile viewport sizes
