# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Gestor de Gastos** is a full-stack TypeScript/JavaScript monorepo for personal expense tracking and financial account management. It uses Express.js for the backend API and React with Vite for the frontend.

## Core Technology Stack

- **Monorepo Manager**: pnpm (v8+)
- **Runtime**: Node.js (v18+)
- **Backend**: Express.js, TypeScript, Prisma ORM
- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS
- **Database**: PostgreSQL
- **Authentication**: Supabase Auth + JWT (cookies)
- **Validation**: Zod
- **Internationalization**: i18next with language auto-detection

## Development Commands

### Root Level (from project root)
```bash
# Start both API and web dev servers in parallel
pnpm dev

# Build both apps
pnpm build

# Lint all packages
pnpm lint

# Run tests across all packages
pnpm test
```

### API Development (`apps/api/`)
```bash
# Start API dev server (rebuilds on file changes)
pnpm -C apps/api dev

# Build TypeScript
pnpm -C apps/api build

# Start production server
pnpm -C apps/api start

# Run database migrations (interactive) — automatically seeds default categories
pnpm -C apps/api prisma:migrate

# Manually seed default categories (if needed)
pnpm -C apps/api prisma:seed

# Generate Prisma Client
pnpm -C apps/api prisma:generate

# Run linter
pnpm -C apps/api lint

# Create admin user (after initial setup)
psql -h <host> -U <user> -d <database> -f apps/api/prisma/bootstrap-admin.sql
```

### Web Development (`apps/web/`)
```bash
# Start Vite dev server
pnpm -C apps/web dev

# Build for production
pnpm -C apps/web build

# Preview production build
pnpm -C apps/web preview

# Run linter (strict - no warnings allowed)
pnpm -C apps/web lint
```

## Architecture

### High-Level Design

The application follows clean architecture principles with clear separation of concerns across three layers:

```
routes → controllers → services → domain (entities/interfaces)
                                       ↓
                            repositories (infrastructure)
                                       ↓
                              Prisma ORM → Database
```

### API Structure (`apps/api/src/`)

- **`domain/`**: Business logic entities and repository interfaces
  - `User.ts`, `FinancialAccount.ts`, `Transaction.ts`, `Category.ts`, `Account.ts`
  - `*Repository.ts` interfaces define data access contracts
  - `*Validation.ts` files contain business rule validation logic
  - `exceptions/` contains custom exception classes (`AppException`, `HttpExceptions`, `DomainExceptions`)

- **`infra/`**: Infrastructure implementations
  - `prisma.ts` - Database client initialization
  - `repositories/Prisma*.ts` - Prisma-based repository implementations

- **`interfaces/`**: HTTP layer
  - `controllers/` - Request handling and response formatting
  - `routes/` - Express route definitions (one file per feature)
  - `middleware/` - Authentication, validation, error handling, logging
  - `validators/` - Request body/param validation schemas

- **`services/`**: Business logic orchestration
  - Coordinate between repositories and domain logic
  - Handle cross-cutting concerns like validation

- **`constants/`**: Application-wide constants (error codes, auth configs)

### Web Structure (`apps/web/src/`)

- **`pages/`** - Full-page components mapped to routes
  - `Dashboard.tsx`, `Categories.tsx`, `AccountsPage.tsx`, `Login.tsx`

- **`components/`** - Reusable UI components organized by feature
  - `auth/` - Login/register forms
  - `dashboard/` - Charts, period selectors, type tabs
  - `categories/` - Category management UI
  - `transactions/` - Transaction forms and modals
  - `layout/` - Navigation, FAB, language selector
  - `ui/` - Generic UI components (Modal, etc.)

- **`context/`** - React Context for global state
  - `AuthContext.tsx` - Authentication state and token management
  - `AccountContext.tsx` - Account selection and management

- **`hooks/`** - Custom React hooks
  - `useAccounts.ts` - Account management utilities

- **`services/`** - API client
  - `api.ts` - Axios instance with authentication interceptors

- **`i18n/`** - Internationalization
  - `locales/en.json`, `locales/es.json`

## Database Schema

Key models (see `apps/api/prisma/schema.prisma`):

- **User**: User accounts with authentication and security fields (failed attempts, lock tracking)
- **FinancialAccount**: Bank accounts, wallets, etc. (types: CASH, BANK, WALLET)
- **Transaction**: Records of money movements with category, amount, date
- **Category**: Income/Expense categories (unique per user per type)
- **Tag**: Optional transaction tags for additional organization

Relationships:
- User → FinancialAccounts (one-to-many, cascade delete)
- FinancialAccount → Transactions (one-to-many, cascade delete)
- Transaction → Category (many-to-one)
- Transaction → Tags (many-to-many)
- Category → User (optional, null for global categories)

## Key Features & Flows

### Authentication Flow
1. User submits credentials (login/register)
2. Backend validates and creates/checks user via Supabase
3. JWT token stored in HTTP-only cookie
4. Frontend retrieves user from token on page load
5. Auth middleware on API routes verifies token from cookie

### Account Management
- Users can create multiple financial accounts (checking, savings, wallet)
- One account marked as "main" for dashboard default
- Accounts have balance tracking and currency support

