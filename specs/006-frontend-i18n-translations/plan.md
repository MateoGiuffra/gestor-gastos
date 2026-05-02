# Implementation Plan: Frontend i18n and Toast Refinement

**Branch**: `006-frontend-i18n-translations` | **Date**: 2026-05-01 | **Spec**: [spec.md](file:///e:/proyectos/proyectos-2025/js-ts/gestor-gastos/specs/006-frontend-i18n-translations/spec.md)
**Input**: Feature specification from `/specs/006-frontend-i18n-translations/spec.md`

## Summary

Implement internationalization support using `react-i18next` with a "Spanish First" approach. This includes translating all UI components, mapping English API errors to Spanish equivalents, and refining the notification toast typography to use the **Inter** font family. The language selector will be integrated into the application Header for global accessibility.

## Technical Context

**Language/Version**: TypeScript / React 18+
**Primary Dependencies**: `i18next`, `react-i18next`, `i18next-browser-languagedetector`, `sonner`
**Storage**: `localStorage` for persisting language preference
**Testing**: Manual UI verification and integration testing of the translation hook
**Target Platform**: Web (Chrome, Safari, Firefox)
**Project Type**: Monorepo Web Application
**Performance Goals**: Instant language switching without page reload
**Constraints**: Must follow "Premium" design guidelines and maintain the existing dark mode aesthetic. Send `Accept-Language` header globally via Axios interceptor.

## Constitution Check

- **Logging**: All i18n initialization events and errors MUST use `pino`.
- **Premium Design**: MUST use the **Inter** font for toasts to meet visual excellence standards.
- **Error Handling**: Mapping technical API errors to user-friendly Spanish strings in the frontend.

## Project Structure

### Documentation (this feature)

```text
specs/006-frontend-i18n-translations/
├── plan.md              # This file
├── spec.md              # Feature requirements
├── research.md          # Implementation decisions
├── data-model.md        # Translation dictionary schema
└── quickstart.md        # Developer guide
```

### Source Code

```text
apps/web/src/
├── i18n/
│   ├── config.ts        # i18next initialization
│   └── locales/
│       ├── es.json      # Spanish translations (default)
│       └── en.json      # English translations
├── components/
│   └── auth/
│       └── AuthForm.tsx # Translated auth UI
├── services/
│   └── api.ts           # Interceptor for Accept-Language and error mapping
└── styles/
    └── index.css        # Inter font import and Sonner overrides
```

**Structure Decision**: Standard React/i18next layout with centralized locale files. API interceptors will be used for cross-cutting concerns like headers.

## Proposed Changes

### 1. Internationalization Setup
- Install `i18next`, `react-i18next`, and `i18next-browser-languagedetector`.
- Configure `i18n/config.ts` with Spanish as the default and automatic detection.
- Wrap the application or initialize at the root in `main.tsx`.

### 2. UI Translation & Language Selection
- Refactor `AuthForm.tsx` to use the `useTranslation` hook.
- Implement a Language Toggle component in the application Header (located in `apps/web/src/components/layout/Header.tsx` or similar, to be created/modified).

### 3. API Integration
- Update `apps/web/src/services/api.ts` to add a request interceptor that injects the `Accept-Language` header based on `i18next.language`.
- Update the response interceptor or component-level logic to map technical messages to keys in `errors.mapping` from the translation files.

### 4. Typography Polish
- Import **Inter** font in `index.css`.
- Override `sonner` toast styles to use Inter, optimizing line height and weight for the premium dark mode.

## Verification Plan

### Manual Verification
1. **Language Persistence**: Change language, refresh page, verify it remains the same.
2. **Error Translation**: Trigger a 400 error and verify the toast description shows Spanish text for the English API error.
3. **Typography Check**: Inspect the toast element to confirm the font family is 'Inter'.
4. **Header Toggle**: Verify the selector in the header updates the UI instantly across all pages.
