# Quickstart: Working with i18n

## Adding New Translations

1.  Open `apps/web/src/i18n/locales/es.json`.
2.  Add your key under the appropriate namespace (e.g., `common`, `auth`).
3.  Add the same key with the English translation in `en.json`.
4.  Use it in your component:
    ```tsx
    const { t } = useTranslation();
    return <h1>{t('auth.login.title')}</h1>;
    ```

## Adding API Error Mappings

1.  Identify the exact English message returned by the API (e.g., from the `errors` array).
2.  Add it to the `errors.mapping` object in `es.json`:
    ```json
    "errors": {
      "mapping": {
        "Exact API Message": "Traducción amigable"
      }
    }
    ```

## Testing Language Switch

1.  Locate the language toggle in the Header.
2.  Switching should update the UI immediately and persist across reloads via `localStorage`.
