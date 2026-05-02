# API Contracts: Categories

## 1. List Custom Categories
Returns user-specific categories from the database.

- **URL**: `/api/categories`
- **Method**: `GET`
- **Auth Required**: Yes
- **Success Response**:
    - **Code**: 200 OK
    - **Content**:
      ```json
      [
        {
          "id": "uuid",
          "name": "Gimnasio",
          "type": "EXPENSE",
          "icon": "dumbbell",
          "color": "#ef4444"
        }
      ]
      ```

## 2. Create Category
Creates a new custom category.

- **URL**: `/api/categories`
- **Method**: `POST`
- **Auth Required**: Yes
- **Request Body**:
    ```json
    {
      "name": "Crossfit",
      "type": "EXPENSE",
      "icon": "dumbbell",
      "color": "#ef4444"
    }
    ```
- **Success Response**:
    - **Code**: 201 Created
- **Error Responses**:
    - **400 Bad Request**: Validation failed (Zod) or Icon not allowed.
    - **409 Conflict**: Category with this name and type already exists for the user.
