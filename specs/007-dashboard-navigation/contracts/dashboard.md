# Contract: Dashboard API

This document specifies the communication contract between the Frontend and the Backend for dashboard data.

## GET /api/dashboard/summary

Retrieves a summary of movements grouped by category for a specific type and time period.

### Authentication
- **Required**: Yes (Bearer Token / Supabase Auth).
- **Scope**: User can only see their own transactions.

### Query Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `type` | `EXPENSE` \| `INCOME` | Yes | The type of movements to summarize. |
| `period` | `DAY` \| `WEEK` \| `MONTH` \| `YEAR` \| `CUSTOM` | Yes | The temporal scale. |
| `startDate` | `ISO Date` | Optional | Required if `period=CUSTOM`. |
| `endDate` | `ISO Date` | Optional | Required if `period=CUSTOM`. |

### Success Response (200 OK)

```json
{
  "totalAmount": "150250.00",
  "currency": "ARS",
  "period": {
    "label": "Mayo 2026",
    "startDate": "2026-05-01T00:00:00.000Z",
    "endDate": "2026-05-31T23:59:59.999Z"
  },
  "categories": [
    {
      "id": "cat-123",
      "name": "Comida",
      "icon": "utensils",
      "amount": "45000.00",
      "percentage": 29.95,
      "count": 12
    },
    {
      "id": "cat-456",
      "name": "Transporte",
      "icon": "bus",
      "amount": "12000.00",
      "percentage": 7.99,
      "count": 25
    }
  ]
}
```

### Error Responses

- **400 Bad Request**: Invalid parameters (e.g., `startDate` > `endDate`).
- **401 Unauthorized**: Missing or invalid authentication token.
- **500 Internal Server Error**: Unexpected database or processing error.
