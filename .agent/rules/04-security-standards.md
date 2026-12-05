# Rule 04: Security-by-Design Standards

## Authentication, Sessions & Access Control

1. **Passwords:** Hash exclusively with Argon2id (or scrypt) with unique per-user salts. Minimum 8 characters (12+ recommended); never log credentials.
2. **Sessions & Cookies:** Never store auth tokens in `localStorage` or `sessionStorage`. Use server-managed `HttpOnly`, `Secure`, `SameSite=Lax` cookies (`__Host-` prefix in production) with explicit expiration (`SESSION_TTL_SECONDS`).
3. **CSRF Protection:** Enforce CSRF tokens on all cookie-authenticated state-changing endpoints (`POST`, `PATCH`, `PUT`, `DELETE`).
4. **Authorization:** Enforce RBAC (`USER`, `ADMIN`) and verify resource ownership at the application/repository layer on every read and write. Fail closed.
5. **Rate Limiting & Headers:** Rate limit all API routes. Enforce strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, strict CORS (never `*` with credentials), and bind local test servers to `127.0.0.1` (never `0.0.0.0`).

## Data, Secrets & Frontend Safety

1. **Secrets:** NEVER hardcode secrets, API keys, or fallback secret literals in source code. Load strictly from environment variables via validated config.
2. **SQL Safety:** Use Drizzle ORM parameterized queries only—zero SQL string concatenation. Use a least-privilege PostgreSQL user in production.
3. **Frontend XSS Prevention:** Rely on React auto-escaping. Never use `dangerouslySetInnerHTML`, `innerHTML`, or native `alert()`/`confirm()`/`prompt()`.
4. **Logging:** Never log passwords, session tokens, CSRF tokens, or raw user PII objects.
