## ADDED Requirements

### Requirement: Update candidate status
The system SHALL allow updating a candidate's status to one of the valid values: "Accepted", "Rejected", or "In review". The system SHALL update the updatedAt timestamp on change.

#### Scenario: Mark candidate as Accepted
- **WHEN** a PATCH request is sent to `/api/candidates/:id/status` with `{ "status": "Accepted" }`
- **THEN** the system SHALL return HTTP 200 with the updated candidate object

#### Scenario: Mark candidate as Rejected
- **WHEN** a PATCH request is sent to `/api/candidates/:id/status` with `{ "status": "Rejected" }`
- **THEN** the system SHALL return HTTP 200 with the updated candidate object

#### Scenario: Mark candidate as In review
- **WHEN** a PATCH request is sent to `/api/candidates/:id/status` with `{ "status": "In review" }`
- **THEN** the system SHALL return HTTP 200 with the updated candidate object

#### Scenario: Return 404 for non-existent candidate
- **WHEN** a PATCH request is sent to `/api/candidates/:id/status` with a non-existent id
- **THEN** the system SHALL return HTTP 404 with a not-found error message

#### Scenario: Reject invalid status value
- **WHEN** a PATCH request is sent to `/api/candidates/:id/status` with an invalid status value
- **THEN** the system SHALL return HTTP 400 with a validation error message
