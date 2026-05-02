# Quickstart: Fix Category Creation Validation

## Setup

1.  Ensure you are on the feature branch:
    ```bash
    git checkout 010-fix-category-creation-validation
    ```
2.  Install dependencies:
    ```bash
    pnpm install
    ```

## Development

1.  Start the backend (API):
    ```bash
    cd apps/api
    pnpm run dev
    ```
2.  Start the frontend (Web):
    ```bash
    cd apps/web
    pnpm run dev
    ```

## Verification

1.  Open [http://localhost:3000](http://localhost:3000) (or the frontend port).
2.  Navigate to "Categorías".
3.  Click "Añadir Categoría".
4.  Fill in the form and click "Guardar".
5.  Check the browser console and network tab to verify the 201 Created response.
