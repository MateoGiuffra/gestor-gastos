# Implementation Plan: Frontend Toast Notifications

**Branch**: `005-frontend-toasts` | **Date**: 2026-05-01 | **Spec**: [spec.md](file:///e:/proyectos/proyectos-2025/js-ts/gestor-gastos/specs/005-frontend-toasts/spec.md)
**Input**: Feature specification from `/specs/005-frontend-toasts/spec.md`

## Summary

Implement a professional notification system using `sonner` to provide real-time feedback for authentication flows and general system events. This replaces inline error messages with floating, auto-dismissible toasts that follow the project's premium dark mode aesthetic.

## Technical Context

**Language/Version**: TypeScript / React 18+  
**Primary Dependencies**: `sonner` (new), `lucide-react`, `axios`  
**Storage**: N/A  
**Testing**: Manual verification (Chrome/Firefox)  
**Target Platform**: Web (Desktop/Mobile)
**Project Type**: Monorepo Web Application  
**Performance Goals**: <100ms trigger latency, no layout shifts  
**Constraints**: Must match "Premium Dark Mode" (Constitution IV)  
**Scale/Scope**: All authentication views (Login, Register, Logout)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Logging**: Use `pino` for system events; toasts are for user feedback only.
- [x] **Tipado**: No `any`. Define proper notification interfaces.
- [x] **UI/UX**: Dark mode background, emerald success, red/orange error.
- [x] **No Magic Strings**: Define toast message constants or reuse API error messages.

## Project Structure

### Documentation (this feature)

```text
specs/005-frontend-toasts/
├── plan.md              # This file
├── research.md          # Research findings (sonner selection)
├── data-model.md        # Notification entity (Phase 1)
├── quickstart.md        # Testing instructions (Phase 1)
├── contracts/           # UI/Service contracts (Phase 1)
└── tasks.md             # Implementation tasks
```

### Source Code (repository root)

```text
apps/web/
├── src/
│   ├── main.tsx         # Add <Toaster /> component
│   ├── services/
│   │   └── api.ts       # Add global Axios interceptor for toasts
│   └── components/
│       └── auth/
│           └── AuthForm.tsx # Remove inline errors, use toast.error()
```

**Structure Decision**: Standard Vite + Monorepo structure. Adding a global toaster at the root and service-level triggers.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | | |
