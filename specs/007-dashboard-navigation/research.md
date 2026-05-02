# Research: Dashboard and Navigation

This document outlines the technical decisions and best practices chosen for the Dashboard and Navigation feature.

## Decisions

### D1: Visualization Library - Recharts
- **Decision**: Use `recharts` for the Donut Chart.
- **Rationale**: Recharts is a composable, declarative charting library built specifically for React. It handles responsive layouts well and is easier to style with Tailwind than Chart.js.
- **Alternatives**: Chart.js (requires ref-based imperative interaction), Nivo (very powerful but larger bundle size).

### D2: Date Manipulation - date-fns
- **Decision**: Use `date-fns` for all date calculations on both frontend and backend.
- **Rationale**: It's lightweight, immutable, and provides easy helpers for 'startOfMonth', 'endOfWeek', etc., which are critical for the period selector.
- **Alternatives**: Moment.js (deprecated), Day.js (good alternative, but date-fns is preferred for its modularity).

### D3: Backend Aggregation Strategy - Prisma groupBy
- **Decision**: Use Prisma's `groupBy` feature to calculate sums per category.
- **Rationale**: Calculating totals on the database level is significantly faster than fetching all transactions and summing them in memory (Clean Architecture Lite Principle III).
- **Implementation**:
  ```typescript
  prisma.transaction.groupBy({
    by: ['categoryId'],
    where: {
      date: { gte: startDate, lte: endDate },
      category: { type: selectedType }
    },
    _sum: { amount: true }
  })
  ```

### D4: State Persistence - useLocalStorage Hook
- **Decision**: Implement a custom `useLocalStorage` hook to manage `activeType` and `activePeriod`.
- **Rationale**: Provides a seamless way to sync React state with the browser's LocalStorage, fulfilling requirement FR-007.

## Best Practices

### Paginated Summaries
While the number of categories is usually small (< 50), the backend should support a flat structure that can be paginated if needed. The response should include the total sum at the top level to avoid client-side accumulation errors.

### Premium UI Interactions
- **Skeletons**: Use `react-loading-skeleton` or simple Tailwind-based skeleton loaders for the Donut Chart and List rows during data fetching.
- **Transitions**: Use CSS transitions for the donut segments when filters change to provide a "premium" feel.
- **FAB**: The Floating Action Button should have a fixed position with a high z-index and subtle shadow/hover effects.

## Unknowns Resolved
- **Sorting**: Confirmed sorting by amount (descending) as the default.
- **Custom Range**: Confirmed a Modal with a Date Range Picker.
- **Empty States**: Confirmed showing $0.00 and a "No movements" message.
