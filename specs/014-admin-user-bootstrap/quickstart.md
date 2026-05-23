# Quickstart: admin-user-bootstrap

1. Ejecuta el script SQL `bootstrap-admin.sql` en la base de datos PostgreSQL del entorno de desarrollo o producción:

   ```sh
   psql -h <host> -U <usuario> -d <base_de_datos> -f apps/api/prisma/bootstrap-admin.sql
   ```

2. Verifica que el usuario `admin@gmail.com` existe en la tabla de usuarios.
3. Consulta el README para las credenciales iniciales y recomendaciones de seguridad.
4. Cambia la contraseña del usuario admin tras el primer acceso.

**Notas:**
- El script es seguro para ejecutar múltiples veces.
- No sobrescribe usuarios existentes.
- El hash de la contraseña debe ser compatible con el sistema de autenticación.
