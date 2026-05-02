# Feature Specification: Fix Icon Asset Source

**Feature Branch**: `[009-fix-icons-asset-source]`  
**Created**: 2026-05-02
**Status**: Draft  
**Input**: User description: "la ultima spec tiene un bug, todos los iconos los obtiene de la API pero debe obtenerlos de la carpeta /data/assets/icons. Arreglalo"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Load Icons Locally (Priority: P1)

As a user, I want the application to load icons from the local filesystem so that the application has fewer dependencies on the API and can load assets more efficiently.

**Why this priority**: This is a critical bug fix that corrects the intended behavior of asset loading and improves performance and reliability by reducing network requests.

**Independent Test**: The application can be run and all icons will be displayed correctly without the API being available. Inspecting the browser's network tab will show no requests to the `/assets/icons` endpoint.

**Acceptance Scenarios**:

1. **Given** the application is loaded, **When** a component that uses an icon is rendered, **Then** the icon is loaded from the `apps/web/data/assets/icons` directory.
2. **Given** the application is running, **When** inspecting the browser's network activity, **Then** there are no GET requests to the `/assets/icons` endpoint.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The `assetService` in the web application MUST be modified to retrieve the list of available icons by scanning the contents of the `apps/web/data/assets/icons` directory.
- **FR-002**: The web application MUST correctly construct the paths to the individual icon files and display them in the UI.
- **FR-003**: The existing API endpoint `/assets/icons` SHOULD be identified and marked for deprecation, as it is being replaced by local asset loading.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of icons displayed in the application are loaded from the local `apps/web/data/assets/icons` directory.
- **SC-002**: A 100% reduction in network requests to the `/assets/icons` endpoint from the web application.
- **SC-003**: The visual appearance of the application remains unchanged, with all icons rendering correctly.

## Assumptions

- The icons in the `apps/web/data/assets/icons` directory are organized in a way that the `assetService` can programmatically list them.
- The web server/bundler is configured to serve static assets from the `data/assets` directory.
