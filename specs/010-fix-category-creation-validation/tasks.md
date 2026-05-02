# Tasks: Fix Category Creation Validation

**Input**: Design documents from `/specs/010-fix-category-creation-validation/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Verify active branch is `010-fix-category-creation-validation`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T002 [P] Locate `CategoryValidation.ts` in `apps/api/src/domain/`

---

## Phase 3: User Story 1 - Create Category Success (Priority: P1) 🎯 MVP

**Goal**: Fix the validation schema so valid requests are accepted by the middleware.

**Independent Test**: Successfully create a category from the UI.

### Implementation for User Story 1

- [x] T003 [US1] Refactor `CreateCategorySchema` to include `body` wrapper in `apps/api/src/domain/CategoryValidation.ts`
- [x] T004 [US1] Refactor `UpdateCategorySchema` to include `body` wrapper in `apps/api/src/domain/CategoryValidation.ts`
- [x] T005 [US1] Ensure `CreateCategoryInput` type refers to inner body fields in `apps/api/src/domain/CategoryValidation.ts`
- [x] T006 [P] [US1] Verify `categoryRoutes.ts` uses the updated schema in `apps/api/src/interfaces/routes/categoryRoutes.ts`
- [x] T007 [US1] Verify successful category creation from frontend UI

**Checkpoint**: User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 2 - Validation Error Handling (Priority: P2)

**Goal**: Ensure structured validation errors are returned for missing fields.

**Independent Test**: Submit empty form and verify field-specific error messages.

### Implementation for User Story 2

- [x] T008 [US2] Verify that submitting an empty form returns "Required" for each specific field (`name`, `type`) instead of a generic error.
- [x] T009 [P] [US2] Verify error response matches `AppException` structure defined in Constitution.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final verification and cleanup.

- [x] T010 [P] Run `quickstart.md` validation steps in `specs/010-fix-category-creation-validation/quickstart.md`
- [x] T011 [P] Run `speckit-analyze` to ensure consistency

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup.
- **User Stories (Phase 3+)**: All depend on Foundational completion.
- **Polish (Final Phase)**: Depends on all user stories.

### Parallel Opportunities

- T006 can run in parallel with implementation tasks in US1.
- T009 can run in parallel with T008.
- Polish tasks (T010, T011) can run in parallel.
