# Feature Specification: Financial Accounts

**Feature Branch**: `013-financial-accounts`
**Created**: 2026-05-02
**Status**: Draft
**Input**: User description: "vamos a crear la feature e2e de cuentas financieras. Un usuario al crearse una user account se le crea automaticamente una cuenta financiera main para que ya pueda ir ingresando y registrando sus gastos e ingresos. Debe tener la posibilidad de agregar mas cuentas y de borrarlas si quiere. Al seleccionar una cuenta, todo lo que ve es relacionado a esa cuenta en particular. Todos los gastos son registrado a la cuenta seleccionada. Lo mismo para ingresos. Por el momento la pagina funcionaria asi, ves tu cuenta main, si queres podes agregar mas, borrarlas etc, y cuando seleccionas una (por defecto siempre la main) todo gira alrededor de esa cuenta. Para seleccionar una cuenta debes implementar la page que esta en /accounts."

## Clarifications

### Session 2026-05-02
- Q: Saldo Inicial de Cuentas Nuevas → A: El usuario especifica un saldo inicial y se crea una transacción automática de ajuste.
- Q: Persistencia de la Cuenta Activa → A: Local Storage (se recuerda en el navegador/dispositivo actual).
- Q: Manejo de Múltiples Monedas (Multicurrency) → A: Moneda Única Global (todas las cuentas y transacciones asumen la misma moneda).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Default Main Account Creation (Priority: P1)

When a new user signs up, the system automatically creates a default financial account named "Main" (or similar) so they can immediately start recording expenses and incomes without manual setup.

**Why this priority**: It is the foundation for all financial tracking. Without an account, users cannot log transactions.

**Independent Test**: Can be tested by creating a new user and verifying that a default account is automatically provisioned and associated with them.

**Acceptance Scenarios**:

1. **Given** a new user registration, **When** the account is successfully created, **Then** the system automatically generates a default financial account linked to the user.
2. **Given** a newly registered user logs in, **When** they view their dashboard, **Then** the default account is automatically selected and active.

---

### User Story 2 - Account Selection and Context Switching (Priority: P1)

Users can select a specific account to view its balance, expenses, and incomes. All subsequent actions (like adding a transaction) default to the currently selected account.

**Why this priority**: The app must isolate data per account to provide accurate financial tracking per source.

**Independent Test**: Can be tested by selecting an account and verifying that only transactions belonging to that account are displayed.

**Acceptance Scenarios**:

1. **Given** a user with multiple accounts, **When** they select a different account from the `/accounts` page, **Then** the application context switches to that account, updating the dashboard and transaction lists to only show data for the selected account.
2. **Given** a specific account is selected, **When** the user adds a new expense, **Then** the expense is automatically associated with the selected account.

---

### User Story 3 - Account Management (Add/Delete) (Priority: P2)

Users can add new financial accounts (e.g., "Cash", "Bank", "Savings") to organize their money, and delete accounts they no longer use.

**Why this priority**: Users need flexibility to track multiple sources of funds.

**Independent Test**: Can be tested by navigating to the accounts management page and successfully creating and deleting a secondary account.

**Acceptance Scenarios**:

1. **Given** the user is on the accounts page, **When** they add a new account with a valid name, **Then** the account is created and appears in their list of accounts.
2. **Given** the user has multiple accounts, **When** they delete a non-default account, **Then** the account is removed from their list.

### Edge Cases

- What happens when a user attempts to delete their *only* account or their "main" default account? (Assume it is prevented).
- What happens to the transactions linked to an account when that account is deleted? (They are deleted in cascade).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST automatically create a default financial account for every new user upon registration.
- **FR-002**: System MUST allow users to view a list of all their financial accounts on the `/accounts` page.
- **FR-003**: System MUST allow users to select an "active" account from the `/accounts` page.
- **FR-004**: System MUST filter all dashboard views, transactions, and reports to only show data associated with the currently active account.
- **FR-005**: System MUST automatically associate new transactions (expenses/incomes) with the currently active account.
- **FR-006**: System MUST allow users to create additional financial accounts.
- **FR-007**: System MUST allow users to delete their financial accounts.
- **FR-008**: System MUST prevent the deletion of a user's primary/default account or their last remaining account.
- **FR-009**: System MUST delete all associated transactions in cascade when an account is deleted.
- **FR-010**: System MUST allow users to specify an initial balance when creating an account and automatically generate an adjustment transaction to reflect this balance.

### Key Entities

- **User**: The owner of the accounts.
- **Financial Account**: Represents a source of funds (e.g., wallet, bank account). Contains balance and details.
- **Transaction**: An income or expense record. Must belong to one specific Financial Account.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of new users have a default account ready immediately after registration without manual intervention.
- **SC-002**: Users can switch between accounts in under 1 second.
- **SC-003**: Transactions added are correctly linked to the active account 100% of the time, with zero cross-account data leaks.

## Assumptions

- We assume a relational database model where `Transaction` belongs to `Account`, and `Account` belongs to `User`.
- We assume the UI for selecting an account will be implemented on the `/accounts` page as requested.
- The active account selection is persisted via Local Storage (browser-specific), meaning users can have different active accounts on different devices. If no account is found in Local Storage, the system defaults to the "Main" account.
- The application uses a single global currency. Accounts and transactions do not store explicit currency types, and no currency conversions are performed.
