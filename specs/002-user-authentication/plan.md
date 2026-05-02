# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Implement a full-stack user authentication system including registration (email, username, password) and login (email, password). The system will use custom JWT-based sessions stored in secure HttpOnly cookies, following Clean Architecture principles. It will feature account lockout protection and clear frontend feedback.

## Technical Context

**Language/Version**: Node.js v18+, TypeScript  
**Primary Dependencies**: Express, Prisma, Zod, @supabase/supabase-js, jsonwebtoken, cookie-parser, bcryptjs  
**Storage**: PostgreSQL (Supabase)  
**Testing**: Vitest (Proposed for unit and integration testing)  
**Target Platform**: Node.js / Browser (React)
**Project Type**: Web application (Frontend + Backend)  
**Performance Goals**: Authentication requests < 500ms p95.  
**Constraints**: HttpOnly/Secure cookies, no direct DB access in controllers, bcrypt hashing.  
**Scale/Scope**: MVP for single-user/small-group expense management.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Tech Stack**: **PASS**. Uses Express, TS, Prisma, and Supabase as required.
- **II. Architecture**: **PASS**. Follows the specified Clean Architecture Lite (Domain, Services, Infrastructure, Interfaces).
- **III. Naming**: **PASS**. Will follow camelCase for code and snake_case for DB.
- **IV. Auth Integration**: **NEEDS CLARIFICATION**. Constitution mandates "Supabase Auth integrated with User schema", but user request specifies "custom JWT and cookies". Research will determine if we use Supabase Auth as the provider or a fully custom implementation.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
apps/api/
├── prisma/
│   └── schema.prisma    # User model updates
├── src/
│   ├── domain/
│   │   └── User.ts      # User entity
│   ├── services/
│   │   ├── AuthService.ts # Login/Register logic
│   │   └── UserService.ts # User management
│   ├── infra/
│   │   └── repositories/
│   │       └── PrismaUserRepository.ts
│   └── interfaces/
│       ├── controllers/
│       │   └── AuthController.ts
│       └── middleware/
│           └── authMiddleware.ts
└── .env                 # JWT_SECRET

apps/web/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   └── RegisterForm.tsx
│   │   └── layout/
│   │       └── Navbar.tsx # Auth state display
│   ├── services/
│   │   └── authService.ts # API client for auth
│   └── hooks/
│       └── useAuth.ts   # Auth state hook
└── .env.local           # API_URL
```

**Structure Decision**: Web application monorepo structure. Backend logic organized by Clean Architecture layers; Frontend organized by feature components and hooks.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
