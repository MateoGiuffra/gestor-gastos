# Data Model: Transaction Registration

## Entities

### Transaction (Existing)
Represents a financial movement.
- `amount`: Decimal(20, 2), capped at 999,999,999.99
- `description`: String? (Comment, up to 2000 chars)

## Validation Rules (Zod)

### CreateTransactionSchema
- `accountId`: required, uuid
- `categoryId`: required, uuid
- `amount`: required, number, positive, max 999,999,999.99
- `date`: required, date string or object
- `description`: optional, string, max 2000
- `tags`: optional, array of strings (names)
