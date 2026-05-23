# Research: CORS and Proxy Connection Issues

## Findings

### 1. Port Collision and IPv6 Ambiguity
- **Observation**: `localhost` resolves to `::1` (IPv6) on this machine.
- **Port 3001**: There are two different processes listening on port 3001:
  - PID 21592 on `0.0.0.0:3001` (IPv4). This is likely the Express backend.
  - PID 19344 on `[::1]:3001` (IPv6). This was verified to return the frontend's `index.html`.
- **Port 3000**: PID 21912 is listening on `[::1]:3000`.
- **Conclusion**: When Vite proxies to `http://localhost:3001`, it resolves to `::1:3001` and hits another frontend instance (or a ghost process) instead of the backend on `127.0.0.1:3001`.

### 2. CORS Configuration
- **Observation**: Backend CORS only allows `http://localhost:3000` and `http://localhost:5173`.
- **Conclusion**: If the browser uses `127.0.0.1` or another alias, requests will be blocked even if the proxy is bypassed.

## Decision
- Use `127.0.0.1` explicitly for all local communication to bypass IPv6 resolution issues.
- Update CORS to be more permissive during development (allowing `127.0.0.1`).
- Force Vite to stay on port 3000 to prevent clashing with the backend if 3000 is occupied (or notify user).

## Alternatives Considered
- **Using a custom local domain**: Overkill for this stage.
- **Disabling IPv6**: System-wide change, not recommended.
- **Using `0.0.0.0` in Vite**: Might fix external access but not the proxy resolution to backend.
