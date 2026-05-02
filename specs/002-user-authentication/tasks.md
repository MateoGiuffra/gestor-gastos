# Tasks: User Authentication System

**Input**: Design documents from `/specs/002-user-authentication/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and environment configuration

- [x] T001 Configure environment variables (JWT_SECRET, COOKIE_SECRET) in apps/api/.env
- [x] T002 Install backend dependencies (jsonwebtoken, cookie-parser, bcryptjs) in apps/api
- [x] T003 [P] Install backend dev dependencies (@types/jsonwebtoken, @types/cookie-parser, @types/bcryptjs) in apps/api

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core database and domain structure

- [x] T004 Update Prisma schema with User model in apps/api/prisma/schema.prisma
- [x] T005 Run database migration for User model in apps/api
- [x] T006 [P] Define User entity with validation logic in apps/api/src/domain/User.ts
- [x] T007 [P] Define UserRepository interface in apps/api/src/domain/UserRepository.ts
- [x] T008 Implement PrismaUserRepository in apps/api/src/infra/repositories/PrismaUserRepository.ts
- [x] T009 [P] Create Zod validation schemas for auth in apps/api/src/interfaces/validators/authValidators.ts

**Checkpoint**: Foundation ready - authentication logic can now be implemented

---

## Phase 3: User Story 1 - User Registration (Priority: P1) 🎯 MVP

**Goal**: Enable new users to create accounts with email, username, and secure password.

**Independent Test**: Successfully register a new user via API/Form and verify record in database.

- [x] T010 [US1] Implement registration logic in apps/api/src/services/AuthService.ts
- [x] T011 [US1] Create AuthController.register in apps/api/src/interfaces/controllers/AuthController.ts
- [x] T012 [US1] Register /api/auth/register route in apps/api/src/interfaces/routes/authRoutes.ts
- [x] T013 [P] [US1] Implement register API call in apps/web/src/services/authService.ts
- [x] T014 [US1] Create RegisterForm component with validation feedback in apps/web/src/components/auth/RegisterForm.tsx

**Checkpoint**: User Registration is fully functional and testable

---

## Phase 4: User Story 2 - User Login & Lockout (Priority: P1)

**Goal**: Authenticate users via email/password and implement brute-force protection.

**Independent Test**: Login with correct credentials to get a cookie; fail 5 times to trigger a 15-minute lockout.

- [x] T015 [US2] Implement login logic with attempt tracking in apps/api/src/services/AuthService.ts
- [x] T016 [US2] Create AuthController.login with secure cookie setting in apps/api/src/interfaces/controllers/AuthController.ts
- [x] T017 [US2] Register /api/auth/login route in apps/api/src/interfaces/routes/authRoutes.ts
- [x] T018 [P] [US2] Implement login API call in apps/web/src/services/authService.ts
- [x] T019 [US2] Create LoginForm component with attempt counter feedback in apps/web/src/components/auth/LoginForm.tsx

**Checkpoint**: User Login and Account Lockout are fully functional

---

## Phase 5: User Story 3 - Session Persistence & Logout (Priority: P2)

**Goal**: Maintain user session across page refreshes and allow secure logout.

**Independent Test**: Log in, refresh page, and verify profile data is still loaded via /me endpoint.

- [x] T020 [US3] Implement authMiddleware for JWT verification in apps/api/src/interfaces/middleware/authMiddleware.ts
- [x] T021 [US3] Create AuthController.me and AuthController.logout in apps/api/src/interfaces/controllers/AuthController.ts
- [x] T022 [US3] Register /api/auth/me and /api/auth/logout routes in apps/api/src/interfaces/routes/authRoutes.ts
- [x] T023 [US3] Implement useAuth hook for session management in apps/web/src/hooks/useAuth.ts
- [x] T024 [US3] Update Navbar to display auth state and logout action in apps/web/src/components/layout/Navbar.tsx

**Checkpoint**: Session persistence and logout are fully functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final touches for security and user experience

- [x] T025 Ensure API error handling is consistent across all auth endpoints
- [x] T026 [P] Verify type safety between frontend services and backend domain models
- [x] T027 Run final linting and formatting check in apps/api and apps/web
- [x] T028 [P] Update AGENTS.md with the new implementation state

---

## Dependencies & Execution Order

### Phase Dependencies
- **Phase 1 & 2**: Must be completed first as they block all user stories.
- **Phase 3 & 4**: Can proceed in parallel once Phase 2 is complete.
- **Phase 5**: Depends on Phase 4 (Login) for meaningful testing.
- **Phase 6**: Final verification.

### Parallel Opportunities
- T002/T003 (Backend dependencies)
- T006/T007/T009 (Domain entities and validators)
- T013/T014 (Frontend registration parts)
- T018/T019 (Frontend login parts)

---

## Implementation Strategy

### MVP First (User Story 1 & 2)
1. Complete Setup and Foundation.
2. Implement Registration (US1) and Login (US2).
3. **STOP and VALIDATE**: Verify a user can register and then log in.

### Incremental Delivery
1. Foundation -> Registration -> Login -> Session Persistence -> Polish.
2. Each story is verified against its acceptance criteria before moving to the next.
