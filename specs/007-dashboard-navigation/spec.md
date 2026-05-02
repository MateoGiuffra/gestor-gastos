# Feature Specification: Dashboard and Navigation

**Feature Branch**: `007-dashboard-navigation`  
**Created**: 2026-05-01  
**Status**: Draft  
**Input**: User description: "Especificar la funcionalidad de la Pantalla Principal (Dashboard) del Gestor de Gastos, centrándose en el sistema de navegación de doble nivel y el filtrado dinámico de datos. 1. Navegación de Doble Nivel: Nivel Superior (Tipo de Movimiento): Implementar dos pestañas principales: 'GASTOS' e 'INGRESOS'. Al cambiar entre ellas, se debe filtrar toda la información de la pantalla (totales, gráficos y listas). Nivel Secundario (Temporalidad): Debajo del nivel superior, incluir un selector de periodo con las opciones: 'Día', 'Semana', 'Mes', 'Año' y 'Período'. Este nivel controla el rango de fechas de las consultas a la base de datos. 2. Componentes Dinámicos de la Pantalla: Resumen Visual: Un gráfico circular (Donut Chart) central que muestre la distribución de los movimientos según el tipo y tiempo seleccionados. El centro del gráfico debe mostrar el monto total acumulado del periodo. Desglose por Categoría: Debajo del gráfico, renderizar una lista de categorías que hayan tenido movimientos. Cada fila debe mostrar: icono, nombre de categoría, porcentaje sobre el total y el monto absoluto. 3. Lógica de Interacción: Al hacer clic en una categoría de la lista, el sistema debe navegar a la pantalla de 'Transacciones' filtrando automáticamente por esa categoría y el periodo de tiempo activo. Implementar un botón flotante (FAB) inamovible para la creación rápida de nuevos registros. 4. Requerimientos Funcionales: Los datos deben cargarse de forma plana y paginada desde el backend (Express/Prisma) evitando la saturación de memoria. El estado de la navegación (ej: si el usuario estaba en 'Gastos' -> 'Año') debe persistir durante la sesión para evitar fricción al volver atrás."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Multi-level Dashboard Filtering (Priority: P1)

As a user, I want to switch between Expense/Income views and different time periods so that I can analyze my financial behavior across different scales.

**Why this priority**: This is the core functionality of the dashboard. Without the ability to filter and view data by type and time, the dashboard provides no specific insights.

**Independent Test**: Can be tested by selecting 'Expenses' and 'Month', then switching to 'Income' and 'Year', verifying that the chart, total, and list update correctly each time.

**Acceptance Scenarios**:

1. **Given** the dashboard is loaded, **When** I click on the 'INGRESOS' tab, **Then** the total amount, donut chart, and category list must update to show only income data.
2. **Given** I am viewing 'GASTOS', **When** I select 'Semana' as the period, **Then** the data must filter to include only movements from the current week.
3. **Given** I am in 'GASTOS' and 'Mes', **When** I navigate away and come back, **Then** the dashboard must still show 'GASTOS' and 'Mes' selected.

---

### User Story 2 - Visual Financial Summary (Priority: P1)

As a user, I want to see a donut chart and a category breakdown so that I can quickly identify where my money is going or coming from.

**Why this priority**: Visual representation is the primary value proposition of a dashboard. It allows for immediate pattern recognition without reading individual transactions.

**Independent Test**: Verify that the donut chart displays segments for categories with data, the center shows the correct sum, and the list below accurately reflects the segment values.

**Acceptance Scenarios**:

1. **Given** a period with data, **When** the chart renders, **Then** the center of the donut must display the total accumulated amount for that period.
2. **Given** the category list, **When** a category is displayed, **Then** it must show its icon, name, percentage of the total, and the absolute amount.

---

### User Story 3 - Contextual Drill-down (Priority: P2)

As a user, I want to click on a category (expense or income) to see its specific transactions so that I can investigate individual movements.

**Why this priority**: Connects the high-level summary to the detailed data. It's a key interaction for depth of analysis for both spending and earning patterns.

**Independent Test**: Click a category row in either 'GASTOS' or 'INGRESOS' view and verify the app navigates to the Transactions screen with the category, type, and time filters already applied.

