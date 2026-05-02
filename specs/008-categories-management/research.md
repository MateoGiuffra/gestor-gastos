# Research: Categories Management Feature

## Decisions

### 1. Icon Library & Management
- **Decision**: Use **Lucide React** as the primary icon library.
- **Rationale**: It is already used in the project (`FormField.tsx`) and provides a consistent, high-quality aesthetic. With +1400 icons, it easily covers the "+400" requirement.
- **Implementation**:
    - Backend: Define a static JSON file or an array in a service that lists allowed icon names and their categories (finanzas, transporte, etc.).
    - Frontend: Dynamic import or a large map of Lucide components. For virtualization, we need to pass icon names and render them dynamically.

### 2. Grid Virtualization
- **Decision**: Use **`react-window`** for the Icon Gallery modal.
- **Rationale**: It is lightweight, widely used, and specifically designed for rendering large lists or grids efficiently at 60 FPS.
- **Alternatives considered**: `react-virtuoso` (more features but slightly heavier). Given the project's premium feel but simple grid, `react-window` is sufficient.

### 3. Color Selection
- **Decision**: Use **`react-colorful`** for the custom color picker.
- **Rationale**: It is a tiny, dependency-free color picker for React with a great UX. It fits well in a modal without bloating the bundle.
- **Presets**: Implement a row of Tailwind-based color circles (e.g., Emerald-500, Rose-500, Sky-500, Amber-500, etc.) as the "Sugeridos".

### 4. Hybrid Category Merging
- **Decision**: Merge logic will reside in a **Frontend Service/Hook**.
- **Rationale**: The user explicitly requested "fusionar en el front". This allows the application to be partially functional even if the API fails (fallback to hardcoded defaults).
- **Implementation**:
    - `useCategories` hook will:
        1. Load hardcoded list from a constants file.
        2. Fetch custom categories from `GET /categories`.
        3. deduplicate (though Uniqueness is handled by DB) and sort.

### 5. Backend Validation
- **Decision**: Use a **Zod schema** in the controller and a dedicated **AssetService** to validate `icon_path`.
- **Rationale**: Ensures that custom categories only use icons that the frontend can actually render.

## Technical Unknowns (Resolved)

| Unknown | Finding |
|---------|---------|
| Icon Source | Lucide React library icons will be mapped and categorized. |
| DB Schema | `Category` needs `userId` (optional), `color`, and uniqueness constraints. |
| i18n Strategy | UI uses `useTranslation`. Default category names will be in i18n files. Custom names are stored as-is. |
