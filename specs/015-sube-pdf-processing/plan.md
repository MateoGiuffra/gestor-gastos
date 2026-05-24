# Implementation Plan: SUBE PDF Processing

**Branch**: `015-sube-pdf-processing` | **Date**: 2026-05-23
**Input**: SUBE PDF card movement reports → parse, pair Roca entries, create Transporte expenses.

## Summary

Procesar PDFs de movimientos SUBE (tarjeta 6061268413859576) para crear gastos de Transporte automaticamente. El PDF contiene viajes en colectivo (Uso, gasto directo), viajes en FFCC ROCA (ingreso + devolucion, neto = gasto real), recargas (Carga virtual) y casos bordes (Ingreso sin salida). Todo se registra como GASTO en categoria Transporte.

## Technical Context

- **Backend**: Express 4.19 / TypeScript 5.x / Prisma 5.12 / PostgreSQL 16
- **Frontend**: React 18 / Vite 5 / Tailwind 3.4 / i18next
- **New dependencies**: `multer` (file upload), `pdf-parse` (PDF text extraction)
- **Patron**: Clean Architecture (domain → services → interfaces/infra)
- **Idempotencia**: PDF filename hash en `Transaction.metadata`

## Supported PDF Structure

Extraido del PDF de muestra (`api/src/tests/data/Movimientos_45688505_6061268413859576_23052026204024.pdf`):

| Tipo | Monto | Medio | Regla |
|---|---|---|---|
| `Uso` | negativo | LINEA XXX | Gasto directo |
| `Ingreso con RED SUBE 1` | -$225 | FFCC ROCA | Combinar con devolucion |
| `Devolucion Salida con RED SUBE 1` | +$85 | FFCC ROCA | Neto: -$140 |
| `Ingreso` | -$450 | FFCC ROCA | Combinar con devolucion |
| `Devolucion Salida` | +$170 | FFCC ROCA | Neto: -$280 |
| `Carga virtual` | +$10,000 | — | Invertir signo: gasto -$10,000 |
| `Ingreso sin salida` | sin monto | FFCC ROCA | Saltar / warning |

## Constitution & Decision Log

- **Categoria**: `Transporte` (UUID `00000001-0000-4000-8000-00000000000a`)
- **Cuenta**: seleccionada por usuario al hacer upload
- **Tags**: ultimos 4 digitos de tarjeta (ej: `9576`)
- **Idempotencia**: hash MD5 del nombre archivo, guardado en `metadata.sube_pdf_hash`
- **Recargas**: se registran como GASTO con signo invertido (ej: +$10,000 → -$10,000)
- **Ingreso sin salida**: no tiene monto → se omite con warning en respuesta
- **Trigger**: Pagina dedicada `/import` + CLI script (ambos)
**Pagina**: "Importaciones" - centro de carga manual, extensible a otros ingestores (Uber, CSV, etc.)
- **Signo**: todos los valores se registran como negativos (EXPENSE), invirtiendo signo si es necesario (carga virtual positiva en PDF → gasto negativo)

## Roca Pairing Algorithm

```
Por dia calendario:
  1. Filtrar items con medio == "FFCC ROCA"
  2. Agrupar por tipo: "RED SUBE 1" vs "regular" (por presencia de "RED SUBE 1" en tipo)
  3. Dentro de cada grupo:
     a. Match "Ingreso" (negativo) con siguiente "Devolucion Salida" (positivo)
     b. Neto = |ingreso| - |devolucion| → EXPENSE con ese monto
     c. Fecha = fecha del ingreso
     d. Description = "FFCC ROCA" + (modo RED SUBE 1 si aplica)
  4. Items sin pair (Ingreso sin salida) → omitir con warning
```

## Implementation Phases

### Phase 1: Backend — PDF Parser & Sube Types

**Files**:
- `api/src/domain/SubeTypes.ts` — Movement types, parsed line DTOs
- `api/src/domain/SubeParser.ts` — PDF text extraction + CSV-like parsing
- `api/package.json` — add `multer`, `pdf-parse`, `@types/multer` (dev)

