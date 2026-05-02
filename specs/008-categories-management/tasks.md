- [x] T001 [P] [S] Install `react-window` and `@types/react-window` for icon gallery virtualization.
- [x] T002 [P] [S] Install `react-colorful` for category color selection.
- [x] T003 [P] [S] Configure `i18n` keys in `es.json` and `en.json` for Categories UI and Icon groups.
- [x] T004 [P] [S] Define `DEFAULT_EXPENSE_CATEGORIES` and `DEFAULT_INCOME_CATEGORIES` in `apps/web/src/constants/categories.ts`.

### Phase 2: Foundational (Backend & Data) - COMPLETE
- [x] T005 [P] [S] Update Prisma schema with `color`, `userId` (Category model) and uniqueness constraints.
- [x] T006 [P] [S] Apply Prisma migration (db push) to sync database structure.
- [x] T007 [P] [S] Implement `AssetService` to provide categorized Lucide icons registry.
- [x] T008 [P] [S] Create Zod validation schema for categories in `apps/api/src/domain/CategoryValidation.ts`.

### Phase 3: User Story 1 - Categories MVP (Hybrid List) - COMPLETE
- [x] T009 [P] Implement `getCategories` and `createCategory` in `apps/api/src/services/CategoryService.ts`.
- [x] T010 [P] Create `CategoryController` and register `GET /api/categories` route.
- [x] T011 [P] Implement `useCategories` hook with hybrid merge (Seed + API) logic in `apps/web/src/hooks/useCategories.ts`.
- [x] T012 [P] Create `CategoriesPage` with tabbed navigation in `apps/web/src/pages/Categories.tsx`.
- [x] T013 [P] Create `CategoryGrid` component in `apps/web/src/components/categories/CategoryGrid.tsx`.
- [x] T014 [P] Create `CategoryItem` component (circular icon + name) in `apps/web/src/components/categories/CategoryItem.tsx`.
- [x] T015 [V] Final validation of hybrid list layout and category capitalization.

### Phase 4: User Story 3 - Icon Gallery (Virtualization) - COMPLETE
- [x] T016 [P] Create `IconGallery` component with `react-window` in `apps/web/src/components/categories/IconGallery.tsx`.
- [x] T017 [P] Implement search and group filtering logic in `IconGallery`.
- [x] T018 [P] Register `GET /api/assets/icons` route to serve categorized icons registry.

### Phase 5: User Story 2 - Creation Flow - COMPLETE
- [x] T019 [P] Create `CreateCategoryModal` in `apps/web/src/components/categories/CreateCategoryModal.tsx`.
- [x] T020 [P] Integrate `IconGallery` and `react-colorful` color picker in the creation form.
- [x] T021 [P] Implement `POST /api/categories` endpoint and handle form submission with validation.
- [x] T022 [P] Add success/error notifications using `sonner`.

### Phase 6: Polish & Verification - COMPLETE
- [x] T023 [P] Ensure all category names are translated via `category_names` namespace.
- [x] T024 [P] Add entrance animations to `CategoryGrid` using `framer-motion`.
- [x] T025 [V] Final UI/UX review: Dark mode compatibility, mobile responsiveness, and micro-animations.
