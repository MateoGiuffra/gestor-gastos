# Quickstart: Gestor de Gastos Development

## 1. Prerequisites
- Node.js v18+
- pnpm v8+
- Supabase CLI (optional, but recommended)
- PostgreSQL (via Supabase)

## 2. Initial Setup
```bash
# Clone the repository
git clone <repo-url>
cd gestor-gastos

# Install dependencies
pnpm install

# Setup environment variables
# Copy .env.example to apps/api/.env and apps/web/.env
# Fill in SUPABASE_URL, SUPABASE_ANON_KEY, and DATABASE_URL
```

## 3. Running the Project
```bash
# Start the backend (from root)
pnpm --filter api dev

# Start the frontend (from root)
pnpm --filter web dev
```

## 4. Database Migrations
```bash
# Apply migrations
pnpm --filter api prisma migrate dev
```

## 5. Clean Architecture Layers
- When adding a new feature, follow this order:
  1. Define types in `domain/`.
  2. Implement the use case in `services/`.
  3. Implement the repository/adapter in `infrastructure/`.
  4. Expose the endpoint in `interfaces/`.
