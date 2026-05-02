# Research: Frontend i18n and Toast Refinement

## Decision: i18next for Monorepo
**Rationale**: `i18next` is the industry standard for React applications. In a monorepo context, keeping translations in `apps/web/src/i18n/locales` is sufficient for now. If we share translations with other apps later, we can move them to a workspace package.
**Alternatives considered**: `react-intl` (rejected due to more complex API and less flexibility with dynamic keys).

## Decision: Axios Interceptor for Accept-Language
**Rationale**: By using `i18next.language`, we can dynamically set the `Accept-Language` header in an Axios request interceptor. This ensures the backend always knows the user's current locale.
**Implementation**:
```typescript
api.interceptors.request.use((config) => {
  config.headers['Accept-Language'] = i18next.language;
  return config;
});
```

## Decision: Inter Font for Premium Dark Mode
**Rationale**: Inter is specifically designed for computer screens and has excellent readability at small sizes (like toasts). Using the variable font version allows for fine-tuning weights.
**Alternatives considered**: 'Outfit' (rejected per user preference for 'Inter').

## Decision: Error Mapping Strategy
**Rationale**: Instead of a simple `if/else`, we will use a `record` or `map` in the `es.json` / `en.json` files under an `errors` namespace. This allows for clean lookup: `t(`errors.${apiMessage}`)`.
