# Research: Project Setup & Base Structure

## Decisions & Findings

### 1. Monorepo Structure (pnpm workspaces)
- **Decision**: Use a standard `apps/` and `packages/` structure.
- **Rationale**: Cleanest way to manage multiple applications and shared configurations/types in a single repository.
- **Structure**:
  - `apps/api`: Backend service (Express + Prisma).
  - `apps/web`: Frontend application (React + Vite).
  - `packages/config`: Shared configuration (ESLint, Prettier, TypeScript).
  - `packages/database`: Shared Prisma client and schema (if needed by both, otherwise inside `apps/api`).
  - `packages/types`: Shared domain entities and DTOs.

### 2. Supabase Auth + Prisma Profile Sync
- **Decision**: Use Supabase Webhooks or a post-signup service call to create the local `User` profile.
- **Rationale**: Ensures that every authenticated user has a corresponding record in our PostgreSQL database for relational integrity (e.g., linking to `FinancialAccount`).
- **Implementation**: When a user signs up via Supabase Auth, the backend will receive the UID and create a `User` entry in Prisma with `id: auth.uid()`.

### 3. Clean Architecture Lite Layers
- **Decision**:
  - `domain/`: Interfaces, Types, and pure business logic (no dependencies).
  - `services/`: Use cases that orchestrate domain logic and call infrastructure.
  - `infrastructure/`: Prisma implementation, Supabase clients, External API wrappers.
  - `interfaces/`: Express controllers, Routes, Middlewares, Zod schemas.
- **Rationale**: Adheres to Constitution Principle II.

### 4. Zod Validation Middleware
- **Decision**: Create a generic `validateRequest` middleware that takes a Zod schema and validates `req.body`, `req.query`, or `req.params`.
- **Rationale**: Centralizes validation logic and ensures all inputs are typed before reaching controllers.

### 5. Decimal Precision for ARS
- **Decision**: Use `Decimal` type in Prisma schema (`Decimal` maps to `numeric` in Postgres). Use `decimal.js` or similar in the frontend if needed for calculations.
- **Rationale**: Adheres to Constitution Principle V for financial accuracy.

### 6. Visual Aesthetic (Dark Mode)
- **Decision**: Implement a custom theme provider or use TailwindCSS with a tailored palette.
- **Rationale**: Background: `#000000` or `#051005`. Accents: `#50C878` (Emerald) for income, `#FF4500` (Orange-Red) for expenses, `#FFD700` (Gold) for actions.

## Research Tasks Summary
- [x] Pnpm workspaces configuration.
- [x] Supabase Auth sync pattern.
- [x] Clean Architecture layer mapping.
- [x] Zod middleware implementation.
- [x] Prisma Decimal mapping.
- [x] Dark mode color palette derivation.
