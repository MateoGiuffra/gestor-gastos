# Research: Modern Functional Auth Form

## Decisions

### Toggle Mechanism
- **Decision**: Use a single state variable `mode` ('login' | 'register') to conditionally render form fields and text.
- **Rationale**: Keeps the code simple and allows for easy transitions.
- **Alternatives considered**: Separate routes (`/login`, `/register`). Rejected because the user specifically requested a "modern form" and "toggling between modes without a full page reload" (FR-004).

### Form Handling & Validation
- **Decision**: Use native HTML5 validation combined with a custom `errors` state object.
- **Rationale**: Lightweight and provides enough control for the current requirements (FR-002).
- **Alternatives considered**: `react-hook-form` + `zod`. Rejected for this specific component to keep dependencies low for a single form, unless complexity grows.

### Visual Feedback
- **Decision**: Use a `loading` state to disable the submit button and show a spinner. Use Lucide icons for visual cues.
- **Rationale**: Meets requirement FR-003 and provides a premium feel.

## Best Practices

### Premium Dark Mode Aesthetic
- Use `bg-background` (very dark green/black) for the card background.
- Use `emerald-500` for income/success and `orange-500` for expense/errors.
- Add subtle glassmorphism (backdrop-blur) to the auth card.

### Performance
- Minimal re-renders by grouping form state or using `useReducer` if the number of fields grows.
- Ensure transitions between modes are smooth (using CSS transitions).
