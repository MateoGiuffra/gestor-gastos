# Quickstart: User Authentication

## Prerequisites
- Node.js installed.
- Supabase project URL and Service Role Key (for Prisma).
- `pnpm` installed.

## Environment Setup
Add the following to `apps/api/.env`:
```env
JWT_SECRET=your_super_secret_key_here
COOKIE_SECRET=your_cookie_secret_here
```

## Implementation Steps

### 1. Database Update
Run Prisma migration to add the User model:
```bash
cd apps/api
pnpm prisma migrate dev --name add_user_model
```

### 2. Dependency Installation
Install necessary packages in the API:
```bash
cd apps/api
pnpm add jsonwebtoken cookie-parser bcryptjs
pnpm add -D @types/jsonwebtoken @types/cookie-parser @types/bcryptjs
```

### 3. Verification
To verify the implementation:
1. Start the backend: `pnpm --filter @gestor-gastos/api dev`.
2. Use a REST client (Postman/Insomnia) to hit `/api/auth/register`.
3. Test login and verify the `auth_token` cookie is received.
4. Attempt 5 failed logins and verify the account locks.
