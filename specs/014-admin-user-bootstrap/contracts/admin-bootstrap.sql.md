# Contract: Admin User Bootstrap SQL

**Interface**: SQL script for PostgreSQL

**Purpose**: Crear el usuario `admin@gmail.com` con contraseña `Admin123!` solo si no existe.

**Input**: Ninguno (el script se ejecuta directamente en la base de datos)

**Output**: Usuario admin creado si no existía; sin cambios si ya existía.

**Idempotencia**: El script puede ejecutarse múltiples veces sin crear duplicados ni sobrescribir datos existentes.

**Ubicación sugerida**: `apps/api/prisma/bootstrap-admin.sql`

**Notas**:
- El hash de la contraseña debe ser compatible con el sistema de autenticación (Supabase Auth/Prisma).
- El script no debe exponer la contraseña en texto plano en la base de datos.
