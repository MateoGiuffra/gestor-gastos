# Quickstart: Testing Toasts

## 1. Setup
Ensure the frontend is running:
```bash
pnpm --filter @gestor-gastos/web dev
```

## 2. Test Scenarios

### Scenario 1: Authentication Error
1. Go to `/login`.
2. Enter a non-existent email and any password.
3. Click "Entrar".
4. **Expected**: A red-accented toast appears at the top-right with the error message from the API.

### Scenario 2: Successful Registration
1. Go to `/login` and switch to "Registrarme".
2. Fill correct data.
3. Click "Registrarse".
4. **Expected**: A green-accented toast appears saying "Cuenta creada con éxito" before redirecting.

### Scenario 3: Global Interceptor
1. Stop the backend server.
2. Attempt to login.
3. **Expected**: A generic error toast "Error de conexión" appears, triggered by the global Axios interceptor.
