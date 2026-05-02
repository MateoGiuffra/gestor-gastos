# Quickstart: Verifying Local Icon Loading

**Date**: 2026-05-02
**Feature**: Fix Icon Asset Source

This document provides a quick guide to test and verify that the icon asset loading mechanism has been successfully updated.

## Verification Steps

### 1. Run the Application

Start the web application in development mode.

```bash
# Navigate to the root of the monorepo
cd /path/to/gestor-gastos

# Install dependencies if you haven't already
pnpm install

# Start the web application
pnpm --filter web dev
```

### 2. Check for Network Requests

1.  Open the application in your web browser (e.g., `http://localhost:5173`).
2.  Open the browser's Developer Tools (usually by pressing `F12` or `Ctrl+Shift+I` / `Cmd+Option+I`).
3.  Navigate to the **Network** tab.
4.  Refresh the page to ensure you capture all initial network requests.
5.  In the filter box of the Network tab, type `/assets/icons`.

**Expected Result**:
- There should be **NO** network requests matching the filter. Specifically, you should not see a request to `http://<your-api-host>/assets/icons`.

### 3. Verify Icon Rendering

1.  Navigate through the application to pages or components that are known to use icons (e.g., category selection, navigation bar, buttons).
2.  Visually confirm that all icons are displayed correctly.

**Expected Result**:
- All icons render as they did before the change. There are no broken image placeholders or missing icons.

### 4. Inspect an Icon's Source

1.  Right-click on any icon displayed in the application.
2.  Select "Inspect" from the context menu to open the Elements/Inspector tab of the Developer Tools.
3.  Examine the `src` attribute of the `<img>` tag (or the relevant attribute for how the icon is rendered, e.g., `background-image`).

**Expected Result**:
- The `src` attribute should point to a locally served path, typically starting with `/assets/` and containing a hash, for example: `/assets/icon-name.a1b2c3d4.svg`. It should **not** be a data URL or a full URL to an external API.

By following these steps, you can confirm that the application is correctly loading icons from the local filesystem and no longer relies on the API endpoint.
