# API Contracts: Assets

## 1. List Available Icons
Returns the full catalog of allowed icons for the gallery.

- **URL**: `/api/assets/icons`
- **Method**: `GET`
- **Auth Required**: No (or Yes, if public assets should be protected)
- **Success Response**:
    - **Code**: 200 OK
    - **Content**:
      ```json
      {
        "icons": [
          {
            "name": "coffee",
            "category": "comida y bebida",
            "tags": ["cafe", "desayuno", "bebida"]
          },
          {
            "name": "bus",
            "category": "transporte",
            "tags": ["colectivo", "viaje"]
          }
        ]
      }
      ```
