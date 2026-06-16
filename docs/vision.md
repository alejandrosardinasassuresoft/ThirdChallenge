# Vision document

## Purpose

The recruitment web application allows candidates apply to open positions, admins will be allowed to handle postulation records.

## Goals

Candidates should be able to:
- Fill a form to apply to open positions.
- CV sent should be saved.
- Data is persisted on database by an API.
- Form displayed should be responsive.

Administrators should be able to:
- See the list of condidates.
- View candidates profile.
- Mark as "Accepted", "Rejected" or "In review".

The system should be able to:
- Save all data registered in the form.
- Store CV's attached to the form.
- In the table of candidates, we need hightlight b2+ in green, b1 in yellow, lowers in red.
- CV should be able to be to see in a modal in the page

## Non Goals

The system will not include:
- Authentication.
- Notifications.
- Set new open positions.
- Response candidates.

## Constrains

- Backend and frontend should live in different folders.
- REST API is required to save data.
- Mysqlite will be the database used.
- React with vite will be the framework for frontend.
- CV's uploaded should be just pdf.
- UI should be responsive.
- Alerts should be used to show API responses in UI.
- UI should use primereact.
- Form should use react-hook-form.
- Vites will be used for test on frontend.
- Jest will be used for test on backend.
- All implementation should have unit test.
- We should use develop using TDD.