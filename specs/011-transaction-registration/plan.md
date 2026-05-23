# Implementation Plan: Register Expense/Income

**Branch**: `011-transaction-registration` | **Date**: 2026-05-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification for manual transaction registration via FAB/Modal (Refined via Clarification).

## Summary
Implement a high-performance registration flow for Expenses and Incomes. Refined design includes a "More" category modal, tag chips with (X) deletion, and a 1B amount limit for improved data integrity.

## Technical Context
- **Language/Version**: TypeScript 5.x / Node.js 18+
- **Primary Dependencies**: Express, Prisma, Zod, Lucide-React, i18next, date-fns.
- **Storage**: PostgreSQL via Prisma.

## Constitution Check
- **Clean Architecture**: Use `TransactionService`. ✅
- **Spanish First**: i18n for labels like "Monto demasiado elevado". ✅
- **Validation**: Zod schema for `CreateTransactionDTO` with `max(999999999.99)`. ✅

## Project Structure (Refined)
Same as initial plan but adding specific UI components for the new modals.

## Implementation Phases

### Phase 1: Backend Infrastructure
- [ ] Implement `TransactionRepository` and `PrismaTransactionRepository`.
- [ ] Implement `TransactionService` (`createTransaction`, `getLatestDate`).
- [ ] Implement `TransactionController` and `TagController`.
- [ ] Register routes.

### Phase 2: Frontend UI & Integration
- [ ] Implement `TransactionModal` (Main Entry).
- [ ] Implement `CategorySelectionModal` (The "More" view).
- [ ] Create `TagChips` component with delete (X) functionality.
- [ ] Implement `AmountInput` with max value validation.
- [ ] Integrate components in `TransactionForm`.

### Phase 3: Validation & Polish
- [ ] Add i18n translations.
- [ ] Ensure smooth modal-to-modal transitions.