**SubeTypes.ts**:
```typescript
export type SubeMovementType =
  | 'USO' | 'INGRESO' | 'DEVOLUCION_SALIDA'
  | 'INGRESO_RED_SUBE' | 'DEVOLUCION_RED_SUBE'
  | 'CARGA_VIRTUAL' | 'INGRESO_SIN_SALIDA';

export interface SubeParsedLine {
  rawAmount: string;          // "$ -970,63"
  amount: number;             // -970.63 (parsed)
  detail: string;             // "Interno 167"
  medio: string;              // "LINEA 293A" | "FFCC ROCA"
  tipo: SubeMovementType;
  fecha: Date;
}

export interface SubePdfResult {
  cardNumber: string;         // "6061268413859576"
  lines: SubeParsedLine[];
  generatedAt: Date;          // "23/5/2026"
}

export interface PairedRocaEntry {
  ingreso: SubeParsedLine;
  devolucion?: SubeParsedLine;
  netAmount: number;          // ingreso + devolucion (ej: -225 + 85 = -140)
}

export interface SubeCreateResult {
  created: number;
  skipped: number;            // duplicates, zero-amount items
  warnings: string[];
  transactions: { id: string; amount: number; date: Date; description: string }[];
}
```

**SubeParser.ts** public API:
```typescript
export class SubeParser {
  static async extractFromPdf(buffer: Buffer): Promise<SubePdfResult>
  static parseAmount(raw: string): number
  static classifyMovement(tipo: string, medio: string): SubeMovementType
  static pairRocaEntries(lines: SubeParsedLine[]): {
    paired: PairedRocaEntry[];
    standalone: SubeParsedLine[];
    cargaVirtual: SubeParsedLine[];
  }
}
```

Key parsing details:
- PDF extrae texto plano (pdf-parse), contiene columnas separadas por saltos de linea
- Formato: VALOR \n DETALLE \n MEDIO \n TIPO \n FECHA Y HORA \n (repeating)
- Montos: formato argentino "$ -970,63" → -970.63
- Fechas: "29/04/2026 18:36" → ISO

### Phase 2: Backend — Service & Controller

**Files**:
- `api/src/services/SubeService.ts` — process logic, idempotency check
- `api/src/interfaces/controllers/SubeController.ts` — upload handler
- `api/src/interfaces/routes/subeRoutes.ts` — POST /sube/upload
- `api/src/constants/errorCodes.ts` — add SUBE error codes

**SubeService.ts**:
```typescript
export class SubeService {
  constructor(
    private transactionService: TransactionService,
    private transactionRepo: PrismaTransactionRepository
  ) {}

  async processPdf(params: {
    pdfBuffer: Buffer;
    fileName: string;
    userId: string;
    accountId: string;
  }): Promise<SubeCreateResult>
}
```

Processing steps:
1. Hash filename → `md5(fileName)`
2. Check idempotency: `repo.findByMetadata('sube_pdf_hash', hash)` → if exists, return 409
3. Extract text with `SubeParser.extractFromPdf(buffer)`
4. Parse lines into `SubeParsedLine[]`
5. `SubeParser.pairRocaEntries(lines)` → paired + standalone + cargaVirtual
6. For each result, create transaction:
   - paired Roca: netAmount (negative), description = "FFCC ROCA [RED SUBE 1]", metadata: { sube_pdf_hash, sube_card: last4, sube_type: paired }
   - standalone Uso: full amount (negative), description = "LINEA XXXX / Interno XXX", metadata: { sube_pdf_hash, sube_card: last4, sube_type: uso }
   - cargaVirtual: inverted amount (negate), description = "Carga virtual SUBE", metadata: { sube_pdf_hash, sube_card: last4, sube_type: carga }
   - Tags: [last4CardDigits]
7. Return `SubeCreateResult` summary

**SubeController.ts**: recibe multipart (file + accountId), llama service, devuelve summary.

**Routes**:
```typescript
router.post("/upload", authMiddleware, upload.single("file"), subeController.uploadPdf);
```

### Phase 3: Backend — CLI Script

**Files**:
- `api/src/scripts/process-sube-pdf.ts`

```typescript
// Usage: tsx src/scripts/process-sube-pdf.ts <pdf-path> --account <accountId> [--user <userId>]
// Requires env: DATABASE_URL + JWT token or userId override
```

Reusa SubeService. Output resumen por consola.

### Phase 4: Frontend — Pagina de Importaciones

**Files**:
- `web/src/pages/ImportPage.tsx` — Pagina dedicada `/import` con cards por importador
- `web/src/services/subeService.ts` — `uploadPdf(file, accountId)` via FormData
- `web/src/components/import/SubeImportCard.tsx` — Card de SUBE con upload + account picker
- `web/src/i18n/locales/es.json` — import section
- `web/src/i18n/locales/en.json` — import section

