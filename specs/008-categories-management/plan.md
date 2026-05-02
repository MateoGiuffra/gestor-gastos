# Implementation Plan: Categories Management

**Branch**: `008-categories-management` | **Date**: 2026-05-01 | **Spec**: [spec.md](file:///e:/proyectos/proyectos-2025/js-ts/gestor-gastos/specs/008-categories-management/spec.md)
**Input**: Feature specification from `/specs/008-categories-management/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

This feature implements a comprehensive category management system allowing users to view and create custom categories for both expenses and income. The technical approach involves:
1.  **Frontend**: A responsive grid UI with tabbed navigation, using `react-window` for a virtualized icon gallery (+400 icons) and `react-colorful` for custom color picking.
2.  **Backend**: Extending the `Category` data model in Prisma to support custom fields (color, source, user ownership) and providing a new `AssetService` to serve the icon catalog.
3.  **Integration**: A hybrid merge strategy where hardcoded default categories are combined with user-specific database categories in the frontend.

## Technical Context

**Language/Version**: TypeScript 5+, Node.js 20+, React 18+  
**Primary Dependencies**: Prisma, Zod, i18next, Lucide React, react-window, react-colorful  
**Storage**: PostgreSQL (Supabase)  
**Testing**: Vitest  
**Target Platform**: Web (Responsive)
**Project Type**: Monorepo (pnpm workspaces)  
**Performance Goals**: Tab switching < 100ms, Icon gallery scrolling 60 FPS  
**Constraints**: Dark mode mandatory, Spanish first (i18n), No hardcoded strings  
**Scale/Scope**: 400+ icon catalog, 20+ default categories, unlimited custom categories per user

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Status |
|-----------|-------|--------|
| I. Tech Stack | React, Express, Prisma, Zod, Supabase, i18n used. | ✅ PASS |
| II. Architecture | Clean Architecture Lite (Services layer) followed. | ✅ PASS |
| III. Development | No any, AppException usage, Naming conventions. | ✅ PASS |
| IV. UI/UX | Dark mode, premium aesthetic, Inter font. | ✅ PASS |
| VI. Error Handling | Custom exceptions only. | ✅ PASS |
| VII. i18n | No hardcoded strings, extra dictionaries. | ✅ PASS |

## Project Structure

### Documentation (this feature)

```text
specs/008-categories-management/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (generated separately)
```

### Source Code (repository root)

```text
apps/api/
├── prisma/schema.prisma
├── src/
│   ├── domain/
│   ├── services/
│   └── interfaces/controllers/

apps/web/
├── src/
│   ├── components/categories/
│   ├── pages/Categories.tsx
│   ├── services/
│   └── i18n/locales/
```

**Structure Decision**: Monorepo approach using `apps/api` for backend logic and `apps/web` for the frontend UI, following existing project patterns.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

*No violations identified.*
