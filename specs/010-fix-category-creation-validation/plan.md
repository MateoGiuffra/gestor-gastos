# Implementation Plan: Fix Category Creation Validation

**Branch**: `010-fix-category-creation-validation` | **Date**: 2026-05-02 | **Spec**: [spec.md](file:///e:/proyectos/proyectos-2025/js-ts/gestor-gastos/specs/010-fix-category-creation-validation/spec.md)
**Input**: Feature specification for fixing the 400 Bad Request error when creating categories.

## Summary

The goal is to fix the validation logic in the backend for category creation. Currently, the `validateRequest` middleware fails because the `CreateCategorySchema` does not follow the expected structure (wrapping fields in a `body` property). I will refactor the validation schemas to match this structure while maintaining type safety for the service and controller.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20.x
**Primary Dependencies**: Express, Zod, Prisma
**Storage**: PostgreSQL (Supabase)
**Testing**: Manual verification via UI and potentially `curl`/Postman if needed.
**Target Platform**: Web / API
**Project Type**: Web application (Monorepo)
**Performance Goals**: N/A (Validation fix)
**Constraints**: Must follow established `validateRequest` middleware pattern.
**Scale/Scope**: 1 file modification in the API domain layer.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **Zod Validation**: Using Zod for input validation as per Constitution I.25.
- [x] **Clean Architecture**: Maintaining DTO/Schema in the domain/interfaces layer as per Constitution II.
- [x] **No Magic Strings**: Validation messages are descriptive and can be moved to constants if they grow.

## Project Structure

### Documentation (this feature)

```text
specs/010-fix-category-creation-validation/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Root cause analysis and decision
├── data-model.md        # Schema definitions
└── checklists/
    └── requirements.md  # Quality checklist
```

### Source Code

```text
apps/api/src/
├── domain/
│   └── CategoryValidation.ts  # [MODIFY] Update schemas to include 'body' wrapper
└── interfaces/
    └── routes/
        └── categoryRoutes.ts  # [VERIFY] Ensure it uses the updated schema
```

## Proposed Changes

### [API] Domain Layer

#### [MODIFY] [CategoryValidation.ts](file:///e:/proyectos/proyectos-2025/js-ts/gestor-gastos/apps/api/src/domain/CategoryValidation.ts)

- Define `CategoryBodySchema` with current fields.
- Update `CreateCategorySchema` to `z.object({ body: CategoryBodySchema })`.
- Update `UpdateCategorySchema` to `z.object({ body: CategoryBodySchema.partial() })`.
- Update `CreateCategoryInput` type to `z.infer<typeof CategoryBodySchema>`.

## Verification Plan

### Manual Verification
1.  **Frontend Test**: Open the web application, go to Categories, and create a new category. Verify it no longer returns 400 Bad Request and shows a success toast.
2.  **API Test**: Send a POST request to `/api/categories` with valid JSON. Verify 201 Created.
3.  **Validation Test**: Send a POST request with missing fields. Verify 400 Bad Request with "VALIDATION_ERROR" and "Required" messages for missing fields.
