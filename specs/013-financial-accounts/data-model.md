# Data Model: Financial Accounts

**Feature**: 013-financial-accounts

## Prisma Schema Updates

### New Entity: `Account`

```prisma
model Account {
  id           String        @id @default(uuid())
  name         String
  isMain       Boolean       @default(false)
  userId       String
  user         User          @relation(fields: [userId], references: [id], onDelete: Cascade)
  transactions Transaction[]
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  @@map("accounts")
}
```

### Modified Entity: `Transaction`

We need to add a relation to `Account`.

```prisma
model Transaction {
  // existing fields...
  accountId    String
  account      Account  @relation(fields: [accountId], references: [id], onDelete: Cascade)
  // ...
}
```

### Modified Entity: `User`

```prisma
model User {
  // existing fields...
  accounts     Account[]
  // ...
}
```

## Validation Rules (Zod)

### AccountCreationSchema
- `name`: string, min 1, max 50 characters.
- `initialBalance`: number, optional, defaults to 0. (Used only during creation to generate the initial transaction).

## Business Rules & State Transitions

1. **User Creation Hook**: When a `User` is created, the system must automatically create an `Account` with `name: "Principal"` (or similar localized string) and `isMain: true`.
2. **Account Deletion**:
   - `isMain` accounts cannot be deleted.
   - If an account is deleted, the Prisma schema `onDelete: Cascade` handles the deletion of associated transactions.
   - A user must have at least one account. If they attempt to delete their last account, it should throw an `AppException`.
3. **Transaction Registration**:
   - Every transaction must be linked to an `accountId`.
   - If `initialBalance` is provided during account creation, the service creates a transaction of type `INCOME` (if > 0) or `EXPENSE` (if < 0) linked to this new account.
