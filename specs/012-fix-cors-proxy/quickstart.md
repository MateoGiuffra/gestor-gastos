# Quickstart: Fix CORS and Proxy Connection

This feature addresses the issue where the frontend was unable to connect to the backend due to IPv6/IPv4 address clashing on `localhost:3001`.

## Local Development Setup

1. **Stop all current dev servers**:
   - Ensure no ghost processes are listening on 3000 or 3001.
   - Use `taskkill /F /IM node.exe` if necessary (caution!).

2. **Verify Configuration**:
   - `apps/web/vite.config.ts` should point to `http://127.0.0.1:3001`.
   - `apps/api/src/index.ts` should allow `http://127.0.0.1:3000`.

3. **Run the monorepo**:
   ```bash
   pnpm dev
   ```

4. **Access the app**:
   - Open `http://127.0.0.1:3000` for best results.
