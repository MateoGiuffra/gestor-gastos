# Feature Specification: Register Expense/Income

**Feature Branch**: `011-transaction-registration`  
**Created**: 2026-05-02  
**Status**: Draft  
**Input**: Funcionalidad de registrar un gasto o ingreso con modal de dos pestañas, form con monto, categoria, fecha, etiquetas y comentario.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Register a new Expense (Priority: P1)

As a user, I want to quickly register an expense from the dashboard so I can keep track of my spending as it happens.

**Why this priority**: Core functionality of the application. Without registering transactions, the app has no value.

**Independent Test**: Can be tested by clicking the FAB, filling the expense form, and verifying the transaction appears in the database and dashboard.

**Acceptance Scenarios**:

1. **Given** the user is on the Dashboard, **When** they click the FAB, **Then** a modal with "Expense" and "Income" tabs should open.
2. **Given** the Expense tab is active, **When** the user enters an amount, selects a category, a date, and clicks "Save", **Then** the expense should be registered and the modal closed.

---

### User Story 2 - Register a new Income (Priority: P1)

As a user, I want to register my earnings so I can see my total balance and cash flow.

**Why this priority**: Essential for balance calculation.

**Independent Test**: Similar to User Story 1 but using the "Income" tab.

**Acceptance Scenarios**:

1. **Given** the modal is open, **When** the user selects the "Income" tab, **Then** the form should adapt to show income-related categories.
2. **Given** the user fills the income form and clicks "Save", **Then** the income should be registered.

---

### User Story 3 - Flexible Date Selection (Priority: P2)

As a user, I want to easily select the date of a transaction, either by quick actions or a calendar, so I don't have to manually type dates.

**Why this priority**: Improves UX significantly by reducing friction for common scenarios (registering today's or yesterday's expenses).

**Independent Test**: Verify that clicking "Today", "Yesterday", or selecting a date from the calendar correctly sets the transaction date.

**Acceptance Scenarios**:

1. **Given** the form is open, **When** the user clicks "Yesterday", **Then** the date field should update to yesterday's date.
2. **Given** the user needs to register an older expense, **When** they use the calendar picker, **Then** they should be able to select any past date.

---

### User Story 4 - Tagging Transactions (Priority: P2)

As a user, I want to add tags to my transactions so I can group them by project, trip, or custom criteria.

**Why this priority**: Important for advanced filtering and reporting.

**Independent Test**: Verify that tags can be selected and new tags can be created and attached to the transaction.

**Acceptance Scenarios**:

1. **Given** the form is open, **When** the user selects existing tags, **Then** those tags should be associated with the transaction.
2. **Given** the user wants a new tag, **When** they click "Add Tag" and enter a name, **Then** the new tag should be created and selected.

---

### Edge Cases

- **Zero or Negative Amount**: What happens if the user tries to save a transaction with $0? (Requirement: MUST be greater than 0).
- **Network Failure**: How does the system handle a save operation when offline? (Requirement: Show error toast).
- **Missing Category**: Can a transaction be saved without a category? (Requirement: Category is mandatory).
- **Long Comments**: What happens if the comment exceeds 2000 characters? (Requirement: Frontend validation + Backend truncation or error).
- **Extreme Amount**: What happens if the user enters a value above 999,999,999.99? (Requirement: Validation error "Monto demasiado elevado").

## Clarifications

### Session 2026-05-02

- Q: ¿Cómo debería presentarse el resto de las categorías al pulsar "Más"? → A: Abre una nueva vista o modal con la lista completa de categorías organizada.
- Q: ¿Cómo se visualizan y eliminan las etiquetas seleccionadas? → A: Se muestran como chips con un botón (X) para eliminarlas.
- Q: ¿Existe un límite máximo razonable para el monto? → A: 999.999.999,99 (para evitar errores de entrada).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST provide a Floating Action Button (FAB) on the main dashboard to trigger the registration flow.
- **FR-002**: The registration UI MUST be a modal with two tabs: "Expense" (Gasto) and "Income" (Ingreso).
- **FR-003**: Each form MUST include fields for: Amount (Decimal, max 999,999,999.99), Category (Selection), Date (Selection), Tags (Multi-selection), and Comment (String).
- **FR-004**: The Category selection MUST show a prioritized grid: Transporte, Salud, Alimentación, Ocio, Educación, Café, Casa, and a "More" button. Clicking "More" MUST open a dedicated view or modal with the full list of available categories.
- **FR-005**: The Date selection MUST include quick action buttons for: Today (default), Yesterday, and Last Registered Day (most recent transaction date).
- **FR-006**: The Date selection MUST include a calendar picker for custom date selection.
- **FR-007**: The Tags field MUST allow selecting existing tags and adding new ones. Selected tags MUST be displayed as chips with a delete (X) icon for quick removal.
- **FR-008**: The Comment field MUST support up to 2000 characters.
- **FR-009**: The system MUST persist the transaction to the database via a backend API.
- **FR-010**: The backend MUST expose an endpoint to retrieve the date of the "Last Registered Transaction" for the current user.

### Key Entities *(include if feature involves data)*

- **Transaction**: Represents a financial movement (amount, date, type, categoryId, accountId, description, metadata).
- **Category**: Represents a classification for transactions (name, type, icon, color, userId).
- **Tag**: Represents a custom label for transactions (name).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can register a common expense (today's date, existing category) in under 10 seconds.
- **SC-002**: 100% of registered transactions correctly reflect their type (Expense vs Income) in the user's balance.
- **SC-003**: The UI remains responsive while fetching categories and tags from the backend.

## Assumptions

- **Contextual Account**: Transactions will be linked to the "current" account context. By default, this is the user's "Main" account. If the user is viewing a specific account, that account will be pre-selected.
- **Language**: The UI will be in Spanish by default ("Gasto", "Ingreso", "Hoy", "Ayer", etc.) following the project's "Spanish First" policy.
- **Currency**: Transactions will use the account's default currency (ARS).
- **Tags**: Tags are shared globally in the database but the UI will prioritize showing those previously used by the user.
