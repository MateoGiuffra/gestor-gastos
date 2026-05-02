# Feature Specification: Modern Functional Auth Form

**Feature Branch**: `004-modern-auth-ui`  
**Created**: 2026-05-01  
**Status**: Draft  
**Input**: User description: "hace el login un form moderno para poder registrarte o logearte funcional"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Functional Login (Priority: P1)

As a registered user, I want a modern and functional login form where I can enter my credentials and access the application, receiving clear visual feedback during the process.

**Why this priority**: Essential for users to access their private data securely and with a good experience.

**Independent Test**: Can be tested by filling the email and password fields and submitting the form. Success is redirected to the dashboard.

**Acceptance Scenarios**:

1. **Given** the user is on the login page, **When** they enter valid credentials and submit, **Then** the form shows a loading state and redirects to the dashboard upon success.
2. **Given** the user enters invalid credentials, **When** they submit, **Then** a clear error message "Credenciales inválidas" is displayed.

---

### User Story 2 - Toggle to Registration (Priority: P1)

As a visitor without an account, I want to be able to switch between the login and registration forms easily on the same page so that I can create an account if I don't have one.

**Why this priority**: Improves user flow by keeping authentication actions centralized.

**Independent Test**: Can be tested by clicking the "No tengo cuenta / Ya tengo cuenta" link and verifying the form fields change accordingly.

**Acceptance Scenarios**:

1. **Given** the login form is visible, **When** the user clicks "No tengo cuenta, registrarme", **Then** the form updates to show fields for email, username, and password.
2. **Given** the registration form is visible, **When** the user clicks "Ya tengo cuenta, ingresar", **Then** the form updates to show only email and password fields.

---

### User Story 3 - Functional Registration (Priority: P1)

As a new user, I want a functional registration form that validates my input and creates my account, logging me in automatically upon success.

**Why this priority**: Critical for onboarding new users.

**Independent Test**: Can be tested by filling the registration fields and submitting. Success is a new user record and redirection to dashboard.

**Acceptance Scenarios**:

1. **Given** the registration form, **When** the user submits valid and unique data, **Then** their account is created and they are redirected to the dashboard.
2. **Given** the user submits an email that is already registered, **When** they submit, **Then** they see an error message "El email ya está en uso".

---

### Edge Cases

- What happens when the user submits the form with empty fields? (Should show validation errors below fields)
- How does the system handle network errors? (Should show a generic "Error de conexión, intente más tarde" message)
- What happens if the password doesn't meet complexity requirements? (Should show specific requirements: min 8 chars, uppercase, number, special char)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The authentication interface MUST use a standard HTML `<form>` element for accessibility and standard behavior (e.g., Enter key to submit).
- **FR-002**: System MUST provide real-time or submit-time validation for email format and password complexity.
- **FR-003**: The form MUST include a "Loading" state (spinner or disabled button) while the API request is in progress.
- **FR-004**: System MUST allow toggling between "Login" and "Register" modes without a full page reload.
- **FR-005**: Registration form MUST include fields for Email, Username, and Password.
- **FR-006**: Login form MUST include fields for Email and Password.

### Key Entities *(include if feature involves data)*

- **User**: The identity being authenticated or created. (Attributes: id, email, username, password_hash)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Form switching (Login <-> Register) occurs in under 100ms.
- **SC-002**: Validation errors are displayed immediately or upon form submission.
- **SC-003**: 100% of authentication attempts provide visual feedback (loading or error).
- **SC-004**: Users can complete a successful login journey in under 3 clicks (click input, type, click enter).

## Assumptions

- The backend API endpoints (`/auth/login`, `/auth/register`) are already implemented and functional.
- The aesthetic follows the "Premium Dark Mode" established in the project constitution.
- Client-side state management is handled by React (useState/context).

