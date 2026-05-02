# Tasks: Project Setup & Base Structure

**Feature**: [Project Setup & Base Structure](spec.md)
**Plan**: [Implementation Plan](plan.md)
**Status**: Ready for Implementation

## Phase 1: Setup (Project Initialization)

- [x] T001 Initialize pnpm workspace and root `package.json` with workspace configuration
- [x] T002 Create monorepo directory structure: `apps/api`, `apps/web`, `packages/config`, `packages/types`
- [x] T003 Setup shared TypeScript and ESLint configurations in `packages/config`
- [x] T004 Initialize Express + TypeScript app in `apps/api` with base dependencies

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T005 [P] Configure Prisma schema in `apps/api/prisma/schema.prisma` with User, FinancialAccount, Transaction, Category, and Tag
- [x] T006 [P] Implement Clean Architecture layer structure in `apps/api/src` (domain, services, infra, interfaces)
- [x] T007 [P] Implement generic Zod validation middleware in `apps/api/src/interfaces/middleware/validateRequest.ts`
- [ ] T008 [P] Setup Supabase connection and run initial migration to PostgreSQL

## Phase 3: User Story 5 (Auth Flow)

**Goal**: Integrate Supabase Auth and sync with local User profiles.
**Test**: Successful login via Supabase creates/retrieves a local `User` record.

- [ ] T009 [US5] Configure Supabase Auth client in `apps/api/src/infra/supabaseClient.ts`
- [ ] T010 [US5] Implement `SyncUserProfile` service in `apps/api/src/services/AuthService.ts`
- [ ] T011 [US5] Create auth verification middleware in `apps/api/src/interfaces/middleware/authMiddleware.ts`

## Phase 4: User Story 3 (Database & Accounts)

**Goal**: Enable management of Financial Accounts (MVP scope).
**Test**: API allows creating and listing accounts with correct currency/balance.

- [ ] T012 [US3] Define `FinancialAccount` domain entities and DTOs in `apps/api/src/domain/account.ts`
- [ ] T013 [US3] Implement `PrismaAccountRepository` in `apps/api/src/infra/repositories/PrismaAccountRepository.ts`
- [ ] T014 [US3] Implement `AccountService` use cases (List, Create) in `apps/api/src/services/AccountService.ts`
- [ ] T015 [US3] Implement Account API routes and controller in `apps/api/src/interfaces/controllers/AccountController.ts`

## Phase 5: User Story 4 (Frontend Foundation)

**Goal**: Setup React app with routing and Dark Mode aesthetic.
**Test**: Frontend renders in Dark Mode and navigates between routes.

- [x] T016 [US4] Initialize React + Vite + Tailwind/CSS in `apps/web`
- [x] T017 [US4] Setup React Router with base routes (Login, Dashboard) in `apps/web/src/App.tsx`
- [x] T018 [US4] Implement Dark Mode theme provider and global styles in `apps/web/src/styles/theme.css`
- [x] T019 [US4] Create a base responsive Layout component in `apps/web/src/components/Layout.tsx`

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T020 Configure project-wide testing with Vitest in all workspaces
- [ ] T021 Final audit of "Clean Architecture" boundaries (interfaces → services → domain)

## Implementation Strategy

1. **MVP First**: Focus on Phase 1-4 to have a working API with Auth and Accounts.
2. **Incremental Delivery**: Deliver the backend API foundation before starting the frontend components.
3. **Parallelizable Tasks**: Items marked with `[P]` can be worked on concurrently if multiple agents/developers are available.

## Dependencies

1. **Setup** → **Foundational**
2. **Foundational** → **User Stories**
3. **US5 (Auth)** → **US3 (Accounts)** (Accounts need a userId from auth)
