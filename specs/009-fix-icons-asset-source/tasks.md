# Tasks: Fix Icon Asset Source

**Input**: Design documents from `specs/009-fix-icons-asset-source/`
**Prerequisites**: plan.md, spec.md, research.md

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1)
- Include exact file paths in descriptions

---

## Phase 1: Setup

**Purpose**: Environment verification.

- [x] T001 Verify that the `web` application can be started successfully using `pnpm --filter web dev`.

---

## Phase 2: Foundational

**Purpose**: No foundational tasks are required for this feature.

---

## Phase 3: User Story 1 - Load Icons Locally (Priority: P1) 🎯 MVP

**Goal**: Modify the application to load icons from the local filesystem instead of the API to improve performance and reliability.

**Independent Test**: The application renders all icons correctly without making any network requests to the `/assets/icons` API endpoint.

### Implementation for User Story 1

- [x] T002 [US1] Modify `assetService.ts` to use Vite's `import.meta.glob` to dynamically import all SVG files from `apps/web/data/assets/icons/`. File: `apps/web/src/services/assetService.ts`
- [x] T003 [US1] Process the object returned by `import.meta.glob` to transform the file paths into the `IconRegistry` structure (`{ [group: string]: string[] }`). File: `apps/web/src/services/assetService.ts`
- [x] T004 [US1] Update the `getIcons` function in `assetService` to return the locally generated `IconRegistry` object instead of making an API call. File: `apps/web/src/services/assetService.ts`

**Checkpoint**: At this point, User Story 1 should be fully functional. The application should load and display all icons from the local filesystem.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Final cleanup and validation.

- [x] T005 [P] Identify the `/assets/icons` endpoint in the `api` backend application and add a comment marking it as deprecated and scheduled for removal. File: `apps/api/src/index.ts` (or relevant routing file)
- [x] T006 Run the verification steps outlined in `specs/009-fix-icons-asset-source/quickstart.md` to confirm the implementation is successful.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately.
- **User Story 1 (Phase 3)**: Depends on Setup completion.
- **Polish (Phase 4)**: Depends on User Story 1 completion.

### Within User Story 1

- **T002** must be completed before **T003**.
- **T003** must be completed before **T004**.

### Parallel Opportunities

- **T005** can be performed in parallel with the tasks in Phase 3.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 3: User Story 1.
3. **STOP and VALIDATE**: Test User Story 1 independently by running the application and using the browser's network inspector to confirm no API calls are made for icons.
4. Complete Phase 4: Polish.
5. Deploy/demo if ready.
