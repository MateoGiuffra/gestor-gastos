# Feature Specification: Project Setup & Base Structure

**Feature Branch**: `001-project-setup`  
**Created**: 2026-05-01  
**Status**: Draft  
**Input**: User description: "Generar la especificación técnica para la estructura base del proyecto 'Gestor de Gastos'. El objetivo es inicializar un monorepositorio o estructura de carpetas que contenga el Backend (Express + TypeScript + Prisma) y el Frontend (React). Requerimientos: pnpm, Clean Architecture, Prisma (User, FinancialAccount, Transaction, Category, Tag), Supabase, Zod, React Dark Mode, Supabase Auth."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Monorepo Initialization (Priority: P1)
As a developer, I want to initialize the project with a monorepo structure using pnpm so that I can manage both backend and frontend dependencies efficiently in a single repository.

**Why this priority**: Essential foundation for the entire project development lifecycle.

**Independent Test**: Running `pnpm install` at the root successfully installs all dependencies for both sub-projects.

**Acceptance Scenarios**:
1. **Given** a new repository root, **When** I initialize pnpm workspaces, **Then** I should have separate directories for `apps/api` and `apps/web`.
2. **Given** the monorepo structure, **When** I add a shared type or package, **Then** both backend and frontend can reference it without duplication.

---

### User Story 2 - Backend Clean Architecture Setup (Priority: P1)
As a developer, I want the backend to be structured following the Clean Architecture Lite principles defined in the constitution so that business logic is decoupled from external frameworks and tools.

**Why this priority**: Ensures long-term maintainability and adheres to the project's core principles.

**Independent Test**: Verification that no Prisma calls exist within the `interfaces/controllers` directory.

**Acceptance Scenarios**:
1. **Given** the backend source code, **When** I inspect the folders, **Then** I see `domain`, `services`, `infrastructure`, and `interfaces` layers.
2. **Given** a request to create a financial account, **When** the controller receives it, **Then** it must delegate the operation to a service in the `services` layer.

---

### User Story 3 - Database Schema & Validation (Priority: P1)
As a developer, I want to implement the initial data model using Prisma and validate all incoming data with Zod to ensure data integrity and type safety across the system.

**Why this priority**: Core data structures are required for any functional MVP feature.

**Independent Test**: Running `npx prisma migrate dev` successfully creates the tables in Supabase PostgreSQL and Zod schemas validate sample DTOs.

**Acceptance Scenarios**:
1. **Given** the requirement for tracking expenses, **When** I define the Prisma schema, **Then** it must include User, FinancialAccount, Transaction, Category, and Tag with proper relations.
2. **Given** a Many-to-Many relationship for tags, **When** a transaction is created, **Then** multiple tags can be associated with it correctly.
3. **Given** an API payload, **When** it reaches the controller, **Then** Zod must validate it before any processing occurs.

---

### User Story 4 - Frontend Aesthetics & Routing (Priority: P2)
As a developer, I want the React frontend to have a basic routing system and be prepared for Dark Mode so that I can start building the UI following the project's visual guidelines.

**Why this priority**: Sets the stage for the user interface development and ensures the "WOW" factor from the start.

**Independent Test**: Navigating between a "Login" and "Dashboard" route works and the background color follows the dark theme constitution.

**Acceptance Scenarios**:
1. **Given** the React application, **When** it loads, **Then** it should default to the Dark Mode theme specified in the Constitution.
2. **Given** the routing setup, **When** a user accesses the root path, **Then** they are directed to the login or welcome page based on auth status.

---

### User Story 5 - Authentication Flow (Priority: P1)
As a developer, I want to integrate Supabase Auth with our local User model so that we can handle secure registration and login while maintaining our own user metadata.

**Why this priority**: Security and user-specific data are non-negotiable for a financial manager.

**Independent Test**: Successful registration via Supabase Auth creates a corresponding entry in the local `User` table.

**Acceptance Scenarios**:
1. **Given** a new user, **When** they sign up, **Then** Supabase handles the auth and our backend creates a profile with the same UID.
2. **Given** a returning user, **When** they login, **Then** their session is established and they can access their financial accounts.

---

### Edge Cases
- **Supabase Connection Failure**: How does the system handle the backend starting up when the database is unreachable?
- **Auth Sync Error**: What happens if a user is created in Supabase Auth but the local profile creation fails?
- **Pnpm Workspace Conflict**: How are dependency versions managed if backend and frontend require different versions of a shared utility?

## Requirements *(mandatory)*

### Functional Requirements
- **FR-001**: System MUST use `pnpm` for all package management tasks.
- **FR-002**: Backend MUST be built with Node.js, Express, and TypeScript.
- **FR-003**: Prisma schema MUST include entities for `User`, `FinancialAccount`, `Transaction`, `Category`, and `Tag`.
- **FR-004**: `Transaction` entity MUST have a `metadata` JSONB column for idempotency (Constitution Principle III).
- **FR-005**: `Transaction` and `Tag` relationship MUST be Many-to-Many.
- **FR-006**: Backend MUST implement the 4 layers: Domain, Services, Infrastructure, Interfaces.
- **FR-007**: All API endpoints MUST validate input using Zod schemas.
- **FR-008**: Frontend MUST be a React application (Vite-based) with React Router.
- **FR-009**: System MUST handle ARS currency with `Decimal` precision for all amounts.

### Key Entities
- **User**: Auth owner, identified by Supabase UID.
- **FinancialAccount**: Container for transactions (Cash, Bank, Wallet).
- **Transaction**: Individual movement of funds.
- **Category**: Functional classification of transactions.
- **Tag**: Dynamic labels for transactions.

## Success Criteria *(mandatory)*

### Measurable Outcomes
- **SC-001**: Full project initialization (monorepo setup) completed in under 5 minutes of automated execution.
- **SC-002**: 100% of Prisma models are correctly mapped to Supabase PostgreSQL without manual SQL.
- **SC-003**: 100% of API endpoints in the MVP scope have active Zod validation.
- **SC-004**: Frontend initial render matches the "Dark Mode" color palette defined in the Constitution (Background: Black/Dark Green).

## Assumptions
- Supabase project and API keys are available and correctly configured in `.env` files.
- The monorepo structure will follow a standard `apps/` and `packages/` layout.
- React Router will be used for frontend navigation.
- TailwindCSS or CSS Modules will be used for styling (to be decided during planning, but Dark Mode support is required).
