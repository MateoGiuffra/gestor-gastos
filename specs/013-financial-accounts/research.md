# Research: Financial Accounts

**Feature**: 013-financial-accounts

## Technical Decisions

### Decision 1: Initial Balance Handling
- **Decision**: When creating an account, the user can specify an initial balance. The system will automatically generate an "Initial Balance" transaction to reflect this starting amount.
- **Rationale**: Keeps the general ledger consistent. The account balance is always the sum of all its transactions, avoiding complex logic for a separate "base balance".
- **Alternatives considered**: Setting a static "starting_balance" column. Rejected because it complicates balance calculations over time.

### Decision 2: Active Account Persistence
- **Decision**: The currently selected/active account will be stored in the browser's `localStorage`.
- **Rationale**: Reduces database hits. Allows a user to have different active accounts on different devices (e.g., managing "Cash" on mobile and "Bank" on desktop).
- **Alternatives considered**: Storing the preference in the database. Rejected to favor performance and device-specific workflows for the MVP.

### Decision 3: Single Currency Model
- **Decision**: The system will assume a single global currency for all accounts and transactions. No explicit currency fields or conversion logic will be added.
- **Rationale**: Significantly reduces the complexity of the MVP. Adding multicurrency support requires fetching exchange rates, storing historical rates, and complex dashboard aggregations.
- **Alternatives considered**: Basic or full multicurrency support. Rejected due to scope constraints.

### Decision 4: Account Deletion Strategy
- **Decision**: Deleting an account will perform a cascade delete of all associated transactions.
- **Rationale**: Simplifies data integrity. If an account is gone, its history is gone. We assume users are warned before this destructive action. The "Main" or last remaining account cannot be deleted.
- **Alternatives considered**: Soft deletes or reassigning transactions. Rejected to keep the MVP simple.
