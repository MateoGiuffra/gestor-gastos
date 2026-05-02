# Quickstart: Dashboard and Navigation

This guide helps you set up and test the Dashboard feature.

## Backend Setup

1. **Database**: Ensure you have seed data for `Category` and `Transaction`.
   ```bash
   npx prisma db seed
   ```
2. **Environment**: Verify `DATABASE_URL` is set to your Supabase instance.
3. **Run API**:
   ```bash
   cd apps/api
   pnpm dev
   ```

## Frontend Setup

1. **Install Dependencies**:
   ```bash
   cd apps/web
   pnpm add recharts date-fns
   ```
2. **Run Web**:
   ```bash
   cd apps/web
   pnpm dev
   ```

## Testing the Flow

1. **Dashboard View**:
   - Navigate to `/dashboard`.
   - Verify that 'GASTOS' and 'MES' are selected by default.
   - Verify the Donut Chart displays the total amount.
2. **Filtering**:
   - Toggle to 'INGRESOS'. Verify data updates.
   - Change period to 'AÑO'. Verify data updates.
3. **Drill-down**:
   - Click a category row in the breakdown list.
   - Verify redirection to `/transactions` with the correct category and date filters applied.
4. **Persistence**:
   - Refresh the page.
   - Verify that your last selected Type and Period are restored.
