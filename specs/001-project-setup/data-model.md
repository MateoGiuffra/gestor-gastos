# Data Model: Gestor de Gastos

## Entities

### User
- `id`: UUID (Primary Key, matches Supabase Auth UID)
- `email`: String (Unique)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### FinancialAccount
- `id`: UUID (Primary Key)
- `userId`: UUID (Foreign Key to User)
- `name`: String (e.g., "Cash", "Mercado Pago", "Galicia")
- `type`: Enum (`CASH`, `BANK`, `WALLET`)
- `balance`: Decimal (Precision 20, Scale 2)
- `currency`: String (Default: `ARS`)
- `createdAt`: DateTime
- `updatedAt`: DateTime

### Transaction
- `id`: UUID (Primary Key)
- `accountId`: UUID (Foreign Key to FinancialAccount)
- `amount`: Decimal (Precision 20, Scale 2)
- `date`: DateTime
- `categoryId`: UUID (Foreign Key to Category)
- `description`: String?
- `metadata`: JSONB (Required for idempotency: `{ sourceId: string, provider: string }`)
- `createdAt`: DateTime

### Category
- `id`: UUID (Primary Key)
- `name`: String
- `type`: Enum (`INCOME`, `EXPENSE`)
- `icon`: String? (Identifier for UI icon)

### Tag
- `id`: UUID (Primary Key)
- `name`: String (Unique)

## Relationships

- **User → FinancialAccount**: One-to-Many (A user has many accounts).
- **FinancialAccount → Transaction**: One-to-Many (An account has many transactions).
- **Category → Transaction**: One-to-Many (A category is assigned to many transactions).
- **Transaction ↔ Tag**: Many-to-Many (A transaction has many tags, a tag belongs to many transactions).

## Validation Rules (Zod)

### CreateTransactionSchema
- `amount`: Must be a positive decimal (for expense, sign is handled by type or explicit negative).
- `accountId`: Must exist.
- `categoryId`: Must exist.
- `metadata`: Must contain `sourceId` if automated.

### CreateAccountSchema
- `name`: Required, max 50 chars.
- `type`: Must be one of `CASH`, `BANK`, `WALLET`.
- `balance`: Initial balance decimal.