**Acceptance Scenarios**:

1. **Given** I am viewing 'GASTOS' for the 'Año', **When** I click on the 'Comida' category, **Then** I must be redirected to the Transactions screen filtered by 'Comida', Type: 'Gasto', and the current year range.
2. **Given** I am viewing 'INGRESOS' for the 'Mes', **When** I click on the 'Sueldo' category, **Then** I must be redirected to the Transactions screen filtered by 'Sueldo', Type: 'Ingreso', and the current month range.

---

### User Story 4 - Quick Record Creation (Priority: P2)

As a user, I want a persistent way to add new records from the dashboard so that I can record movements as they happen.

**Why this priority**: Frictionless data entry is critical for the long-term utility of an expense manager.

**Independent Test**: Click the Floating Action Button (FAB) and verify it opens the creation form.

**Acceptance Scenarios**:

1. **Given** I am on the dashboard, **When** I click the FAB, **Then** the creation form for a new movement must open.

---

### Edge Cases

- **No data for period**: When a selected period has no transactions, the donut chart should show a placeholder/empty state (e.g., a gray ring) and the list should show a "No movements" message.
- **Loading state**: While data is being fetched from the backend (especially for large 'Year' queries), the dashboard must show appropriate skeletons or loading indicators.
- **Pagination**: When the number of categories exceeds the screen height, the list should be scrollable or handle pagination gracefully without blocking the rest of the UI.

## Clarifications

### Session 2026-05-01
- Q: Criterio de ordenación del desglose por categoría → A: Por monto (descendente).
- Q: Interacción para el rango de fechas personalizado ('Período') → A: Modal con selector de rango (Date Range Picker).
- Q: Alcance de la persistencia del estado de navegación → A: Entre sesiones (LocalStorage).
- Q: Comportamiento de drill-down para 'INGRESOS' → A: Sí, navegación simétrica a Transacciones con filtros aplicados.
- Q: Rango por defecto para la opción 'Período' → A: Mes actual completo (del día 1 al último día del mes).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a top-level toggle between 'GASTOS' and 'INGRESOS' movement types.
- **FR-002**: System MUST provide a secondary selector for temporal periods: 'Día', 'Semana', 'Mes', 'Año', and 'Período' (custom range via modal date range picker).
- **FR-003**: Dashboard MUST render a central Donut Chart representing the distribution of movements by category.
- **FR-004**: Donut Chart MUST display the total sum of the filtered movements in its center.
- **FR-005**: System MUST render a list of categories below the chart, sorted by amount (descending), each showing: icon, name, percentage of total, and amount.
- **FR-006**: Backend MUST implement paginated and flat data loading for dashboard summaries to optimize performance.
- **FR-007**: System MUST persist the user's selected movement type and period in LocalStorage to maintain state between sessions.
- **FR-008**: System MUST support symmetrical drill-down/navigation from both 'GASTOS' and 'INGRESOS' categories to the transaction list with active filters.
- **FR-009**: System MUST include a Floating Action Button (FAB) for record creation that remains visible on the dashboard.

### Key Entities *(include if feature involves data)*

- **Movement**: Represents a financial transaction. Attributes: amount, date, type (Income/Expense), category.
- **Category**: Represents a classification for movements. Attributes: name, icon, type.
- **NavigationState**: Represents the UI state. Attributes: activeType, activePeriod, customDateRange.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Data updates (chart, total, list) MUST occur within 500ms of a filter change (Type or Period).
- **SC-002**: Dashboard loading state MUST NOT block user interaction with navigation tabs.
- **SC-003**: Navigation from dashboard to transactions MUST carry over 100% of the active filters (Category, Time Range).
- **SC-004**: Total amount in the chart center MUST match the sum of all categories in the breakdown list.

## Assumptions

- **Existing Categories**: A set of categories with icons already exists in the system.
- **Mobile First**: The UI design (FAB, Donut Chart) assumes a mobile-friendly layout as a priority.
- **Authentication**: User is authenticated and the dashboard shows only their data.
- **Timezone**: Date calculations for 'Día', 'Semana', etc., are performed relative to the user's local timezone.