**Modified**:
- `web/src/App.tsx` — add route `/import` → `ImportPage`
- `web/src/components/Layout.tsx` — add nav item "Importaciones"
- `web/src/services/api.ts` — ensure multipart/form-data header (or let axios auto-detect)
- `web/src/components/layout/FloatingActionButton.tsx` — add "Importar SUBE" action

**ImportPage**:
- Header: "Importaciones"
- Grid de cards, cada card es un importador:
  - SUBE PDF: icono de Bus, description "Subi un PDF de movimientos SUBE para crear gastos de Transporte"
  - (futuro) Uber, etc.
- Cada card tiene su propio mini-form con selector de cuenta y file input

**SubeImportCard**:
- File drop zone (accept=".pdf")
- Account selector (dropdown from /accounts)
- Submit button
- Result summary modal/alert: "Se crearon X gastos, Y ignorados"
- Loading state, error state

### Phase 5: Idempotency & Edge Cases

- **Duplicate PDF**: filename hash check → 409 Conflict + mensaje "PDF ya procesado"
- **PDF corrupto**: error de parseo → 400 Bad Request
- **Mismo filename, distinto contenido**: el hash captura el filename, no el contenido. Riesgo aceptado: mismo nombre = duplicado
- **Red SUBE vs regular**: se diferencian por el tipo de transaccion "con RED SUBE 1" en el string
- **Multiples viajes mismo dia**: cada par Ingreso/Devolucion se procesa independientemente (se matchean en orden cronologico)
- **Ingreso sin salida**: warning en response, no se crea transaccion

## Files Changed Summary

### New files
| File | Purpose |
|---|---|---|
| `api/src/domain/SubeTypes.ts` | Type definitions for SUBE movements |
| `api/src/domain/SubeParser.ts` | PDF text extraction + pairing logic |
| `api/src/services/SubeService.ts` | Orchestration: idempotency, transaction creation |
| `api/src/interfaces/controllers/SubeController.ts` | Upload endpoint handler |
| `api/src/interfaces/routes/subeRoutes.ts` | Route registration |
| `api/src/scripts/process-sube-pdf.ts` | CLI script for headless processing |
| `web/src/pages/ImportPage.tsx` | Dedicated import center page |
| `web/src/components/import/SubeImportCard.tsx` | SUBE PDF upload card |
| `web/src/services/subeService.ts` | Frontend API client |

### Modified files
| File | Change |
|---|---|
| `api/package.json` | Add `multer`, `pdf-parse`, `@types/multer` |
| `api/src/index.ts` | Add `subeRoutes`, add multer error handling |
| `api/src/constants/errorCodes.ts` | Add `SUBE_DUPLICATE`, `SUBE_PARSE_ERROR` |
| `web/src/App.tsx` | Add `/import` route |
| `web/src/components/Layout.tsx` | Add nav item "Importaciones" |
| `web/src/components/layout/FloatingActionButton.tsx` | Add SUBE action |
| `web/src/i18n/locales/es.json` | Add import section |
| `web/src/i18n/locales/en.json` | Add import section |

## Risks & Mitigations

| Risk | Mitigation |
|---|---|
| pdf-parse falla en Windows con algunos PDFs | Usar pdfjs-dist como fallback; probar con muestra real |
| Formato de PDF cambia (SUBE modifica el layout) | Parseo tolerante (busca por palabras clave, no posiciones fijas); validacion extra |
| Roca pairing ambiguo (2 ingresos + 1 devolucion mismo dia) | Match greedy: cada devolucion se empareja con el ingreso previo no emparejado mas cercano |
| Carga virtual como gasto de $10,000 distorsiona dashboard | Es semanticamente correcto: salio $10,000 del bolsillo; los viajes individuales son movimientos internos de la SUBE |
| Archivos grandes (muchas paginas) | Límite de 10MB via multer; timeout de 30s |

## Dev Server Test Flow

```bash
# 1. Arrancar backend
cd api && pnpm dev

# 2. Upload desde CLI
curl -X POST http://localhost:3001/sube/upload \
  -H "Cookie: auth_token=..." \
  -F "file=@api/src/tests/data/Movimientos_45688505_6061268413859576_23052026204024.pdf" \
  -F "accountId=<account-uuid>"

# 3. Response esperada:
# {
#   "status": "success",
#   "data": {
#     "created": 15,
#     "skipped": 2,
#     "warnings": ["Ingreso sin salida sin monto en 27/04/2026 08:07"],
#     "transactions": [...]
#   }
# }
```
