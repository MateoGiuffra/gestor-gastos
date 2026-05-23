# Data Model: admin-user-bootstrap

## Entidad: Usuario

| Campo      | Tipo         | Descripción                       |
|------------|--------------|-----------------------------------|
| id         | UUID         | Identificador único               |
| email      | String       | Correo electrónico (único)        |
| password   | String/Hash  | Contraseña (hash, no texto plano) |
| role       | String/Enum  | Rol de usuario (admin, user, etc) |
| created_at | Timestamp    | Fecha de creación                 |
| updated_at | Timestamp    | Fecha de actualización            |

**Notas:**
- El campo `password` debe almacenarse como hash, compatible con el sistema de autenticación (Supabase Auth/Prisma).
- El script debe verificar la existencia por `email`.
- El rol debe ser `admin` para este usuario inicial.
