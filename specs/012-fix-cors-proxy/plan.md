# Implementation Plan: Fix CORS and Proxy Connection

**Branch**: `012-fix-cors-proxy` | **Date**: 2026-05-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/012-fix-cors-proxy/spec.md`

## Summary
The primary requirement is to fix the connection between the frontend and backend by resolving port clashes and IPv6 resolution issues. We will switch to explicit `127.0.0.1` addressing for the proxy and update the backend CORS policy to match.

## Technical Context
- **Language/Version**: TypeScript / Node.js
- **Primary Dependencies**: Express, Vite, Axios, cors
- **Storage**: N/A
- **Testing**: Manual verification of API requests in browser.
- **Target Platform**: Windows (Development)
- **Project Type**: Monorepo Web Application
- **Performance Goals**: Transparent proxying.

## Constitution Check
- **Principle I (Tech Stack)**: Using Express and React. (Pass)
- **Principle III (Naming)**: Using standard camelCase. (Pass)
- **Principle VI (Exceptions)**: Not directly touching exceptions, but ensuring connectivity for error middleware. (Pass)

## Project Structure

### Documentation (this feature)
```text
specs/012-fix-cors-proxy/
├── plan.md              # This file
├── research.md          # Research findings (IPv6 collision)
├── data-model.md        # N/A for this fix
├── quickstart.md        # N/A for this fix
└── contracts/           # N/A for this fix
```

### Source Code (repository root)
```text
apps/
├── api/
│   └── src/
│       └── index.ts     # Update CORS origins
└── web/
    └── vite.config.ts   # Update proxy target to 127.0.0.1
```

**Structure Decision**: Standard monorepo layout.

## Proposed Changes

### [web] Vite Configuration

#### [MODIFY] [vite.config.ts](file:///e:/proyectos/proyectos-2025/js-ts/gestor-gastos/apps/web/vite.config.ts)
- Change `target: 'http://localhost:3001'` to `target: 'http://127.0.0.1:3001'`.
- Add `host: true` to ensure it listens on all interfaces (optional but helpful).
- Ensure `strictPort: true` to avoid jumping to 3001 if 3000 is taken.

### [api] Backend Configuration

#### [MODIFY] [index.ts](file:///e:/proyectos/proyectos-2025/js-ts/gestor-gastos/apps/api/src/index.ts)
- Update `origin` in `cors()` to include `http://127.0.0.1:3000`.
- Add a log to show which interface the server is listening on.

## Verification Plan

### Manual Verification
1. Start both servers (`pnpm run dev`).
2. Open `http://localhost:3000` or `http://127.0.0.1:3000`.
3. Check browser network tab for `/api/health` request.
4. Verify response is `200 OK` from port 3001.
5. Verify no CORS warnings in console.
