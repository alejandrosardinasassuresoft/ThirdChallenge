## ADDED Requirements

### Requirement: Create candidate profile
The system SHALL allow creating a new candidate profile with name, email, phone, age, country, city, and english_level. The system SHALL auto-generate a UUID for id and set createdAt/updatedAt timestamps.

#### Scenario: Successful creation with valid data
- **WHEN** a POST request is sent to `/api/candidates` with all required fields
- **THEN** the system SHALL return HTTP 201 with the created candidate object including a generated id and timestamps

#### Scenario: Reject creation with missing required fields
- **WHEN** a POST request is sent to `/api/candidates` without a required field (e.g., name)
- **THEN** the system SHALL return HTTP 400 with a validation error message

#### Scenario: Reject creation with invalid email format
- **WHEN** a POST request is sent to `/api/candidates` with an invalid email
- **THEN** the system SHALL return HTTP 400 with a validation error message

### Requirement: List all candidates
The system SHALL return a list of all candidate profiles.

#### Scenario: Returns all candidates
- **WHEN** a GET request is sent to `/api/candidates`
- **THEN** the system SHALL return HTTP 200 with an array of candidate objects

#### Scenario: Returns empty array when no candidates exist
- **WHEN** a GET request is sent to `/api/candidates` and no candidates have been created
- **THEN** the system SHALL return HTTP 200 with an empty array

### Requirement: View single candidate profile
The system SHALL return a single candidate profile by its id.

#### Scenario: Returns candidate by ID
- **WHEN** a GET request is sent to `/api/candidates/:id` with a valid id
- **THEN** the system SHALL return HTTP 200 with the candidate object

#### Scenario: Return 404 for non-existent candidate
- **WHEN** a GET request is sent to `/api/candidates/:id` with a non-existent id
- **THEN** the system SHALL return HTTP 404 with a not-found error message
