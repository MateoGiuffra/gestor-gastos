# API Contract: Financial Accounts

## Base URL
`/api/v1/accounts`

## Endpoints

### 1. List Accounts
- **Method**: `GET`
- **Path**: `/`
- **Auth Required**: Yes
- **Response**: `200 OK`
  ```json
  [
    {
      "id": "uuid",
      "name": "Cash",
      "type": "CASH",
      "balance": "1500.50",
      "currency": "ARS"
    }
  ]
  ```

### 2. Create Account
- **Method**: `POST`
- **Path**: `/`
- **Auth Required**: Yes
- **Request Body**:
  ```json
  {
    "name": "string",
    "type": "CASH | BANK | WALLET",
    "initialBalance": "decimal string"
  }
  ```
- **Response**: `201 Created`

### 3. Get Account Details
- **Method**: `GET`
- **Path**: `/:id`
- **Auth Required**: Yes
- **Response**: `200 OK`
