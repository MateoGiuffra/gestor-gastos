# Tasks: Modern Functional Auth Form

**Input**: Design documents from `/specs/004-modern-auth-ui/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Manual verification per `quickstart.md`. No automated tests requested.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure for auth components in `apps/web/src/components/auth`
- [x] T002 Ensure pnpm dependencies are up to date (Lucide-React, Axios)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Create global authentication context in `apps/web/src/context/AuthContext.tsx`
- [x] T004 Wrap application with `AuthProvider` in `apps/web/src/App.tsx`
- [x] T005 [P] Create reusable `FormField.tsx` component in `apps/web/src/components/auth/FormField.tsx`
- [x] T006 Configure `pino` for frontend logging (if applicable) or ensure no `console.log` remains

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Functional Login (Priority: P1) 🎯 MVP

**Goal**: Transform the static login page into a functional form that authenticates against the backend.

**Independent Test**: Fill email/password, click "Entrar", verify redirection to dashboard.

### Implementation for User Story 1

- [x] T007 [P] [US1] Create basic `AuthForm.tsx` component structure in `apps/web/src/components/auth/AuthForm.tsx`
- [x] T008 [US1] Implement login handler in `AuthForm.tsx` using `authService.login`
- [x] T009 [US1] Integrate `AuthForm` into `apps/web/src/pages/Login.tsx` in login mode
- [x] T010 [US1] Add basic visual feedback (loading spinner on button) in `AuthForm.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 2 - Toggle to Registration (Priority: P1)

**Goal**: Allow users to switch between Login and Registration views within the same component.

**Independent Test**: Click "No tengo cuenta", verify fields change to Registration mode.

### Implementation for User Story 2

- [x] T011 [US2] Implement `mode` state ('login' | 'register') in `AuthForm.tsx`
- [x] T012 [US2] Add conditional rendering for Registration fields (Username) in `AuthForm.tsx`
- [x] T013 [US2] Update button labels and footer links based on `mode` in `AuthForm.tsx`

**Checkpoint**: At this point, User Stories 1 AND 2 should work independently.

---

## Phase 5: User Story 3 - Functional Registration (Priority: P1)

**Goal**: Enable account creation through the registration form mode.

**Independent Test**: Switch to Register, fill data, click "Registrarse", verify account creation.

### Implementation for User Story 3

- [x] T014 [US3] Implement registration handler in `AuthForm.tsx` using `authService.register`
- [x] T015 [US3] Add client-side validation for email format and password complexity in `AuthForm.tsx`
- [x] T016 [US3] Handle specific registration errors (e.g., "Email ya en uso") with UI feedback in `AuthForm.tsx`

**Checkpoint**: All user stories should now be independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final aesthetics and code quality

- [x] T017 [P] Apply premium glassmorphism styles and transitions to `AuthForm.tsx`
- [x] T018 Final review of error handling and logging (Pino) in `AuthForm.tsx`
- [x] T019 Run full `quickstart.md` validation scenarios

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup.
- **User Stories (Phase 3+)**: Depend on Foundational (Phase 2). Can proceed in parallel once T003-T005 are done.
- **Polish (Final Phase)**: Depends on all user stories.

### Parallel Opportunities

- T005 (FormField) can be built in parallel with T003 (AuthContext).
- US1 (Login) and US2 (Toggle) share the same file `AuthForm.tsx`, so they should be implemented sequentially or carefully merged.
- US3 (Registration) logic in `AuthForm.tsx` can be added once the base form is ready.

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Setup and Foundational.
2. Complete US1 (Functional Login).
3. **VALIDATE**: Ensure login works and redirects to dashboard.

### Incremental Delivery

1. Add US2 (Toggle) to allow switching to Register UI.
2. Add US3 (Functional Registration) to make the switch useful.
3. Apply final Polish.
