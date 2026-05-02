# Auth API Contract

This document describes the interface between the Frontend and the Backend Auth Service.

## Endpoints

### POST /api/auth/register
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "username": "johndoe",
    "password": "SecurePassword123!"
  }
  ```
- **Success Response** (201 Created):
  ```json
  {
    "status": "success",
    "data": {
      "id": "uuid",
      "email": "user@example.com",
      "username": "johndoe"
    }
  }
  ```
- **Error Responses**:
  - 400 Bad Request (Validation failed)
  - 409 Conflict (Email/Username already exists)

### POST /api/auth/login
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "SecurePassword123!"
  }
  ```
- **Success Response** (200 OK):
  ```json
  {
    "status": "success",
    "data": {
      "id": "uuid",
      "email": "user@example.com",
      "username": "johndoe"
    }
  }
  ```
- **Error Responses**:
  - 401 Unauthorized (Invalid credentials)
  - 403 Forbidden (Account locked)

### POST /api/auth/logout
- **Success Response** (200 OK):
  ```json
  {
    "status": "success",
    "message": "Logged out successfully"
  }
  ```

### GET /api/auth/me
- **Success Response** (200 OK):
  ```json
  {
    "status": "success",
    "data": {
      "id": "uuid",
      "email": "user@example.com",
      "username": "johndoe"
    }
  }
  ```
- **Error Response** (401 Unauthorized): User not logged in.
