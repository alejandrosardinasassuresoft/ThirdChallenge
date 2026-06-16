## ADDED Requirements

### Requirement: Upload PDF CV for candidate
The system SHALL allow uploading a PDF file as a candidate's CV. Only PDF files SHALL be accepted. The system SHALL store the file and update the candidate's pdf_reference field.

#### Scenario: Successful upload of valid PDF
- **WHEN** a POST request is sent to `/api/candidates/:id/cv` with a valid PDF file
- **THEN** the system SHALL return HTTP 200 with the updated candidate object including the pdf_reference

#### Scenario: Reject non-PDF file
- **WHEN** a POST request is sent to `/api/candidates/:id/cv` with a non-PDF file
- **THEN** the system SHALL return HTTP 400 with an error message indicating only PDF files are accepted

#### Scenario: Reject file exceeding size limit
- **WHEN** a POST request is sent to `/api/candidates/:id/cv` with a file exceeding the maximum allowed size
- **THEN** the system SHALL return HTTP 400 with an error message

#### Scenario: Return 404 for non-existent candidate
- **WHEN** a POST request is sent to `/api/candidates/:id/cv` with a non-existent id
- **THEN** the system SHALL return HTTP 404 with a not-found error message

### Requirement: Serve CV file
The system SHALL serve a candidate's stored CV file for viewing.

#### Scenario: Return CV file for existing candidate with CV
- **WHEN** a GET request is sent to `/api/candidates/:id/cv`
- **THEN** the system SHALL return HTTP 200 with the PDF file content and the correct Content-Type header

#### Scenario: Return 404 when no CV exists
- **WHEN** a GET request is sent to `/api/candidates/:id/cv` and the candidate has no CV uploaded
- **THEN** the system SHALL return HTTP 404 with a not-found error message
