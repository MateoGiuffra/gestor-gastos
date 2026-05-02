# Feature Specification: User Authentication System

**Feature Branch**: `002-user-authentication`  
**Created**: 2026-05-01  
**Status**: Draft  
**Input**: User description: "hagas el flujo de autenticacion completo de un usuario. un usuario debe ser caapz de registrarse con mail, usuario y contraseña. para logearse solo con mail y contraseña. para sesiones seguras, vamos a usar jwt y cookies. empeza por el backend y termina por el front"

## Clarifications

### Session 2026-05-01
- Q: Password complexity requirements? → A: Option B (min 8 chars, uppercase, number, symbol) with clear frontend guidance.
- Q: Session expiration (TTL)? → A: 24 hours.
- Q: Account lockout strategy? → A: Option A (15 min lockout after 5 attempts) with visible attempt counter.
- Q: Email verification required? → A: Option B (No verification for MVP).
- Q: Password recovery (Forgot Password) flow? → A: Option B (Out of scope for MVP).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - User Registration (Priority: P1)

As a new visitor, I want to create an account by providing my email, a unique username, and a secure password (with clear guidance on the required format) so that I can access personalized features of the application.

**Why this priority**: Registration is the entry point for the authentication system and the foundation for all user-specific data.

**Independent Test**: Can be tested by submitting the registration form with valid data and verifying that a new user record is created in the database.

**Acceptance Scenarios**:

1. **Given** a new user visits the registration page, **When** they enter a valid email, unique username, and password, **Then** their account is created and they are automatically logged in.
2. **Given** a user attempts to register with an email that already exists, **When** they submit the form, **Then** they see an error message indicating the email is taken.

---

### User Story 2 - User Login (Priority: P1)

As a registered user, I want to log in using my email and password so that I can securely access my account and maintain an authenticated session.

**Why this priority**: Login allows returning users to access their accounts securely.

**Independent Test**: Can be tested by submitting valid credentials and verifying that a JWT cookie is set in the browser and the user is redirected to the dashboard.

**Acceptance Scenarios**:

1. **Given** a registered user on the login page, **When** they enter correct credentials, **Then** they receive a secure authentication cookie and are redirected to the protected area.
2. **Given** a user enters incorrect credentials, **When** they submit the login form, **Then** they see an "Invalid credentials" error message along with the number of remaining attempts.
3. **Given** a user has failed 5 consecutive login attempts, **When** they try to log in again, **Then** they see a message indicating their account is locked for 15 minutes.

---

### User Story 3 - Session Persistence (Priority: P2)

As a logged-in user, I want my session to persist even if I refresh the page or close and reopen my browser (within the session timeout) so that I don't have to log in repeatedly.

**Why this priority**: Improves user experience by maintaining continuity.

**Independent Test**: Can be tested by logging in, refreshing the page, and verifying that protected content is still accessible without re-prompting for credentials.

**Acceptance Scenarios**:

1. **Given** an authenticated user, **When** they refresh the page, **Then** their authentication status remains active.
2. **Given** an authenticated user closes the browser, **When** they return before the token expires, **Then** they are still logged in.

---

### Edge Cases

- What happens when a user attempts to access a protected route without a valid cookie? (Should be redirected to login)
- How does the system handle an expired JWT? (Should clear the cookie and prompt for re-authentication)
- What happens if the backend is down during a login attempt? (User should see a clear "System unavailable" message)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide an endpoint for user registration accepting email, username, and password.
- **FR-002**: System MUST provide an endpoint for user login accepting email and password.
- **FR-003**: System MUST validate uniqueness of email and username during registration.
- **FR-004**: System MUST hash passwords before storing them in the database.
- **FR-005**: System MUST issue a JSON Web Token (JWT) upon successful login.
- **FR-006**: System MUST set the JWT in an HTTP-only, Secure (in production) cookie.
- **FR-007**: System MUST provide a "Logout" mechanism that invalidates/clears the authentication cookie.
- **FR-008**: System MUST implement a middleware to protect private routes by verifying the JWT cookie.
- **FR-009**: System MUST enforce password complexity: minimum 8 characters, at least one uppercase letter, one number, and one special character.
- **FR-010**: System MUST set the JWT expiration to 24 hours.
- **FR-011**: System MUST implement a temporary account lockout: 15 minutes after 5 failed login attempts, displaying the remaining attempts to the user.

### Key Entities *(include if feature involves data)*

- **User**: Represents the authentication identity.
  - `id`: Unique identifier.
  - `email`: User's email address (unique).
  - `username`: User's chosen handle (unique).
  - `password_hash`: Securely hashed version of the user's password.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete the registration process in under 30 seconds.
- **SC-002**: Successful login grants access to protected resources in under 1 second.
- **SC-003**: 100% of passwords are stored as cryptographic hashes, never in plain text.
- **SC-004**: Authentication tokens are inaccessible to client-side scripts (via HttpOnly cookies).

## Assumptions

- The backend will use Node.js and Express as identified in the project structure.
- The database (Supabase/Postgres) is already provisioned and accessible.
- Passwords will be hashed using bcrypt or a similar robust library.
- Frontend will be a React-based application.
- Initial implementation will focus on the "Happy Path" and basic error handling.
- Email verification is out of scope for the MVP; accounts are active immediately upon registration.
- Password recovery (Forgot Password) is out of scope for this feature.
