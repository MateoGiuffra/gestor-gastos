# Feature Specification: Categories Management

**Feature Branch**: `008-categories-management`  
**Created**: 2026-05-01  
**Status**: Draft  
**Input**: User description: "Especificar la funcionalidad y UI de la página 'Categorías', la cual debe gestionar la visualización y creación de categorías para Gastos e Ingresos..."

## Clarifications

### Session 2026-05-01
- Q: Alcance de la Gestión (Edición y Eliminación) → A: Solo Ver y Crear.
- Q: Internacionalización de Categorías Personalizadas → A: Nombre Único (el usuario ingresa un solo nombre que persiste en todos los idiomas).
- Q: Unicidad de Categorías → A: Por Tipo (el nombre debe ser único dentro de su categoría Gasto/Ingreso, pero puede repetirse entre tipos).
- Q: Experiencia de Usuario en el Catálogo de Iconos → A: Buscador por Texto + Filtrado por Categorías (finanzas, transporte, compras, comida y bebida, casa, salud, belleza, entretenimiento, cuentas, rutina, relax, educación, familia/hijos, granja, otros).
- Q: Paleta de Colores Sugeridos (Presets) → A: Paleta Estándar Moderna (usar una selección de colores vibrantes y variados como los de Tailwind 500/600).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View and Filter Categories (Priority: P1)

As a user, I want to see a list of my expense and income categories in a visually appealing grid so I can easily identify them and switch between types.

**Why this priority**: Core functionality of the page. Users must be able to see existing categories before managing them.

**Independent Test**: Can be tested by navigating to the Categories page and verifying the presence of default categories in both 'GASTOS' and 'INGRESOS' tabs.

**Acceptance Scenarios**:

1. **Given** the user is on the Categories page, **When** they click on the 'INGRESOS' tab, **Then** they should see income-related categories (e.g., 'Salarios', 'Interés').
2. **Given** the user is viewing the grid, **When** they look at a category, **Then** it should display a circular icon with its representative color and a capitalized name below.
3. **Given** the system is set to English, **When** the user views categories, **Then** the default category names should be displayed in English.

---

### User Story 2 - Create Custom Category (Priority: P1)

As a user, I want to add new categories with specific names, colors, and icons so I can tailor the application to my specific tracking needs.

**Why this priority**: Essential for personalization.

**Independent Test**: Can be tested by filling out the creation form and verifying the new category appears in the grid.

**Acceptance Scenarios**:

1. **Given** the user is in the creation flow, **When** they provide a name, select a color via the picker, and choose an icon, **Then** the new category should be saved and displayed.
2. **Given** the creation modal is open, **When** the user toggles the type between 'Gasto' and 'Ingreso', **Then** the category should be correctly classified.

---

### User Story 3 - Browse Comprehensive Icon Catalog (Priority: P2)

As a user, I want to browse a large catalog of icons (+400) so I can find the most representative one for my custom category.

**Why this priority**: Enhances personalization and UX by providing more options than standard presets.

**Independent Test**: Can be tested by opening the 'Ver más' icon modal and scrolling through, searching, or filtering icons by category.

**Acceptance Scenarios**:

1. **Given** the creation modal is open, **When** the user clicks 'Ver más' icons, **Then** a secondary modal should open displaying the full catalog of available icons.
2. **Given** the icon catalog is open, **When** the user selects a category (e.g., 'Transporte'), **Then** only icons related to that category should be displayed.
3. **Given** the icon catalog is open, **When** the user types in the search bar, **Then** the list should update in real-time to show matching icons.

---

### Edge Cases

- **Duplicate Names**: What happens when a user tries to create a category with a name that already exists for that type? (Response: Show validation error indicating the name is already taken for that type).
- **Missing Data**: How does the system handle category creation without an icon or color selected? (Suggestion: Prevent submission and highlight missing fields).
- **Network Failure**: How does the system handle a failed fetch to the categories API? (Suggestion: Fallback to showing only default hardcoded categories with an error notice).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display categories in a responsive grid of circular icons.
- **FR-002**: System MUST provide a top navigation (Tabs) to toggle between 'GASTOS' and 'INGRESOS'.
- **FR-003**: System MUST automatically capitalize category names in the UI.
- **FR-004**: System MUST support internationalization (ES/EN) for both UI labels and default category names.
- **FR-005**: System MUST merge a hardcoded list of default categories with custom categories from the database.
- **FR-006**: System MUST provide a 'Create' button at the end of the category grid.
- **FR-007**: System MUST include a creation form with fields for: Name (text), Type (toggle), Color (preset + full picker), and Icon (selector).
- **FR-008**: System MUST provide an icon preview in the creation form.
- **FR-009**: System MUST provide an "Icon Gallery" modal with virtualization to handle 400+ icons efficiently.
- **FR-010**: System MUST validate that the selected icon path belongs to the authorized assets library.
- **FR-011**: Custom categories names MUST NOT be translated (the single name provided by the user is used across all UI languages).
- **FR-012**: Category names MUST be unique within each type (Expense/Income).
- **FR-013**: The Icon Gallery modal MUST include a search bar to filter icons by name or tag.
- **FR-014**: The Icon Gallery modal MUST include category-based filters (finanzas, transporte, compras, comida y bebida, casa, salud, belleza, entretenimiento, cuentas, rutina, relax, educación, familia/hijos, granja, otros).
- **FR-015**: The Color Selector MUST provide a preset list based on a modern, vibrant palette (e.g., Tailwind 500/600).

### Out of Scope

- **OS-001**: Editing existing categories (both default and custom).
- **OS-002**: Deleting categories.

### Key Entities *(include if feature involves data)*

- **Category**: Represents a classification for financial movements.
  - *Attributes*: Name, Type (Expense/Income), Color (Hex/Reference), Icon Path (Asset reference), Source (Default/Custom).
- **Icon Asset**: Represents a selectable visual icon.
  - *Attributes*: Path/Identifier, Category/Tags (mandatory for searching and filtering).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can navigate between 'GASTOS' and 'INGRESOS' tabs with no perceptible delay (under 100ms).
- **SC-002**: The Icon Gallery modal loads and remains responsive (60 FPS) while scrolling through 400+ icons.
- **SC-003**: Creating a new category takes fewer than 5 steps from the main Categories page.
- **SC-004**: All default categories are correctly translated when the application language changes.

## Assumptions

- **Default Icons**: All default categories have pre-assigned icons and colors in the frontend assets.
- **API Availability**: An Express/Prisma API exists or will be created to handle custom category persistence.
- **Asset Service**: An endpoint exists to list all available icon assets for the gallery, including their category tags.
- **User Context**: Categories are globally available or tied to the authenticated user.
