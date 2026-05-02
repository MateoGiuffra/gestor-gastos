<!--
Sync Impact Report
- Version change: 1.3.0 → 1.4.0
- List of modified principles:
  - IV. UI/UX → Added "Typography" rule (Inter font mandatory for premium look).
- Added sections:
  - VII. Internationalization (i18n) & Visual Excellence → Added rules for dual language support and no hardcoded strings.
- Removed sections: N/A
- Templates requiring updates (✅ updated / ⚠ pending):
  - .specify/templates/plan-template.md ⚠
  - .specify/templates/spec-template.md ⚠
  - .specify/templates/tasks-template.md ⚠
- Follow-up TODOs: Update templates to include i18n checks.
-->

# Gestor de Gastos (MVP) Constitution

## Core Principles

### I. Tech Stack & Tools
- **Backend**: Node.js con Express y TypeScript.
- **Database**: PostgreSQL alojado en Supabase.
- **ORM**: Prisma (siempre usar migraciones, prohibido cambios manuales en la DB).
- **Frontend**: React (Version Web, Estética inspirada en "Gestor de gastos - finanzas").
- **Validación**: Zod para esquemas de datos y validación de entrada (especialmente para ingestores).
- **Autenticación**: Supabase Auth integrado con el esquema de `User`.
- **i18n**: `i18next` con `react-i18next` para soporte multi-idioma.

### II. Arquitectura del Sistema (Clean Architecture Lite)
El proyecto se dividirá en capas claras para permitir la modularidad de los "ingestores":
- **Domain/Core**: Entidades puras y tipos de TypeScript. Lógica de negocio que no depende de frameworks.
- **Services/Use Cases**: Lógica de aplicación (ej: `ProcessSubeTransaction`, `IngestUberEmail`).
- **Infrastructure**: Implementaciones de Prisma, clientes de API de terceros (SUBE, Gmail API) y adaptadores de Supabase.
- **Interfaces/Adapters**: Controladores de Express, Rutas y DTOs (Data Transfer Objects).

**Regla de Oro**: Ningún controlador de Express debe realizar llamadas directas a la base de datos vía Prisma. Deben invocar un Servicio.

### III. Reglas de Desarrollo y Código
- **Immutabilidad e Idempotencia**: Cada registro automático (SUBE/Uber) debe incluir un identificador único en la columna `metadata` (JSONB) para evitar duplicados en re-ejecuciones de crons.
- **Naming Convention**: 
    - Variables y funciones en `camelCase`.
    - Clases y Tipos en `PascalCase`.
    - Tablas de base de datos en `snake_case`.
- **Manejo de Memoria**: Prohibido el uso de `include: { transactions: true }` al buscar usuarios para evitar desbordamiento de memoria. Las transacciones se consultan de forma plana y paginada.
- **Tipado**: No se permite el uso de `any`. Cada respuesta de API externa debe estar tipada o validada con Zod.
- **Testing**: Cada iteración de código debe compilar antes de finalizar. Intentar compilar hasta 5 veces por archivo; si no se puede resolver, listar los archivos corruptos para revisión.
- **Exceptions**: Prohibido lanzar excepciones genéricas (`Error`). Se deben utilizar clases personalizadas que hereden de `AppException`.
- **No Magic Strings**: Prohibido el uso de strings literales "mágicos". Deben declararse como constantes. Si se usan en múltiples archivos, deben estar en un archivo de constantes centralizado; si solo se usan en un archivo, la declaración local es válida.
- **Logging**: Siempre utilizar `pino` para el registro de eventos y logs del sistema. Queda estrictamente prohibido el uso de `console.log`, `console.error`, etc. en el código de producción.

### IV. UI/UX (Basado en Referencia Visual)
- **Tema**: Dark Mode predominante (Fondo verde muy oscuro/negro).
- **Colores**: Acentos en verde esmeralda para ingresos y naranja/rojo para gastos. Botones de acción en amarillo.
- **Fricción**: El flujo de carga manual debe priorizar la velocidad (Teclado numérico > Categoría > Guardar).
- **Typography**: Para lograr una estética premium, se debe utilizar la fuente **Inter** en toda la aplicación, especialmente en notificaciones y toasts.

### V. Reglas de Negocio Específicas (Argentina Context)
- **SUBE**: Los gastos de SUBE se categorizan por defecto como "Transporte" y llevan etiquetas automáticas con los últimos 4 dígitos de la tarjeta.
- **Mercado Pago/Uber**: La ingesta se realizará prioritariamente vía parseo de correos electrónicos (etiqueta dedicada en Gmail).
- **Moneda**: El sistema debe soportar ARS por defecto, manejando montos con precisión `Decimal` para evitar errores de redondeo en JS.

### VI. Error Handling & Exception Management
- **Custom Exceptions**: El backend solo debe lanzar excepciones personalizadas.
- **Estructura AppException**: Todas las excepciones deben heredar de `AppException` y contener:
    - `errorCode`: Identificador único del tipo de error (ej: `USER_NOT_FOUND`).
    - `statusCode`: Código HTTP correspondiente (400, 404, etc.).
    - `timestamp`: Fecha y hora del error.
    - `message`: Detalle amigable para el usuario.
    - `errors`: Lista opcional de errores detallados (ej: fallos de validación).
- **Middleware Global**: Un middleware centralizado debe capturar todas las excepciones y responder con un formato JSON consistente.
- **Reutilización**: Excepciones comunes (ej: `UserNotFound`) deben centralizarse en la capa de dominio para evitar duplicación.

### VII. Internationalization (i18n) & Visual Excellence
- **Spanish First**: El idioma por defecto es siempre el español.
- **Dual Support Required**: Todo nuevo texto en la UI debe ser extraído a los diccionarios `apps/web/src/i18n/locales/es.json` y `en.json`.
- **No Hardcoded Strings**: Está prohibido el uso de strings literales en componentes. Se debe usar el hook `useTranslation`.
- **API Error Mapping**: Todo nuevo mensaje de error del backend debe ser mapeado en la sección `errors.mapping` de ambos archivos locales para su traducción dinámica.
- **Accept-Language**: Todas las peticiones al API deben incluir la cabecera `Accept-Language` sincronizada con el idioma activo del usuario.

## Governance
- La constitución prevalece sobre cualquier otra práctica de desarrollo.
- Las enmiendas requieren documentación, aprobación y un plan de migración si fuera necesario.
- Todas las revisiones de código (PRs) deben verificar el cumplimiento de estos principios.

**Version**: 1.4.0 | **Ratified**: 2026-05-01 | **Last Amended**: 2026-05-01
