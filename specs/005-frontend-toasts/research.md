# Research: Frontend Toast Notifications

## Decision: Toast Library Selection
**Decision**: Use `sonner` for toast notifications.
**Rationale**: 
- High performance and very lightweight.
- Beautiful, modern aesthetic (stacked by default) which matches the "Premium Dark Mode" goal.
- Supports rich content, customizable durations, and built-in themes.
- Excellent developer experience (imperative API `toast.success()`).
**Alternatives considered**: 
- `react-hot-toast`: Good, but `sonner` has a more modern stacking behavior.
- Custom implementation: Rejected to avoid boilerplate for animations, accessibility (ARIA), and windowing logic.

## Decision: Global Trigger Pattern
**Decision**: Imperative API from `sonner` + Axios interceptor.
**Rationale**:
- `sonner` provides a `toast` object that can be imported anywhere (services, contexts, components) to trigger notifications without needing a custom context or event bus.
- An Axios interceptor in `services/api.ts` will catch all non-2xx responses and trigger an error toast automatically.
- Success messages will be triggered explicitly in components/services where meaningful.
**Alternatives considered**:
- `NotificationContext`: Possible, but adds overhead for prop drilling or `useContext` calls when a simple import is sufficient for toasts.

## Decision: Visual Style Alignment
**Decision**: Custom CSS overrides for `sonner` to match the Constitution's colors.
**Rationale**:
- Background: `#0a0f0a` (Emerald dark).
- Success border/accent: `#10b981` (Emerald 500).
- Error border/accent: `#f87171` (Red 400).
- Font: Inter.
