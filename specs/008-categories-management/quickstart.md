# Quickstart: Categories Management

## Setup

1. **Database**: Run Prisma migration to update the `Category` model.
   ```bash
   pnpm prisma migrate dev --name add_category_fields
   ```

2. **Backend**: 
   - Implement `AssetService` with the Lucide icon registry.
   - Implement `CategoryService` with creation and listing logic.
   - Register routes in `CategoryController`.

3. **Frontend**:
   - Install dependencies: `pnpm add react-window react-colorful`.
   - Update `i18n` files (`es.json`, `en.json`) with new UI labels and default category names.
   - Create `useCategories` hook to handle seed + API merge.

## Verification

### API
- `GET /api/assets/icons`: Should return a list of icons.
- `POST /api/categories`: Create a test category.

### UI
- Navigate to `/categories`.
- Toggle between 'GASTOS' and 'INGRESOS' tabs.
- Open 'Create' modal, select a color, search for an icon in 'Ver más', and save.
- Verify the new category appears in the grid.
