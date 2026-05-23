# Tasks: Fix CORS and Proxy Connection

**Input**: Design documents from `/specs/012-fix-cors-proxy/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, quickstart.md

**Tests**: Tests are not explicitly requested in the spec, but manual verification is required.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 [P] Verify and clear port 3000 and 3001 usage from ghost processes

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [ ] T002 [P] Update CORS origins to include 127.0.0.1 in apps/api/src/index.ts
- [ ] T003 [P] Update Vite proxy target to 127.0.0.1:3001 and enable strictPort in apps/web/vite.config.ts

## Phase 3: User Story 1 - Backend Connectivity (Priority: P1) 🎯 MVP

**Goal**: Restore reliable communication between frontend and backend.

**Independent Test**: Successfully fetch /api/health from the frontend and see 200 OK.

### Implementation for User Story 1

- [ ] T004 [US1] Add logging middleware to backend to trace incoming requests in apps/api/src/index.ts
- [ ] T005 [US1] Verify connectivity by performing a health check from the frontend service

## Phase 4: Polish & Cross-Cutting Concerns

- [ ] T006 [P] Run quickstart.md validation to ensure instructions work for other developers

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup (T001).
- **User Stories (Phase 3)**: Depends on Foundational phase completion (T002, T003).
- **Polish (Final Phase)**: Depends on Phase 3 completion.

### Parallel Opportunities

- T002 and T003 can run in parallel.
