# Data Model: i18n Translation Structure

## Translation Bundles (`es.json`, `en.json`)

The translation files follow a nested JSON structure for namespace organization.

### Schema (conceptual)

```json
{
  "auth": {
    "login": {
      "title": "string",
      "email": "string",
      "password": "string",
      "submit": "string"
    },
    "register": {
      "title": "string",
      "submit": "string"
    }
  },
  "common": {
    "loading": "string",
    "logout": "string"
  },
  "errors": {
    "VALIDATION_ERROR": "string",
    "SERVER_ERROR": "string",
    "mapping": {
      "Password must contain an uppercase letter": "string",
      "User already exists": "string"
    }
  }
}
```

## Error Mapping Logic

The error mapping strategy involves:
1. Extracting the `message` from the API response.
2. Checking if `errors.mapping[message]` exists in the dictionary.
3. Falling back to the original message or a generic error if no mapping is found.
