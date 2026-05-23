# Tasks: Register Expense/Income

**Input**: Design documents from `/specs/011-transaction-registration/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 [P] Create i18n translation keys for transactions in `apps/web/src/i18n/locales/es.json`
- [x] T002 [P] Define `CreateTransactionInput` and `TransactionData` in `apps/api/src/domain/TransactionValidation.ts` & `TransactionRepository.ts`
- [x] T003 [P] Add Lucide icons for categories in `apps/web/src/constants/categories.ts` (Already present)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T004 Define `TransactionRepository` interface in `apps/api/src/domain/TransactionRepository.ts` (Updated in T002)
- [x] T005 Implement `PrismaTransactionRepository` in `apps/api/src/infra/repositories/PrismaTransactionRepository.ts`
- [x] T006 [P] Implement `TransactionService` with basic `create` method in `apps/api/src/services/TransactionService.ts`
- [x] T007 [P] Implement `TransactionController` in `apps/api/src/interfaces/controllers/TransactionController.ts`
- [x] T008 Register transaction routes in `apps/api/src/interfaces/routes/transactionRoutes.ts` and main router
- [x] T009 [P] Create `useTransactions` hook in `apps/web/src/hooks/useTransactions.ts` for API interaction

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Register Expense (Priority: P1) 🎯 MVP

**Goal**: Allow users to register an expense with amount, category, and date.

**Independent Test**: Click FAB -> "Gasto" tab -> Enter amount/category/date -> Click "Guardar" -> Transaction persists with type `EXPENSE`.

### Implementation for User Story 1

- [x] T010 [P] [US1] Create `TransactionModal` base component in `apps/web/src/components/transactions/TransactionModal.tsx`
- [x] T011 [P] [US1] Create `TransactionForm` component in `apps/web/src/components/transactions/TransactionForm.tsx`
- [x] T012 [P] [US1] Implement `AmountInput` with `999,999,999.99` limit in `apps/web/src/components/transactions/AmountInput.tsx`
- [x] T013 [US1] Implement Category grid with priority list in `apps/web/src/components/transactions/CategorySelection.tsx`
- [x] T014 [US1] Integrate `TransactionForm` into `TransactionModal` for "Expense" type
- [x] T015 [US1] Update `FloatingActionButton` in `apps/web/src/components/layout/FloatingActionButton.tsx` to open the modal
- [x] T016 [US1] Add Zod validation for expense registration in `apps/api/src/domain/TransactionValidation.ts` (Updated in T002)

**Checkpoint**: User Story 1 (Expense registration) is functional and testable.

---

## Phase 4: User Story 2 - Register Income (Priority: P1)

**Goal**: Allow users to register an income.

**Independent Test**: Click FAB -> "Ingreso" tab -> Fill form -> Click "Guardar" -> Transaction persists with type `INCOME`.

### Implementation for User Story 2

- [ ] T017 [US2] Update `TransactionModal` to support "Income" tab and state
- [ ] T018 [US2] Filter `CategoryGrid` to show only income-type categories when "Income" tab is active
- [ ] T019 [US2] Ensure `TransactionService` correctly handles `INCOME` type in `apps/api/src/application/services/TransactionService.ts`

**Checkpoint**: User Story 2 (Income registration) is functional.

---

## Phase 5: User Story 3 - Flexible Date Selection (Priority: P2)

**Goal**: Quick date selection (Today, Yesterday, Last Registered) + Calendar.

**Independent Test**: Verify "Hoy", "Ayer" and "Último registro" buttons correctly set the date in the form.

### Implementation for User Story 3

- [ ] T020 [US3] Add `getLatestTransactionDate` method to `TransactionService` in `apps/api/src/application/services/TransactionService.ts`
- [ ] T021 [US3] Implement `GET /transactions/latest-date` endpoint in `TransactionController.ts`
- [ ] T022 [US3] Create `DatePickerActions` component in `apps/web/src/components/transactions/DatePickerActions.tsx`
- [ ] T023 [US3] Integrate `react-datepicker` or similar calendar in `apps/web/src/components/transactions/TransactionForm.tsx`
- [ ] T024 [US3] Link quick action buttons to the date state in the form

**Checkpoint**: Advanced date selection is functional.

---

## Phase 6: User Story 4 - Tagging Transactions (Priority: P2)

**Goal**: Add tags to transactions with chips and delete (X) icons.

**Independent Test**: Add multiple tags -> verify they appear as chips -> click (X) on one -> verify it's removed -> save -> verify tags are persisted.

### Implementation for User Story 4

- [ ] T025 [P] [US4] Implement `TagService` for fetching previously used tags in `apps/api/src/application/services/TagService.ts`
- [ ] T026 [P] [US4] Create `TagSelector` component in `apps/web/src/components/transactions/TagSelector.tsx`
- [ ] T027 [P] [US4] Create `TagChip` component with delete (X) icon in `apps/web/src/components/ui/TagChip.tsx`
- [ ] T028 [US4] Integrate `TagSelector` into `TransactionForm.tsx`
- [ ] T029 [US4] Update backend registration logic to handle tag creation/association in `TransactionService.ts`

**Checkpoint**: Tagging functionality is complete.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T030 Implement `CategorySelectionModal` for the "More" button functionality in `apps/web/src/components/transactions/CategorySelectionModal.tsx`
- [ ] T031 [P] Add skeleton loaders for tags and categories fetching in `apps/web/src/components/transactions/loaders/`
- [ ] T032 [P] Finalize i18n translations for all error messages and labels
- [ ] T033 Performance: Optimize tag search and category grid rendering
- [ ] T034 Run cross-browser validation for modal transitions

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Initial definitions.
- **Foundational (Phase 2)**: Core logic. BLOCKS all user stories.
- **User Stories (Phase 3+)**: Can proceed in priority order. US1 is the MVP.
- **Polish (Final Phase)**: Final UX touches.

### Parallel Opportunities

- T001, T002, T003 can run in parallel.
- Once Phase 2 is done, US1 (T010-T012) and foundational UI can start.
- T025-T027 (Tags) are independent of the main form logic until integration.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 & 2.
2. Complete Phase 3 (US1).
3. **STOP and VALIDATE**: Verify expense registration works perfectly.

### Incremental Delivery

1. Add US2 (Income) -> Test.
2. Add US3 (Dates) -> Test.
3. Add US4 (Tags) -> Test.
4. Add Category Selection Modal ("More" button).
