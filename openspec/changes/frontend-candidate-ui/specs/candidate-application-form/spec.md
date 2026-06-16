## ADDED Requirements

### Requirement: Render candidate application form
The system SHALL render a responsive form with all candidate profile fields: name, email, phone, age, country, city, english level (dropdown A1-C2), and CV file upload. The form SHALL use react-hook-form for state management and validation.

#### Scenario: Display all form fields on load
- **WHEN** the candidate navigates to the application form page
- **THEN** the system SHALL display input fields for name, email, phone, age, country, city, a dropdown for english level (A1, A2, B1, B2, C1, C2), and a file upload for CV

#### Scenario: Form is responsive
- **WHEN** the form is viewed on mobile and desktop viewports
- **THEN** the form layout SHALL adapt to the screen size

### Requirement: Validate required fields on submit
The system SHALL validate that at least name and email are provided and email has valid format before submission.

#### Scenario: Show validation errors for empty required fields
- **WHEN** the candidate clicks submit with empty name field
- **THEN** the system SHALL display a validation error message for the name field

#### Scenario: Show validation error for invalid email
- **WHEN** the candidate submits with an invalid email format
- **THEN** the system SHALL display a validation error message for the email field

### Requirement: Submit form to API
The system SHALL send the form data as a POST request to `/api/candidates` and handle the API response.

#### Scenario: Successful submission
- **WHEN** the candidate fills all required fields and clicks submit
- **THEN** the system SHALL send a POST request to `/api/candidates` with the form data and display a success alert

#### Scenario: Show error alert on API failure
- **WHEN** the API returns an error response
- **THEN** the system SHALL display an error alert with the API error message

### Requirement: Upload PDF CV
The system SHALL allow the candidate to select and attach a PDF file as their CV.

#### Scenario: Attach valid PDF file
- **WHEN** the candidate selects a PDF file for the CV field
- **THEN** the file SHALL be added to the form data for submission

#### Scenario: Reject non-PDF file selection
- **WHEN** the candidate selects a non-PDF file
- **THEN** the system SHALL display an error message indicating only PDF files are accepted
