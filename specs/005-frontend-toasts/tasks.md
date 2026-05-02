# Tasks: Frontend Toast Notifications

**Input**: Design documents from `/specs/005-frontend-toasts/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Manual verification per `quickstart.md`. No automated tests requested.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Install `sonner` in the web application using pnpm

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [ ] T002 [P] Configure `<Toaster />` in `apps/web/src/main.tsx` with premium dark theme settings
- [ ] T003 [P] Add global Axios interceptor for error toasts in `apps/web/src/services/api.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - Error Feedback on Authentication (Priority: P1) 🎯 MVP

**Goal**: Transform inline error messages into floating toast notifications.

**Independent Test**: Trigger a login failure and verify a red error notification appears.

### Implementation for User Story 1

- [ ] T004 [US1] Update `AuthForm.tsx` to use `toast.error()` instead of local `error` state for login failures
- [ ] T005 [US1] Remove inline error UI and related `animate-shake` container from `AuthForm.tsx`
- [ ] T006 [US1] Verify login error toast displays correctly when entering invalid credentials

**Checkpoint**: User Story 1 fully functional and testable independently.

---

## Phase 4: User Story 2 - Success Notifications (Priority: P2)

**Goal**: Provide visual confirmation for successful actions (login, register, logout).

**Independent Test**: Complete a successful registration and verify a green confirmation toast.

### Implementation for User Story 2

- [ ] T007 [US2] Add `toast.success()` to registration success handler in `AuthForm.tsx`
- [ ] T008 [US2] Add `toast.success()` to login success handler in `AuthForm.tsx`
- [ ] T009 [US2] Add `toast.success()` to logout handler in `apps/web/src/context/AuthContext.tsx`
- [ ] T010 [US2] Verify success toasts appear before/during redirection

**Checkpoint**: Success notifications integrated into primary user flows.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final aesthetics and code quality

- [ ] T011 [P] Refine toast styling (emerald border, custom font) in `apps/web/src/main.tsx` or `apps/web/src/styles/index.css`
- [ ] T012 [P] Ensure toasts are responsive (top-right on desktop, top-center on mobile)
- [ ] T013 Final review of `pino` logging alongside toasts to ensure system-level events are still captured

---

## Dependencies & Execution Order

### Phase Dependencies
- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Phase 1.
- **User Stories (Phase 3+)**: Depend on Phase 2.
- **Polish (Final Phase)**: Depends on all user stories.

### Parallel Opportunities
- T002 and T003 can be implemented in parallel.
- Polish tasks (T011, T012) can be done together.

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Setup and Foundational.
2. Implement User Story 1 (Error Toasts).
3. **VALIDATE**: Ensure errors are no longer shifting layout and appear in toasts.

### Incremental Delivery
1. Add Success Toasts (User Story 2).
2. Apply final aesthetic Polish.
