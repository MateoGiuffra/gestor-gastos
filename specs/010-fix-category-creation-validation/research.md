# Research: Category Creation Validation Fix

## Root Cause Analysis

The `POST /api/categories` endpoint returns a `400 Bad Request` with `VALIDATION_ERROR` because the `validateRequest` middleware expects a Zod schema that encompasses the entire request object `{ body, query, params }`, but the `CreateCategorySchema` only defines the fields expected in the body.

### Middleware Implementation (`validateRequest.ts`):
```typescript
await schema.parseAsync({
  body: req.body,
  query: req.query,
  params: req.params,
});
```

### Current Category Schema (`CategoryValidation.ts`):
```typescript
export const CreateCategorySchema = z.object({
  name: z.string().min(1, "Name is required").max(50),
  type: z.enum(["EXPENSE", "INCOME"]),
  // ...
});
```

When the middleware runs, it passes an object with a `body` key to the schema. Since the schema expects `name` and `type` at the root, it fails.

## Decision: Align with Auth Validators Pattern

The `authValidators.ts` correctly follows the middleware's expectation by wrapping fields in a `body` object:

```typescript
export const registerSchema = z.object({
  body: z.object({
    email: z.string().email(),
    // ...
  }),
});
```

### Rationale:
- **Consistency**: Matches existing working validators in the project.
- **Compatibility**: Directly solves the issue with `validateRequest` middleware without changing the middleware itself (which would affect other working endpoints).

## Proposed Changes

1.  **Refactor `CategoryValidation.ts`**:
    *   Create a `CategoryBodySchema` for the fields.
    *   Update `CreateCategorySchema` and `UpdateCategorySchema` to wrap `CategoryBodySchema` in a `body` key.
    *   Ensure `CreateCategoryInput` and `UpdateCategoryInput` still refer to the inner fields to maintain compatibility with `CategoryService` and `CategoryController`.

## Alternatives Considered

1.  **Modify `validateRequest` to validate `req.body` directly**:
    *   *Rejected*: This would break existing validators (like `authValidators.ts`) that expect the `{ body, query, params }` structure.
2.  **Manually validate in the Controller**:
    *   *Rejected*: Violates the principle of centralized validation and bypasses the established middleware pattern.
