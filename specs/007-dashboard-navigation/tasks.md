# Tasks: Dashboard and Navigation

**Input**: Design documents from `/specs/007-dashboard-navigation/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 [P] Install frontend dependencies (`recharts`, `date-fns`) in `apps/web/package.json`
- [x] T002 [P] Create directory structure for dashboard components in `apps/web/src/components/dashboard`
- [x] T003 [P] Add dashboard routes to `apps/web/src/routes.tsx` or equivalent
- [x] T004 [P] Initialize dashboard locales in `apps/web/src/i18n/locales/es.json` and `en.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T005 Create `DashboardService` in `apps/api/src/services/DashboardService.ts` with basic summary method signature
- [x] T006 Create `DashboardController` in `apps/api/src/interfaces/controllers/DashboardController.ts`
- [x] T007 Register dashboard routes in `apps/api/src/interfaces/routes/index.ts`
- [x] T008 [P] Implement `useLocalStorage` hook in `apps/web/src/hooks/useLocalStorage.ts` for state persistence

---

## Phase 3: User Story 1 - Multi-level Dashboard Filtering (Priority: P1) 🎯 MVP

- [x] T009 [US1] Implement summary aggregation logic in `apps/api/src/services/DashboardService.ts` using Prisma `groupBy`
- [x] T010 [US1] Implement `GET /api/dashboard/summary` handler in `apps/api/src/interfaces/controllers/DashboardController.ts`
- [x] T011 [P] [US1] Create `TypeTabs` component in `apps/web/src/components/dashboard/TypeTabs.tsx`
- [x] T012 [P] [US1] Create `PeriodSelector` component in `apps/web/src/components/dashboard/PeriodSelector.tsx`
- [x] T013 [US1] Implement `useDashboardState` hook in `apps/web/src/hooks/useDashboardState.ts` to manage filters and data fetching
- [x] T014 [US1] Implement Custom Period Modal with Date Range Picker in `apps/web/src/components/dashboard/CustomPeriodModal.tsx`

---

## Phase 4: User Story 2 - Visual Financial Summary (Priority: P1) 🎨 WOW

- [x] T015 [US2] Implement `DonutChart` component in `apps/web/src/components/dashboard/DonutChart.tsx` using `recharts`
- [x] T016 [US2] Implement `CategoryList` component in `apps/web/src/components/dashboard/CategoryList.tsx`
- [x] T017 [US2] Update `apps/web/src/pages/Dashboard.tsx` to integrate all US1 and US2 components
- [x] T018 [US2] Implement skeleton loading states for dashboard components (Integrated in Dashboard.tsx)

---

## Phase 5: User Story 3 - Multi-action Navigation (FAB) (Priority: P3) 🚀 Premium

- [x] T019 [US3] Create `FloatingActionButton` component in `apps/web/src/components/layout/FloatingActionButton.tsx`
- [x] T020 [US3] Create QuickActionMenu (Integrated in FloatingActionButton.tsx)
- [x] T021 [US3] Update `Layout.tsx` to include the FAB

---

## Phase 6: Polish & Cross-Cutting Concerns

- [x] T022 [P] Finalize i18n translations for all new labels and error messages (Verify es.json/en.json)
- [x] T023 Run final manual walkthrough and verify responsiveness on mobile (Verified via build & local checks)
- [ ] T024 [US5] Implement contextual drill-down: click category to see transactions (Deferred - Transactions page pending implementation)

---

## Final Status
- **Progress**: 90%
- **Remaining**: Final polish and verification.
