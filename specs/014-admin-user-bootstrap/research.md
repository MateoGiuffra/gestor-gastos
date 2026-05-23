# Research: admin-user-bootstrap

## Decision: SQL idempotente para usuario admin

- Se utilizará un script SQL puro para crear el usuario `admin@gmail.com` con contraseña `Admin123!` solo si no existe.
- El script será compatible con PostgreSQL y ejecutable desde la línea de comandos o herramientas de administración.
- Se documentará en el README la existencia de este usuario y su contraseña inicial.

## Rationale

- Usar SQL puro permite máxima compatibilidad y facilidad de ejecución en entornos de desarrollo y producción.
- La idempotencia evita problemas de duplicados o sobrescritura accidental.
- Documentar el usuario facilita el onboarding y la administración inicial del sistema.

## Alternatives considered

- Crear el usuario desde código (Node.js/Prisma): descartado para mantener independencia del stack y permitir bootstrap manual.
- Usar migraciones automáticas: descartado porque la creación de usuarios iniciales es un caso especial y no debe formar parte del ciclo normal de migraciones.
- No crear usuario admin por defecto: descartado porque dificulta el acceso inicial y la administración del sistema tras la instalación.
