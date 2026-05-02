# Data Model: Modern Functional Auth Form

This feature reuses the existing `User` entity from the core authentication system.

## Entities

### User (Existing)
- **id**: UUID
- **email**: string (unique, format validated)
- **username**: string (unique, 3-30 chars)
- **password_hash**: string (stored in backend)

## Frontend State

### AuthState
- **user**: User | null
- **isLoading**: boolean
- **error**: string | null

### FormState
- **email**: string
- **password**: string
- **username**: string (only for register mode)
- **mode**: 'login' | 'register'
- **isSubmitting**: boolean
- **validationErrors**: Record<string, string>
