# Implementation Tasks: Financial Accounts

**Feature**: 013-financial-accounts

## Phase 1: Setup

- [x] T001 Update Prisma schema in `apps/api/prisma/schema.prisma` with `Account` model and update `Transaction` and `User` models.
- [x] T002 Generate Prisma client and create migration script via terminal.
- [x] T003 Update backend domain layer: Create `apps/api/src/domain/Account.ts` and `apps/api/src/domain/AccountRepository.ts`.

## Phase 2: Foundational

- [x] T004 Implement `PrismaFinancialAccountRepository` in `apps/api/src/infra/repositories/PrismaFinancialAccountRepository.ts`.
- [x] T005 [P] Implement `AccountService` with business logic (create, delete, list, ensure default account, calculate initial balance transaction) in `apps/api/src/services/AccountService.ts`.
- [x] T006 [P] Update `FinancialAccountRepository` domain interface in `apps/api/src/domain/FinancialAccountRepository.ts`.

## Phase 3: User Story 1 - Default Main Account Creation

- [x] T007 [US1] Update `AuthService.register` to auto-call `AccountService.createDefaultAccount` with `isMain: true`.
- [x] T008 [US1] Update `authRoutes.ts` DI to inject `AccountService` into `AuthService`.

## Phase 4: User Story 2 - Account Selection and Context Switching

- [x] T009 [US2] Implement `GET /api/accounts`, `POST /api/accounts`, `DELETE /api/accounts/:id` in `AccountController.ts` and register in `accountRoutes.ts`.
- [x] T010 [US2] Create `AccountContext.tsx` with Local Storage persistence in `apps/web/src/context/AccountContext.tsx`.
- [x] T011 [US2] Wrap app with `AccountProvider` in `apps/web/src/main.tsx`.
- [x] T012 [US2] Update `TransactionForm.tsx` to use `activeAccount.id` from `AccountContext` instead of searching by name.
- [x] T013 [US2] Add active account pill to `Navbar.tsx` linking to `/accounts` page.

## Phase 5: User Story 3 - Account Management (Add/Delete)

- [x] T014 [US3] Implement UI page `apps/web/src/pages/AccountsPage.tsx` with account list, create modal, and delete action.
- [x] T015 [US3] Wire `AccountsPage` in `App.tsx` replacing placeholder.

## Phase 6: Polish

- [x] T016 Add all `accounts.*` translation keys to `es.json` and `en.json`.
- [x] T017 Add `common.cancel` and `common.saving` to both locale files.
- [x] T018 TypeScript zero-error compile verified for both `apps/api` and `apps/web`.

## Dependencies

- US1 depends on Foundational (Services/Repos).
- US2 depends on US1 (requires an account to exist).
- US3 depends on US2 (requires accounts to be fetched and listed).

## Implementation Strategy

Backend foundation first (Prisma, Repositories, Services), then API endpoints, then frontend context + UI.
