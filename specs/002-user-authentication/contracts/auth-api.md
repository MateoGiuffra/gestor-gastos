# API Contract: Authentication

Base URL: `/api/auth`

## Endpoints

### 1. POST /register
Creates a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "Password123!"
}
```

**Responses:**
- `201 Created`: User created successfully. Returns user object (sans password).
- `400 Bad Request`: Validation error or user already exists.
- `500 Internal Server Error`: Server error.

---

### 2. POST /login
Authenticates a user and sets a secure cookie.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123!"
}
```

**Responses:**
- `200 OK`: Login successful. Sets `auth_token` cookie. Returns user object.
- `401 Unauthorized`: Invalid credentials. Returns remaining attempts.
- `403 Forbidden`: Account is locked. Returns lockout expiration.
- `400 Bad Request`: Validation error.

---

### 3. POST /logout
Clears the authentication cookie.

**Responses:**
- `200 OK`: Logout successful. Clears `auth_token` cookie.

---

### 4. GET /me
Retrieves the current authenticated user's profile.

**Headers:** Requires `auth_token` cookie.

**Responses:**
- `200 OK`: Returns user object.
- `401 Unauthorized`: No valid session.
