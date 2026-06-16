## ADDED Requirements

### Requirement: Display candidates table
The system SHALL fetch and display all candidates in a PrimeReact DataTable with columns for name, email, phone, age, country, city, english level, status, and actions.

#### Scenario: Load candidates on page mount
- **WHEN** the admin navigates to the candidates list page
- **THEN** the system SHALL fetch candidates from GET `/api/candidates` and display them in a table

#### Scenario: Show empty table message
- **WHEN** there are no candidates in the system
- **THEN** the table SHALL display a "No candidates found" message

### Requirement: Highlight english level with colors
The system SHALL apply color coding to the english level column: B2, C1, C2 (value >= 3) in green, B1 (value 2) in yellow, A1, A2 (value < 2) in red.

#### Scenario: Highlight B2+ in green
- **WHEN** a candidate has english_level of 3 (B2) or higher
- **THEN** the cell SHALL have a green background

#### Scenario: Highlight B1 in yellow
- **WHEN** a candidate has english_level of 2 (B1)
- **THEN** the cell SHALL have a yellow background

#### Scenario: Highlight lower levels in red
- **WHEN** a candidate has english_level below 2 (A1 or A2)
- **THEN** the cell SHALL have a red background

### Requirement: View candidate CV in modal
The system SHALL allow the admin to view a candidate's uploaded CV in a modal dialog.

#### Scenario: Open CV modal
- **WHEN** the admin clicks a "View CV" button for a candidate with a CV
- **THEN** the system SHALL fetch the CV from GET `/api/candidates/:id/cv` and display it in a modal

#### Scenario: Show no-CV message
- **WHEN** the admin clicks "View CV" for a candidate without an uploaded CV
- **THEN** the system SHALL display a message indicating no CV is available

### Requirement: Change candidate status
The system SHALL provide action buttons to change a candidate's status to Accepted, Rejected, or In review directly from the table.

#### Scenario: Mark candidate as Accepted
- **WHEN** the admin clicks the "Accepted" button for a candidate
- **THEN** the system SHALL send a PATCH request to `/api/candidates/:id/status` with `{"status": "Accepted"}` and update the table row with a success alert

#### Scenario: Mark candidate as Rejected
- **WHEN** the admin clicks the "Rejected" button for a candidate
- **THEN** the system SHALL send a PATCH request to `/api/candidates/:id/status` with `{"status": "Rejected"}` and update the table row with a success alert

#### Scenario: Mark candidate as In review
- **WHEN** the admin clicks the "In review" button for a candidate
- **THEN** the system SHALL send a PATCH request to `/api/candidates/:id/status` with `{"status": "In review"}` and update the table row with a success alert

#### Scenario: Show error alert on status update failure
- **WHEN** the API returns an error during status update
- **THEN** the system SHALL display an error alert

### Requirement: Show API response alerts
The system SHALL display success/error Toast alerts for all API operations.

#### Scenario: Show success toast
- **WHEN** any API operation succeeds
- **THEN** the system SHALL display a success Toast with the response message

#### Scenario: Show error toast
- **WHEN** any API operation fails
- **THEN** the system SHALL display an error Toast with the error message
