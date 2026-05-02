# UI Contract: Toast Notifications

## Trigger Interface
Any component or service can trigger a notification using the following contract:

```typescript
import { toast } from 'sonner';

// Success
toast.success("Mensaje de éxito", {
  description: "Detalle adicional opcional"
});

// Error
toast.error("Mensaje de error");

// Promise-based (Loading -> Success/Error)
toast.promise(loginPromise, {
  loading: 'Iniciando sesión...',
  success: (data) => `Bienvenido, ${data.username}`,
  error: (err) => err.message || 'Error al iniciar sesión',
});
```

## Styling Contract
The `Toaster` component MUST be configured with the following theme overrides:

| Attribute | Target Value |
|-----------|--------------|
| `theme` | `dark` |
| `background` | `#0a0f0a` (Emerald Dark) |
| `border` | `1px solid rgba(16, 185, 129, 0.1)` |
| `text` | `#ecfdf5` (Emerald 50) |
| `position` | `top-right` (Desktop), `top-center` (Mobile) |
