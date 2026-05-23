# Implementation Plan: admin-user-bootstrap

**Branch**: `[014-admin-user-bootstrap]` | **Date**: 2026-05-09 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/014-admin-user-bootstrap/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Crear un script SQL idempotente que registre el usuario `admin@gmail.com` con contraseña `Admin123!` en la base de datos del servidor solo si no existe, y documentar este usuario en el README. El script debe ser seguro para ejecutar múltiples veces y compatible con el sistema de autenticación existente.

## Technical Context

**Language/Version**: SQL estándar, compatible con PostgreSQL (según constitución)
**Primary Dependencies**: PostgreSQL, Prisma ORM (para integración, pero el script es puro SQL)
**Storage**: PostgreSQL (Supabase)
**Testing**: Manual (ejecución del script en entornos limpios y existentes)
**Target Platform**: Servidor Node.js con base de datos PostgreSQL
**Project Type**: Web-service (backend Node.js + PostgreSQL)
**Performance Goals**: Idempotencia y ejecución rápida (<1s)
**Constraints**: No debe crear duplicados ni sobrescribir usuarios existentes
**Scale/Scope**: 1 usuario admin inicial, sin impacto en usuarios existentes

## Constitution Check

- Debe usarse PostgreSQL como base de datos (cumple)
- No se permite manipulación manual de la base de datos en producción (el script es para bootstrap, no para uso regular)
- El script debe ser idempotente (cumple principio de idempotencia)
- El usuario debe documentarse en README (cumple principio de onboarding)

## Project Structure

### Documentation (this feature)

```text
specs/014-admin-user-bootstrap/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
apps/
├── api/
│   ├── prisma/
│   │   └── migrations/
│   │   └── schema.prisma
│   └── src/
└── web/
```

El script SQL debe ubicarse en `apps/api/prisma/` o en una subcarpeta de migraciones/manuales.

## Complexity Tracking

_No constitution violations detected._
