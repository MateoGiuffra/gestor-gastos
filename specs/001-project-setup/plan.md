# Implementation Plan: Project Setup & Base Structure

**Branch**: `001-project-setup` | **Date**: 2026-05-01 | **Spec**: [specs/001-project-setup/spec.md](spec.md)

## Summary
This plan covers the initial setup of the "Gestor de Gastos" project using a monorepo structure with pnpm workspaces. It implements the foundational architecture (Clean Architecture Lite) for the backend and initializes the frontend with React/Vite, adhering to the Constitution's principles (Dark Mode, Prisma, Supabase, Zod).

## Technical Context
- **Language/Version**: Node.js v18+, TypeScript v5+
- **Primary Dependencies**: Express, Prisma, Zod, React (Vite), Supabase Auth/PostgreSQL
- **Storage**: PostgreSQL (Supabase)
- **Testing**: Vitest (setup for both apps)
- **Target Platform**: Web (Responsive)
- **Project Type**: Web Application (Monorepo)
- **Performance Goals**: < 2s initial load, < 200ms API response time
- **Constraints**: 
    - MUST use `pnpm`.
    - MUST follow Clean Architecture Lite (4 layers).
    - MUST use `Decimal` for ARS currency.
    - UI MUST follow Dark Mode (Black/Dark Green background).
- **Scale/Scope**: Initialization + User/Auth + Financial Accounts management.

## Constitution Check
- **Principle I (Tech Stack)**: All technologies (Express, React, Prisma, Supabase, Zod) match the Constitution. ✅
- **Principle II (Architecture)**: 4-layer structure (Domain, Services, Infra, Interfaces) planned for the backend. ✅
- **Principle III (Code Rules)**: Naming conventions, memory safety (no large includes), and no `any` are enforced via ESLint/TS configs. ✅
- **Principle IV (UI/UX)**: Dark Mode theme setup planned for the frontend. ✅
- **Principle V (Argentina Context)**: ARS currency and Decimal precision handled in Prisma and domain types. ✅

## Project Structure

### Documentation (this feature)
```text
specs/001-project-setup/
├── spec.md              # Feature specification
├── plan.md              # This implementation plan
├── research.md          # Technology decisions and findings
├── data-model.md        # Prisma entities and relations
├── quickstart.md        # Developer onboarding guide
├── contracts/           # API contract definitions
│   └── accounts.api.md
└── tasks.md             # Implementation checklist (to be generated)
```

### Source Code (repository root)
```text
apps/
├── api/                 # Backend (Express + TypeScript + Prisma)
│   ├── src/
│   │   ├── domain/      # Pure entities and types
│   │   ├── services/    # Use cases
│   │   ├── infra/       # Prisma adapters, external clients
│   │   └── interfaces/  # HTTP controllers, routes, schemas
│   └── prisma/          # Schema and migrations
└── web/                 # Frontend (React + Vite + Tailwind/CSS)
    ├── src/
    │   ├── components/  # Shared UI components
    │   ├── pages/       # Route-level components
    │   ├── services/    # API clients (Supabase/Internal)
    │   └── theme/       # Dark Mode styles
packages/
├── config/              # Shared TS/Lint configs
└── types/               # Shared TS interfaces
```

## Implementation Phases

### Phase 0: Monorepo & Dependencies
- Initialize pnpm workspace.
- Setup `apps/api` and `apps/web`.
- Configure shared ESLint/TSLint in `packages/config`.
- Install core dependencies (Express, Prisma, Zod, React, Vite).

### Phase 1: Backend Architecture & Database
- Define Prisma schema with User, Account, Transaction, Category, Tag.
- Create Clean Architecture directory structure in `apps/api`.
- Setup Supabase connection and initial migration.
- Implement `validateRequest` Zod middleware.

### Phase 2: Frontend Foundation & Auth
- Initialize React/Vite app in `apps/web`.
- Setup React Router.
- Configure Supabase Auth client.
- Implement "Dark Mode" base styles in `apps/web/src/theme`.

## Verification Plan

### Automated Tests
- `pnpm test` should run Vitest across all workspaces.
- Prisma validation: `npx prisma validate`.
- Zod schema validation tests for DTOs.

### Manual Verification
- Verify successful `pnpm install` at root.
- Check that `apps/api` starts and connects to Supabase.
- Verify `apps/web` renders in Dark Mode.
- Test user registration/login flow via Supabase UI/Client.
