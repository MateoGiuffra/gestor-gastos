# Gestor de Gastos

## Usuario administrador inicial

Al instalar el sistema, puedes crear un usuario administrador ejecutando el script SQL:

```
psql -h <host> -U <usuario> -d <base_de_datos> -f apps/api/prisma/bootstrap-admin.sql
```

**Credenciales iniciales:**
- **Email:** admin@gmail.com
- **Contraseña:** Admin123!

> **Importante:**
> - El script es idempotente: solo crea el usuario si no existe.
> - La contraseña se almacena como hash seguro compatible con Supabase Auth/Prisma.
> - Cambia la contraseña tras el primer acceso.
> - No ejecutes este script en producción si ya tienes un usuario admin configurado.

## Categorías predefinidas

Las categorías globales (disponibles para todos los usuarios) se crean automáticamente al correr las migraciones de Prisma:

```bash
pnpm -C apps/api prisma:migrate
```

Si necesitas ejecutar el seed manualmente:

```bash
pnpm -C apps/api prisma:seed
```

> Las categorías globales tienen `user_id = NULL` y se devuelven automáticamente junto con las del usuario al consultar `/categories`. El seed es idempotente (verifica si la categoría existe antes de crearla).
