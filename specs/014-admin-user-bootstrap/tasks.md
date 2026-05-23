---
description: "Task list for admin-user-bootstrap"
---

# Tasks: admin-user-bootstrap

**Input**: Design documents from `/specs/014-admin-user-bootstrap/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

## Phase 1: Setup

- [ ] T001 Crear archivo SQL de bootstrap para usuario admin en `apps/api/prisma/bootstrap-admin.sql`
- [ ] T002 Documentar en README la existencia del usuario admin y contraseña inicial

## Phase 2: Foundational

- [ ] T003 Verificar estructura de tabla de usuarios en `apps/api/prisma/schema.prisma` para campos requeridos (email, password, role)

## Phase 3: User Story 1 (P1) - Admin User Bootstrapping

- [ ] T004 [US1] Implementar script SQL idempotente para crear usuario `admin@gmail.com` solo si no existe en `apps/api/prisma/bootstrap-admin.sql`
- [ ] T005 [US1] Asegurar que la contraseña se almacene como hash compatible con Supabase Auth/Prisma en `apps/api/prisma/bootstrap-admin.sql`
- [ ] T006 [US1] Validar que el script no sobrescriba usuarios existentes en `apps/api/prisma/bootstrap-admin.sql`
- [ ] T007 [US1] Probar el script en base de datos limpia y existente (manual)
- [ ] T008 [US1] Añadir instrucciones de ejecución y advertencia de seguridad en README

## Final Phase: Polish & Cross-Cutting Concerns

- [ ] T009 Revisar idempotencia y seguridad del script en `apps/api/prisma/bootstrap-admin.sql`
- [ ] T010 Revisar claridad y visibilidad de la documentación en README

## Dependencies

- T001 → T004, T005, T006
- T003 → T004
- T004, T005, T006 → T007
- T002, T008 → T010

## Parallel Execution Examples

- T001 y T002 pueden ejecutarse en paralelo
- T004, T005, T006 pueden desarrollarse en paralelo tras T001 y T003

## Implementation Strategy

- MVP: Completar hasta T007 para tener el usuario admin funcional y documentado
- Incremental: Mejorar documentación y validaciones en fases finales
