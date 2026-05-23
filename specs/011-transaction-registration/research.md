# Research: Transaction Registration

## Findings

### 1. Account Selection & Context
- **Decision**: Transactions will be linked to a `FinancialAccount`. By default, we will use the user's "Main" account.
- **Rationale**: The user confirmed that every user has a default account and transactions should follow the current context.

### 2. Tags Implementation
- **Decision**: Show tags previously used by the user.
- **Rationale**: The schema has global tags. To provide a personalized experience, we need to fetch tags that have been associated with the user's previous transactions.
- **Visuals**: Use "chips" with a delete (X) icon for selected tags.

### 3. Last Registered Day
- **Decision**: Add an endpoint `GET /transactions/latest-date`.
- **Rationale**: Required for the "Last Registered Day" quick action in the date picker.

### 4. Category Grid Prioritization
- **Decision**: Hardcode the priority list. "More" button opens a dedicated modal with the full list.
- **Rationale**: Keeps the main form fast while allowing full access to all categories.

### 5. Amount Limit
- **Decision**: Limit amount to 999,999,999.99.
- **Rationale**: Prevents accidental large inputs and ensures UI stability.

## Alternatives Considered
- **Inline Category Expansion**: Rejected in favor of a Modal for better organization.
- **Dropdown for Tags**: Chips with (X) chosen for better mobile-friendliness.
