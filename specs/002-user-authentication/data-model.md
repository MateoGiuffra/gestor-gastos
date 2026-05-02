# Data Model: User Authentication

## Entities

### User
Represents a person authorized to use the system.

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String (UUID) | Primary key | Unique, Auto-gen |
| email | String | User's email address | Unique, Indexed |
| username | String | User's handle | Unique, Indexed |
| password_hash | String | Bcrypt hashed password | Not Null |
| failed_attempts | Int | Counter for brute force protection | Default: 0 |
| locked_until | DateTime? | Timestamp when lockout expires | Nullable |
| createdAt | DateTime | Record creation time | Auto-gen |
| updatedAt | DateTime | Last record update time | Auto-update |

## Relationships
- A **User** will be the root owner for all subsequent entities (Transactions, Categories, etc.) in the system.

## Validation Rules (Zod)

### Registration Schema
- `email`: Valid email format.
- `username`: 3-20 characters, alphanumeric.
- `password`: Minimum 8 characters, at least 1 uppercase, 1 number, 1 special character.

### Login Schema
- `email`: Valid email format.
- `password`: Non-empty.
