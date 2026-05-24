# Configuración IMAP para importar recibos de viajes

El endpoint `GET /api/rides/fetch` se conecta a Gmail vía IMAP para buscar
recibos de **DiDi** y **Uber**, parsea el HTML y devuelve el monto, fecha y
descripción de cada viaje.

## Requisitos

1. **Gmail** con **verificación en dos pasos (2FA) activada**
2. Una **contraseña de aplicación** de Google

## Paso a paso

### 1. Activar 2FA en tu cuenta de Google (si no la tenés)

1. Andá a https://myaccount.google.com/security
2. En "Cómo acceder a Google" → **Verificación en dos pasos**
3. Seguí los pasos para activarla

### 2. Crear una contraseña de aplicación

1. Andá a https://myaccount.google.com/apppasswords
2. Iniciá sesión si es necesario
3. En "Seleccionar aplicación" elegí **Otra (nombre personalizado)**
4. Poné un nombre como `gestor-gastos-rides`
5. Hacé clic en **Generar**
6. Google te va a mostrar una contraseña de 16 caracteres (ej. `xxxx xxxx xxxx xxxx`)
7. **Copiala** — no la vas a poder volver a ver

### 3. Configurar las variables de entorno

Agregá las siguientes variables a tu archivo `.env` en `api/`:

```env
IMAP_HOST=imap.gmail.com
IMAP_PORT=993
IMAP_USER=tu-email@gmail.com
IMAP_PASSWORD=la-contraseña-de-aplicacion-sin-espacios
```

> La contraseña de aplicación se ingresa **sin espacios**. Si Google te da
> `abcd efgh ijkl mnop`, usá `abcdefghijklmnop`.

### 4. Verificar que funciona

```bash
# Trae los últimos 10 recibos
curl -H "Authorization: Bearer <token>" http://localhost:3001/rides/fetch?limit=10
```

Respuesta esperada:

```json
{
  "status": "success",
  "data": [
    {
      "id": "abc123",
      "sender": "DiDi",
      "subject": "Tu viaje Express del miércoles en la noche",
      "date": "2026-04-15T03:00:00.000Z",
      "amount": 4810.00,
      "description": "Tu viaje Express del miércoles en la noche"
    }
  ]
}
```

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/rides/fetch?limit=N` | Busca y parsea los últimos N recibos |
| `POST` | `/rides/create-all` | Busca y **crea** las transacciones en la categoría Transporte con el tag correspondiente (`DiDi` o `Uber`). Requiere `accountId` en el body. |

## Notas

- Los IDs se generan como hash del contenido — no hay detección de duplicados
  por ahora (se puede usar `findByMetadata` después)
- Si DiDi o Uber cambian el HTML de sus emails, el parseo puede romperse
- El límite por defecto es 10 emails por proveedor (20 total)
