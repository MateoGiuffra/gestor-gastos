# Data Model: Category Validation

## Entity: Category

| Field | Type | Validation | Description |
|-------|------|------------|-------------|
| name | string | min(1), max(50) | Display name of the category |
| type | enum | "EXPENSE", "INCOME" | Category type |
| icon | string | optional | SVG path or Lucide icon identifier |
| color | string | optional, hex regex | Hexadecimal color code |

## Validation Schemas

### CreateCategorySchema
Wraps the body fields for use with `validateRequest` middleware.

```typescript
{
  body: {
    name: string,
    type: "EXPENSE" | "INCOME",
    icon?: string,
    color?: string
  }
}
```

### UpdateCategorySchema
Same as `CreateCategorySchema` but all body fields are optional.

```typescript
{
  body: {
    name?: string,
    type?: "EXPENSE" | "INCOME",
    icon?: string,
    color?: string
  }
}
```
