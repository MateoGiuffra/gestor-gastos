# Quickstart: Financial Accounts

**Feature**: 013-financial-accounts

## Developer Testing Guide

1. **Database Migration**:
   - Run `npx prisma migrate dev --name add_accounts` in `apps/api`.
   - Restart the backend to apply changes.

2. **Verify User Hook**:
   - Delete your test user from the database or register a new one.
   - Assert that an account with name "Principal" was automatically created in the `accounts` table.

3. **Verify API Endpoints**:
   - `GET /api/accounts`: Should list your accounts.
   - `POST /api/accounts`: Add an account "Billetera" with `initialBalance: 500`. Verify that a transaction was also generated.

4. **Verify Frontend UI**:
   - Navigate to `/accounts`.
   - The UI should display your accounts.
   - Clicking an account should set it as active (saved to Local Storage) and redirect to the dashboard.
   - The dashboard and all components should now reflect only the data associated with the selected account.
