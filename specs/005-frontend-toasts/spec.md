# Feature Specification: Frontend Toast Notifications

**Feature Branch**: `005-frontend-toasts`  
**Created**: 2026-05-01  
**Status**: Draft  
**Input**: User description: "que el frontend use toast para mostrar errores o notificaciones"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Error Feedback on Authentication (Priority: P1)

As a user, when I perform an action that fails (like entering wrong credentials), I want to see a non-intrusive floating notification (toast) so that I understand what went wrong without breaking the UI layout.

**Why this priority**: Essential for a professional user experience. Inline errors can be clunky or shift the layout unexpectedly.

**Independent Test**: Trigger a login failure and verify a red-accented notification appears at the top/bottom of the screen.

**Acceptance Scenarios**:

1. **Given** the login form, **When** I enter invalid credentials and click "Entrar", **Then** I see an error toast with the message "Credenciales inválidas".
2. **Given** the registration form, **When** I use an email that is already registered, **Then** I see an error toast with the message "El correo ya está en uso".

---

### User Story 2 - Success Notifications (Priority: P2)

As a user, when I perform a successful action (like registering or logging in), I want a brief confirmation toast so that I have visual certainty that the action completed.

**Why this priority**: Confirms user intent was successful, especially for actions with delayed redirection.

**Independent Test**: Complete a successful registration and verify a green-accented notification appears before/during redirection.

**Acceptance Scenarios**:

1. **Given** the registration form, **When** I fill all data correctly and submit, **Then** I see a success toast saying "Cuenta creada con éxito".
2. **Given** the application, **When** I click "Cerrar sesión", **Then** I see a success toast saying "Sesión cerrada".

---

### Edge Cases

- **Multiple Toasts**: What happens when multiple errors occur rapidly? The system should stack them or limit the number of visible notifications.
- **Persistent Errors**: How does the system handle notifications that require user attention? Most toasts should auto-dismiss, but critical ones might need a manual close option.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a global notification system accessible from any component.
- **FR-002**: Notifications MUST support different states: Success, Error, Warning, and Info.
- **FR-003**: Success notifications MUST have a positive visual accent (e.g., green/emerald).
- **FR-004**: Error notifications MUST have a negative visual accent (e.g., red/orange).
- **FR-005**: Notifications MUST auto-dismiss after a configurable period (default 3-5 seconds).
- **FR-006**: Users MUST be able to dismiss notifications manually.
- **FR-007**: Notifications MUST NOT block user interaction with the rest of the UI (non-modal).

### Key Entities *(include if feature involves data)*

- **Notification**: Represents the toast message. Attributes: Title, Message, Type (Success/Error/etc.), Duration, ID.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Notifications appear within 100ms of the triggering event.
- **SC-002**: 100% of API errors caught by the global error handler are displayed via toasts.
- **SC-003**: Layout shifts caused by error messages are reduced to zero (as they move from inline to overlays).

## Assumptions

- **Existing UI Integration**: The toast system will follow the "Premium Dark Mode" aesthetic already established.
- **API Integration**: Axios interceptors or the existing `AuthContext` will be used to trigger toasts automatically on common errors.
- **Single Root**: A single toast container will be placed at the root of the application.
