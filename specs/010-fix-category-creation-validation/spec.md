# Feature Specification: Fix Category Creation Validation

**Feature Branch**: `010-fix-category-creation-validation`  
**Created**: 2026-05-02  
**Status**: Draft  
**Input**: User description: "averiguar por que no anda el endpoint de crear una categoria: Empezar desde el front hasta la impl del backend"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create Category Success (Priority: P1)

As a user, I want to create a new category from the frontend so I can organize my expenses and income.

**Why this priority**: Core functionality of the application. Without category creation, users cannot effectively manage their finances.

**Independent Test**: Can be fully tested by opening the "Create Category" modal, filling in the details, and clicking "Save". The category should appear in the list.

**Acceptance Scenarios**:

1. **Given** the user is in the Categories page, **When** they fill the "Create Category" form with valid name, type, icon, and color, and click "Save", **Then** the category is created successfully and a success toast is shown.
2. **Given** the user is in the Categories page, **When** they fill the "Create Category" form and click "Save", **Then** the backend should correctly validate the request body even when it's wrapped in the standard `validateRequest` middleware structure.

---

### User Story 2 - Validation Error Handling (Priority: P2)

As a user, I want to see clear validation errors if I forget to fill in required fields.

**Why this priority**: Improves user experience by providing feedback on what went wrong.

**Independent Test**: Can be tested by trying to submit the form with empty fields and verifying that error messages are shown (either frontend or backend returned).

**Acceptance Scenarios**:

1. **Given** the user is in the "Create Category" modal, **When** they submit an empty form, **Then** frontend validation should prevent the request and show a toast.
2. **Given** a direct API call with missing fields, **When** the request is sent, **Then** the backend should return a structured 400 error with "VALIDATION_ERROR" code and specific field errors.

---

### Edge Cases

- **Invalid color format**: The backend should reject colors that don't match the hex regex.
- **Duplicate category name**: (Optional/Assumption) The system should handle potential name conflicts if applicable.
- **Malformed request body**: The system should handle requests where the `body` property is missing or not an object.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Backend MUST validate category creation requests using a consistent schema structure compatible with `validateRequest` middleware.
- **FR-002**: Backend MUST require `name` (min 1 char) and `type` ("EXPENSE" or "INCOME") for category creation.
- **FR-003**: Backend MUST allow optional `icon` and `color` fields.
- **FR-004**: Backend MUST return a standardized error response when validation fails, including field-level error messages.
- **FR-005**: Frontend MUST send all required category data in the request body.

### Key Entities *(include if feature involves data)*

- **Category**: Represents a classification for transactions.
  - `name`: string (required, 1-50 chars)
  - `type`: "EXPENSE" | "INCOME" (required)
  - `icon`: string (optional, SVG path or Lucide icon name)
  - `color`: string (optional, hex format)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Categories can be created successfully from the UI without receiving a 400 Bad Request error when valid data is provided.
- **SC-002**: Backend validation error path matches the provided request structure (e.g., `name` instead of `body.name` or vice versa, depending on final implementation choice, but it must be consistent).
- **SC-003**: 100% of category creation requests with valid data result in a 201 Created status.

## Assumptions

- The project uses a standard `validateRequest` middleware that expects schemas to be wrapped in a `body` object.
- The frontend `categoryService` is sending the data correctly as a flat object in the request body.
- The existing `CreateCategorySchema` in `CategoryValidation.ts` is missing the `body` wrapper required by the middleware.
