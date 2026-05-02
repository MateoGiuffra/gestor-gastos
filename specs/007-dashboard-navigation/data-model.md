# Data Model: Dashboard and Navigation

This document defines the data structures and relationships for the Dashboard feature.

## Frontend State (NavigationState)

Managed via `useLocalStorage` to persist across sessions.

| Field | Type | Description |
|-------|------|-------------|
| `activeType` | `EXPENSE` \| `INCOME` | Current top-level tab. |
| `activePeriod` | `DAY` \| `WEEK` \| `MONTH` \| `YEAR` \| `CUSTOM` | Current secondary period selection. |
| `customRange` | `{ start: Date, end: Date }` | Specific range when `activePeriod` is `CUSTOM`. |

## Backend Response Model (DashboardSummary)

The summarized data returned by the API for the dashboard view.

### DashboardSummary DTO
- `totalAmount`: `Decimal` (Total sum of all movements in the period).
- `currency`: `String` (e.g., "ARS").
- `period`:
    - `label`: `String` (e.g., "Mayo 2026").
    - `startDate`: `ISO Date String`.
    - `endDate`: `ISO Date String`.
- `categories`: `Array<CategoryBreakdown>` (Sorted by amount DESC).

### CategoryBreakdown
- `id`: `String` (CategoryId).
- `name`: `String` (Category Name).
- `icon`: `String` (Icon identifier/URL).
- `amount`: `Decimal` (Sum for this category).
- `percentage`: `Number` (Relative to totalAmount, 0-100).
- `count`: `Number` (Total transactions in this category).

## Database Perspective

The dashboard relies on the following existing entities:
- **Transaction**: Filtered by `date`, `type` (via Category), and `userId`.
- **Category**: Joined to provide `name` and `icon`.

No new tables are required, but performance should be ensured by indexing `Transaction.date` and `Transaction.categoryId`.
