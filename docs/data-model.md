# Data model

## Candidate profile

| Field | Type | Required | Default value |
|--------|------|---------|---------------|
| id | uuid | yes | uuid generated |
| name | string | yes | empty string |
| email | string | yes | empty string |
| phone | string | yes | empty string |
| age | string | yes | empty string |
| country | string | yes | empty string |
| city | string | yes | empty string |
| english_level | number | yes | 0 |
| pdf_reference | string | yes | empty string |
| createdAt | datetime | yes | date now |
| updatedAt | datetime | yes | same date as createdAt |

## english highlights enum

| Field | Type | value |
|-------|------|-------|
| A1 | number | 0
| A2 | number | 1
| B1 | number | 2
| B2 | number | 3
| C1 | number | 4
| C2 | number | 5