### Transaction & Category Management
- Categories are user-specific (or global if `userId` is null)
- Each transaction must have a category and account
- Categories have types (INCOME, EXPENSE) to enforce business rules
- Transactions can be tagged for flexible organization

### Dashboard
- Displays statistics filtered by period and account
- Types tab shows income/expense breakdown
- Donut chart visualizes category distribution
- Period selector allows custom date ranges

## Development Patterns

### Error Handling
- Use custom exceptions from `domain/exceptions/`
  - `AppException`: Base class with error codes
  - `HttpExceptions`: HTTP-specific exceptions
  - `DomainExceptions`: Business logic violations
- Middleware catches and formats errors for API responses
- Error codes are centralized in `constants/errorCodes.ts`

### Validation
- **Input validation**: Zod schemas in route middleware (`validateRequest`)
- **Business validation**: Domain classes (e.g., `CategoryValidation.ts`, `TransactionValidation.ts`)
- Two-layer approach: structure first (Zod), then business rules (domain)

### Repository Pattern
- All data access goes through repository interfaces
- Prisma implementations are in `infra/repositories/`
- Services call repositories, not Prisma directly
- Enables testing and future database swaps

### API Response Format
Controllers should return consistent response shapes:
```typescript
res.json({ data: {...}, status: 'success' })
// or for errors, caught by middleware
throw new HttpException(400, 'message', 'ERROR_CODE')
```

## Environment Setup

### Prerequisites
- Node.js v18+
- pnpm v8+
- PostgreSQL database

### Initial Setup
```bash
# Install dependencies (from root)
pnpm install

# Set up environment variables
cp apps/api/.env.example apps/api/.env  # Configure DATABASE_URL, PORT, etc.

# Generate Prisma Client
pnpm -C apps/api prisma:generate

# Run migrations
pnpm -C apps/api prisma:migrate

# (Optional) Create initial admin user
psql -h localhost -U postgres -d expense_manager -f apps/api/prisma/bootstrap-admin.sql
# Email: admin@gmail.com, Password: Admin123! (change after first login)
```

## Important Implementation Notes

### Category Creation Validation
- Categories must be unique per user, per type (name + type + userId)
- Categories with `userId: null` are global defaults
- Both Zod validation and domain-level validation must pass

### Transaction Constraints
- Decimal amounts (20,2) for currency precision—use `Decimal.js` to avoid floating-point errors
- Transactions reference both account and category
- Category type should match transaction type (income/expense)

### Security
- Helmet middleware enabled for HTTP headers
- CORS restricted to localhost origins (http://localhost:3000, http://localhost:5173)
- Passwords hashed with bcrypt, compatible with Supabase Auth
- JWT in HTTP-only cookies, validated on protected routes

### Frontend State Management
- AuthContext handles user auth state and token
- AccountContext manages selected/available accounts
- API service handles all HTTP communication with auth interceptors
- Use React hooks for local component state

## Common Development Tasks

### Adding a New Feature
1. Create domain entity/repository interface in `domain/`
2. Implement Prisma repository in `infra/repositories/`
3. Create service in `services/` to orchestrate logic
4. Add controller in `interfaces/controllers/`
5. Define routes in `interfaces/routes/`
6. Add validators to `interfaces/validators/`
7. Create frontend components and pages as needed
8. Wire context/state management for client-side state

### Modifying Database Schema
1. Update `apps/api/prisma/schema.prisma`
2. Run `pnpm -C apps/api prisma:migrate` to generate migration
3. Commit the migration file
4. Prisma Client regenerates automatically on dev

### Adding API Routes
1. Create validators for request body/params
2. Create controller method
3. Add route in `interfaces/routes/*.ts`
4. Export route file
5. Mount in `src/index.ts` with `app.use('/path', routes)`

### Testing Frontend Components
- Start dev server: `pnpm -C apps/web dev`
- Navigate to `http://localhost:5173`
- Check browser console and Network tab for API calls
- Verify AuthContext initialization and token handling

## Debugging

### API Debugging
- Dev server logs requests with timestamps
- Enable Prisma query logging: add `?log=query` to `DATABASE_URL` or set `logger: ['query']` in Prisma client
- Use `console.log` in services/controllers; logs appear in terminal

### Frontend Debugging
- Browser DevTools: React/Network tabs
- `pino` logger configured in web app for client-side logging
- Check `AuthContext` initialization on page load
- Network tab shows all API calls and responses

## Code Style & Conventions

- **Naming**: camelCase for variables/functions, PascalCase for classes/components, snake_case in database columns
- **Exports**: Named exports preferred unless default is needed
- **Type Safety**: Strict TypeScript (no `any`, proper types everywhere)
- **Async**: Use async/await, not .then() chains
- **Error Handling**: Use custom exceptions, not generic Error
- **Comments**: Only for non-obvious logic; let code speak for itself

## Git Workflow

- Features branch from `main`
- Branch naming: `<feature|bugfix>/<description>`
- Commit messages: Clear, present tense ("add feature" not "added")
- PRs should include context on what changed and why
- Squash commits before merging if many small changes
