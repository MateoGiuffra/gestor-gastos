# Quickstart: Transaction Registration

## Prerequisites
- Backend and Frontend running: `pnpm run dev` from the root.
- Database migrated: `pnpm prisma migrate dev`.

## Local Testing Flow

### 1. Backend Verification
You can test the new endpoints using `curl` or a REST client:

**Create Transaction**:
```bash
curl -X POST http://localhost:3001/api/transactions \
  -H "Content-Type: application/json" \
  -d '{
    "accountId": "your-account-id",
    "categoryId": "category-id",
    "amount": 100.50,
    "date": "2026-05-02T12:00:00Z",
    "description": "Quickstart test"
  }'
```

### 2. Frontend Verification
1. Navigate to `http://localhost:3000`.
2. Locate the yellow **Plus (+)** button at the bottom right.
3. Click it to open the registration modal.
4. Fill the form:
   - Select **Alimentación** (green icon).
   - Click **Ayer**.
   - Type "Test tag" and click **Add**.
5. Click **Guardar**.

## Troubleshooting
- **Categories missing**: Ensure `pnpm run seed` has been executed or that the `CategoryService` is fetching default categories correctly.
- **Account error**: The frontend should automatically pick the "Main" account. If it fails, check the user's financial accounts in the DB.
