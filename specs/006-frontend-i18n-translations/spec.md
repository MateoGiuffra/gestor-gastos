# Feature Specification: Frontend i18n and Toast Refinement

**Feature Branch**: `006-frontend-i18n-translations`  
**Created**: 2026-05-01  
**Status**: Draft  
**Input**: User description: "Los errores de la API vienen en ingles. La pagina tiene que estar orientada para cualquier idioma pero traducirdo al elegido. Usa algun hook para manejar los idiomas. Spanish First. Tambien mejora la fuente del toast"

## Clarifications

### Session 2026-05-01
- Q: ¿Dónde debería ubicarse el selector de idioma? → A: En el Header / Barra de navegación.
- Q: ¿Deberíamos enviar el idioma en la cabecera Accept-Language? → A: Sí, configurarlo globalmente vía interceptor.
- Q: ¿Preferencia de tipografía para los toasts? → A: Inter.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Multi-language UI Support (Priority: P1)

As a user, I want the application's interface to be presented in my preferred language (starting with Spanish) so that I can understand and interact with the system comfortably.

**Why this priority**: Essential for the "Spanish First" requirement and the application's goal of being accessible to different language speakers.

**Independent Test**: Can be fully tested by loading the application with different browser language settings or using a manual toggle, ensuring all labels update correctly.

**Acceptance Scenarios**:

1. **Given** a user visiting for the first time with no saved preferences, **When** the page loads, **Then** the interface MUST default to Spanish and show a language selector in the header.
2. **Given** a user is on any page, **When** they use the language selector in the header to switch to English, **Then** the UI MUST update instantly to English.
3. **Given** a user has explicitly selected English, **When** they return to the application, **Then** the interface MUST persist and display in English.

---

### User Story 2 - Translated API Error Messages (Priority: P1)

As a user, I want error messages from the API to be translated into my selected language so that I can understand technical failures or validation issues clearly, even if the backend returns them in English.

**Why this priority**: Directly addresses the primary pain point where users see technical/validation errors in a language they might not prefer.

**Independent Test**: Can be tested by triggering known validation errors (e.g., submitting an invalid registration) and verifying the toast message is in the active UI language.

**Acceptance Scenarios**:

1. **Given** the UI is set to Spanish, **When** the API returns a validation error like "Password must contain an uppercase letter", **Then** the toast MUST display the Spanish equivalent.
2. **Given** the UI is set to Spanish, **When** a generic server error occurs, **Then** the toast MUST show a friendly, translated message like "Error de conexión con el servidor".

---

### User Story 3 - Enhanced Toast Typography (Priority: P2)

As a user, I want the notification toasts to have professional and clear typography that matches the "Premium" aesthetic of the application, ensuring alerts are readable and visually pleasing.

**Why this priority**: UX/UI polish that enhances the "Premium" feel requested in the constitution.

**Independent Test**: Triggering any toast and verifying the font family, weight, and readability against design standards.

**Acceptance Scenarios**:

1. **Given** a notification is triggered, **When** the toast appears, **Then** it MUST use the **Inter** font family for a professional and technical look.
2. **Given** a toast contains a multi-line error description, **When** it is displayed, **Then** the line height and font weight MUST be optimized for readability in dark mode using the Inter font scale.

---

### Edge Cases

- **Missing Translation**: If a translation key is missing for the active language, the system MUST fallback gracefully to Spanish or show the key/default text instead of crashing.
- **RTL Support**: While not explicitly requested, the architecture SHOULD be capable of supporting Right-to-Left languages in the future.
- **API Error Mapping**: If the API returns a new error message that isn't in our translation dictionary, the system MUST show the original message or a generic translated fallback.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST implement a translation hook (e.g., `useTranslation`) to manage language state and text retrieval.
- **FR-002**: System MUST support persistent language selection (saved in localStorage or similar).
- **FR-003**: System MUST provide full translation bundles for Spanish (es) and English (en).
- **FR-004**: System MUST intercept API error responses and map English messages/codes to their translated equivalents before displaying them in toasts.
- **FR-005**: System MUST send the active language code in the `Accept-Language` header for all outgoing API requests.
- **FR-006**: Notification toasts MUST be styled with a premium font family and improved typographic scale.

### Key Entities *(include if feature involves data)*

- **Translation Dictionary**: A JSON-based structure containing key-value pairs for each supported language.
- **Error Map**: A specialized dictionary mapping API error messages/codes to user-friendly translation keys.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of hardcoded UI strings are replaced with translation keys.
- **SC-002**: Primary auth validation errors (invalid email, weak password, user exists) are 100% translated to Spanish when active.
- **SC-003**: The toast component uses the **Inter** font with a minimum accessibility rating for contrast and readability.
- **SC-004**: Language switching happens instantly without requiring a full page reload.

## Assumptions

- [The `i18next` and `react-i18next` libraries will be used for implementation.]
- [The default language for the entire application is Spanish (es).]
- [The API error structure remains consistent (status, message, errors array).]
- [A premium font like 'Inter' or 'Outfit' is available via Google Fonts or local assets.]
