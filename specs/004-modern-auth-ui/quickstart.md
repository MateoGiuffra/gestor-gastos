# Quickstart: Modern Functional Auth Form

## Prerequisites
- Backend API running (`pnpm run dev` in `apps/api`)
- Web app running (`pnpm run dev` in `apps/web`)

## Testing the Auth Flow

### 1. Registration
1. Navigate to `http://localhost:5173/login`
2. Click "No tengo cuenta, registrarme"
3. Fill in Email, Username, and Password
4. Click "Registrarse"
5. Verify redirection to Dashboard

### 2. Login
1. Navigate to `http://localhost:5173/login`
2. Enter the registered Email and Password
3. Click "Entrar"
4. Verify redirection to Dashboard

### 3. Validation & Errors
1. Try submitting the form with an invalid email format.
2. Try submitting with a password shorter than 8 characters.
3. Try logging in with the wrong password to see the error message.
