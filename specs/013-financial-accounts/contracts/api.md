# API Contracts: Financial Accounts

**Feature**: 013-financial-accounts

## `GET /api/accounts`
Retrieves a list of accounts for the authenticated user.

**Response (200 OK)**
```json
{
  "status": "success",
  "data": [
    {
      "id": "uuid",
      "name": "Principal",
      "isMain": true,
      "balance": 1500.50, // Calculated balance from transactions
      "createdAt": "2026-05-02T12:00:00Z"
    }
  ]
}
```

## `POST /api/accounts`
Creates a new financial account.

**Request Body**
```json
{
  "name": "Banco",
  "initialBalance": 1000 // Optional
}
```

**Response (201 Created)**
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "name": "Banco",
    "isMain": false,
    "createdAt": "2026-05-02T12:05:00Z"
  }
}
```

## `DELETE /api/accounts/:id`
Deletes a financial account (and cascades transactions).

**Response (200 OK)**
```json
{
  "status": "success",
  "message": "Account deleted successfully"
}
```

## Modifications to `POST /api/transactions`
When registering a new transaction, `accountId` is now required.

**Request Body (Update)**
```json
{
  "amount": 500,
  "type": "EXPENSE",
  "categoryId": "uuid",
  "accountId": "uuid", // NEW REQUIRED FIELD
  "date": "2026-05-02T12:00:00Z",
  "description": "Supermercado"
}
```
