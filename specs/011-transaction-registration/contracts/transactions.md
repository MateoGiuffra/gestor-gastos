# API Contracts: Transactions

## Endpoints

### 1. Create Transaction
`POST /api/transactions`

**Request Body**:
```json
{
  "accountId": "uuid",
  "categoryId": "uuid",
  "amount": 1500.50,
  "date": "2026-05-02T00:00:00Z",
  "description": "Lunch at work",
  "tags": ["food", "office"]
}
```

**Response**: `201 Created`

---

### 2. Get User Tags
`GET /api/tags/my-tags`

Returns a list of tags previously used by the current user.

**Response**: `200 OK`
```json
{
  "tags": [
    { "id": "uuid", "name": "food" },
    { "id": "uuid", "name": "work" }
  ]
}
```

---

### 3. Get Latest Transaction Date
`GET /api/transactions/latest-date`

Returns the date of the most recent transaction for the current user.

**Response**: `200 OK`
```json
{
  "date": "2026-05-01T14:30:00Z"
}
```
