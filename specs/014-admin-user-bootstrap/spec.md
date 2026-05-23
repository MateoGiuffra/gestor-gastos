# Feature Specification: admin-user-bootstrap

**Feature Branch**: `[014-admin-user-bootstrap]`  
**Created**: 2026-05-09  
**Status**: Draft  
**Input**: User description: "crea el usuario admin@gmail.com y contraseña Admin123! y dejalo registrado en al readme. que sea un .sql del lado del servidor y que se cree solo si no existe"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Admin User Bootstrapping (Priority: P1)

Como administrador del sistema, quiero que exista un usuario inicial con email `admin@gmail.com` y contraseña `Admin123!`, creado automáticamente en la base de datos si no existe, para poder acceder al sistema tras la instalación inicial.

**Why this priority**: Permite el acceso inicial al sistema y la administración básica tras la instalación, sin requerir intervención manual en la base de datos.

**Independent Test**: Se puede probar ejecutando el script en una base de datos limpia y verificando que el usuario admin aparece solo si no existía previamente.

**Acceptance Scenarios**:

1. **Given** una base de datos sin usuario `admin@gmail.com`, **When** se ejecuta el script, **Then** se crea el usuario con la contraseña indicada.
2. **Given** una base de datos donde ya existe el usuario `admin@gmail.com`, **When** se ejecuta el script, **Then** no se modifica el usuario existente ni se crea un duplicado.
3. **Given** el script se ejecuta varias veces, **When** se revisa la base de datos, **Then** solo existe un usuario `admin@gmail.com`.

---

## Functional Requirements

1. El sistema debe incluir un script SQL que cree el usuario `admin@gmail.com` con contraseña `Admin123!` solo si no existe.
2. El script debe ser idempotente: ejecutarlo varias veces no debe crear usuarios duplicados ni modificar el existente.
3. El README del proyecto debe documentar la existencia de este usuario y su contraseña inicial.

## Success Criteria

- El usuario `admin@gmail.com` existe tras la instalación inicial si no existía previamente.
- El script puede ejecutarse múltiples veces sin efectos secundarios.
- El README documenta claramente el usuario y contraseña iniciales.

## Key Entities

- Usuario (campos relevantes: email, contraseña, roles/permisos)

## Assumptions

- El sistema utiliza una base de datos relacional compatible con SQL estándar (por ejemplo, PostgreSQL, MySQL, SQLite).
- El hash de la contraseña, si aplica, debe ser compatible con el sistema de autenticación existente.
- El script será ejecutado en el entorno del servidor, no desde el frontend.

