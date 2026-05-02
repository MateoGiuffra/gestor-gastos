# Research: User Authentication Strategy

## Decisions

### 1. Auth Implementation: Custom JWT vs Supabase Auth
- **Decision**: Custom JWT implementation in the Express backend.
- **Rationale**: The user specifically requested a custom flow involving email, username, and password, with sessions managed via JWT and cookies. While the Constitution mentions "Supabase Auth", a custom implementation in the API allows for easier integration with the "Clean Architecture Lite" pattern and precise control over the "username" field and HttpOnly cookie security.
- **Alternatives considered**: 
    - **Supabase Auth (Managed)**: Rejected because it typically uses local storage for sessions (unless configured for server-side) and managing a custom "username" field alongside its metadata requires extra sync steps.
    - **Passport.js**: Considered, but a lightweight custom implementation with `jsonwebtoken` and `bcryptjs` is more aligned with the "Clean Architecture Lite" spirit of the project.

### 2. Account Lockout Mechanism
- **Decision**: Use database columns `failed_attempts` and `locked_until` in the `User` table.
- **Rationale**: Simple and effective for a single-server/small-scale MVP. It doesn't require an external cache like Redis.
- **Logic**:
    - Each failed attempt increments `failed_attempts`.
    - At 5 attempts, `locked_until` is set to `Date.now() + 15 minutes`.
    - Login fails immediately if `locked_until > now`.
    - Successful login resets both fields.

### 3. Session Management
- **Decision**: HttpOnly Cookies + JWT.
- **Rationale**: Prevents XSS attacks from stealing the token. 
- **Configuration**:
    - `httpOnly: true`
    - `secure: true` (production only)
    - `sameSite: 'strict'` or `'lax'`
    - `maxAge: 24 * 60 * 60 * 1000` (24 hours)

## Best Practices
- **Password Hashing**: Use `bcryptjs` with a cost factor (salt rounds) of 10-12.
- **Token Payload**: Include `userId` and `email`. Avoid sensitive data.
- **Zod Validation**: Strict schemas for `register` and `login` bodies to prevent over-posting.
