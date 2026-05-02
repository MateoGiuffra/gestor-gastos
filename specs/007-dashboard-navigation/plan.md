# Implementation Plan: Dashboard and Navigation

**Branch**: `007-dashboard-navigation` | **Date**: 2026-05-01 | **Spec**: [spec.md](file:///e:/proyectos/proyectos-2025/js-ts/gestor-gastos/specs/007-dashboard-navigation/spec.md)
**Input**: Feature specification from `/specs/007-dashboard-navigation/spec.md`

## Summary

The objective is to implement a high-performance, visually premium Dashboard for the Expense Manager. This includes a two-level navigation system (Type: Expenses/Income, and Period: Day/Week/Month/Year/Custom) that filters a central Donut Chart and a category breakdown list. The feature requires fullstack implementation: a backend endpoint that provides summarized and paginated data, and a frontend that manages complex filtering state, persists it in LocalStorage, and supports symmetrical drill-down to the detailed transaction view.

## Technical Context

**Language/Version**: Node.js v20+ / TypeScript / React 18+  
**Primary Dependencies**: Express, Prisma, Supabase, react-i18next, i18next, chart.js (or similar for Donut Chart), zod  
**Storage**: PostgreSQL (Supabase)  
**Testing**: Vitest (Frontend), Jest (Backend) - *NEEDS CLARIFICATION on existing testing framework choice*  
**Target Platform**: Web (Modern Browsers, Mobile-First responsive design)
**Project Type**: Fullstack Web Application (Monorepo with apps/api and apps/web)  
**Performance Goals**: Dashboard data updates < 500ms; Initial load < 1s  
**Constraints**: No direct DB access in Express controllers; No `include` in Prisma queries for large sets (flat loading); Mandatory i18n support.  
**Scale/Scope**: Dashboard as the main entry point; Support for thousands of movements per user.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Condition | Status |
|-----------|-----------|--------|
| I. Tech Stack | Uses Express, Prisma, Supabase, i18next | ✅ Pass |
| II. Architecture | Service layer for business logic, no direct DB in controllers | ✅ Pass |
| III. Memory Management | Flat and paged loading (no `include` for transactions) | ✅ Pass |
| IV. UI/UX | Dark Mode, Inter font, High-speed manual entry, Green/Red accents | ✅ Pass |
| VI. Error Handling | Use `AppException` and Global Middleware | ✅ Pass |
| VII. i18n | No hardcoded strings, extractions to `es.json` / `en.json` | ✅ Pass |

## Project Structure

### Documentation (this feature)

```text
specs/007-dashboard-navigation/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
apps/api/src/
├── domain/models/       # Entity types
├── services/            # Dashboard summary logic
├── controllers/         # Endpoint handlers
└── infrastructure/      # Prisma repositories

apps/web/src/
├── components/dashboard/ # Donut Chart, Category List, FAB
├── components/common/    # Period Selector, Type Tabs
├── pages/Dashboard.tsx   # Main layout and state management
├── services/api.ts       # API client integration
├── hooks/                # useDashboardState, useNavigationPersistence
└── i18n/locales/         # Translation updates
```

**Structure Decision**: Monorepo structure using pnpm workspaces. The API resides in `apps/api` and the React frontend in `apps/web`. Both follow the layers defined in the Constitution.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | | |
