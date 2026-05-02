# Tasks: Frontend i18n and Toast Refinement

**Input**: Design documents from `/specs/006-frontend-i18n-translations/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, quickstart.md

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Install dependencies (`i18next`, `react-i18next`, `i18next-browser-languagedetector`) using pnpm in apps/web
- [x] T002 [P] Create i18next configuration in `apps/web/src/i18n/config.ts` per research.md
- [x] T003 Initialize i18n in `apps/web/src/main.tsx` by importing the config

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [x] T004 Create base Spanish translation file in `apps/web/src/i18n/locales/es.json` with `common`, `auth`, and `errors` namespaces
- [x] T005 Create base English translation file in `apps/web/src/i18n/locales/en.json` with matching namespaces
- [x] T006 [P] Add Google Font (Inter) import to `apps/web/src/styles/index.css`
- [x] T007 Implement Axios request interceptor for `Accept-Language` header in `apps/web/src/services/api.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Multi-language UI Support (Priority: P1) 🎯 MVP

**Goal**: Provide a language selection mechanism and translate all hardcoded UI strings.

**Independent Test**: Verify that the application defaults to Spanish and all labels in the AuthForm update when switching languages via the Header selector.

### Implementation for User Story 1

- [x] T008 [P] [US1] Create `LanguageSelector` component in `apps/web/src/components/layout/LanguageSelector.tsx`
- [x] T009 [US1] Integrate `LanguageSelector` into the application Header in `apps/web/src/components/layout/Header.tsx` (Integrated into Layout.tsx and Login.tsx)
- [x] T010 [P] [US1] Extract hardcoded strings from `apps/web/src/components/auth/AuthForm.tsx` to `es.json` and `en.json`
- [x] T011 [US1] Update `apps/web/src/components/auth/AuthForm.tsx` to use the `useTranslation` hook for all UI labels

**Checkpoint**: UI is fully translatable and Spanish-first with a functional toggle.

---

## Phase 4: User Story 2 - Translated API Error Messages (Priority: P1)

**Goal**: Map technical English API errors to user-friendly translated messages in toasts.

**Independent Test**: Trigger a validation error (e.g. weak password) and verify the toast shows the Spanish translation defined in `es.json`.

### Implementation for User Story 2

- [x] T012 [P] [US2] Define error message mapping in `apps/web/src/i18n/locales/es.json` under `errors.mapping` per data-model.md
- [x] T013 [US2] Refactor error handling logic in `apps/web/src/components/auth/AuthForm.tsx` to translate API messages using `t()`

**Checkpoint**: API errors are displayed in the user's selected language.

---

## Phase 5: User Story 3 - Enhanced Toast Typography (Priority: P2)

**Goal**: Apply the **Inter** font family and refine typographic scale for notification toasts.

**Independent Test**: Verify the toast font-family is 'Inter' and readability is optimized in dark mode.

### Implementation for User Story 3

- [x] T014 [P] [US3] Override `sonner` toast font-family with 'Inter' in `apps/web/src/styles/index.css`
- [x] T015 [US3] Optimize toast line height, font weight, and spacing for the "Premium" look in `apps/web/src/styles/index.css`

**Checkpoint**: Visual refinement of toasts is complete.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T016 [P] Update generic error/success toasts in `apps/web/src/services/api.ts` and `AuthContext.tsx` to use translations
- [x] T017 Final verification of "Spanish First" default behavior and persistence

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Phase 1 completion.
- **User Stories (Phase 3+)**: All depend on Phase 2 completion.
- **Polish (Final Phase)**: Depends on all user stories.

### Parallel Opportunities

- T002 can run in parallel with T003 after T001.
- T006 can run in parallel with T004/T005.
- Once Foundation is ready:
  - Developer A: US1 UI extraction (T010, T011)
  - Developer B: US1 Component work (T008, T009)
  - Developer C: US3 Visual refinement (T014, T015)

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 & 2.
2. Complete Phase 3 (US1).
3. **STOP and VALIDATE**: Verify UI is translated and defaults to Spanish.

### Incremental Delivery

1. Foundation ready (including API headers).
2. Add US1 → Test UI translation.
3. Add US2 → Test API error translation.
4. Add US3 → Test visual refinement.
