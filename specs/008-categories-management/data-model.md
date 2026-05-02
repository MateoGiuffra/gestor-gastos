# Data Model: Categories Management

## Entities

### Category
Represents a classification for financial transactions. Can be system-defined (SEED) or user-defined (CUSTOM).

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key. |
| `name` | String | Display name of the category. |
| `type` | Enum | `INCOME` or `EXPENSE`. |
| `icon` | String | Reference to a Lucide icon name (e.g., "coffee"). |
| `color` | String | Hex color code (e.g., "#10b981"). |
| `userId` | UUID? | Owner of the category. NULL for system categories. |
| `createdAt` | DateTime | Audit field. |
| `updatedAt` | DateTime | Audit field. |

**Constraints**:
- `@@unique([name, type, userId])`: A user cannot have two categories with the same name and type. System categories (userId = null) are also unique by name and type.

### IconAsset (Virtual)
Represents the available icons for selection. This is a read-only entity served by the API from a static registry.

| Field | Type | Description |
|-------|------|-------------|
| `name` | String | Unique identifier (Lucide icon name). |
| `category` | String | Group name (e.g., "comida", "transporte"). |
| `tags` | String[] | Searchable keywords. |

---

## Prisma Schema Updates

```prisma
enum CategoryType {
  INCOME
  EXPENSE
}

model Category {
  id           String        @id @default(uuid())
  name         String
  type         CategoryType
  icon         String?       // Reference to icon name
  color        String?       // Hex code
  userId       String?       @map("user_id")
  user         User?         @relation(fields: [userId], references: [id])
  transactions Transaction[]
  createdAt    DateTime      @default(now()) @map("created_at")
  updatedAt    DateTime      @updatedAt @map("updated_at")

  @@unique([name, type, userId])
  @@map("categories")
}

// Update Transaction to Category relation if needed (already exists)
```
