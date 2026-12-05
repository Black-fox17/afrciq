# Rule 03: Throughput Optimization & Event-Typed Services

## Request Path Discipline

1. **Thin Controllers:** Controllers in `presentation/` MUST only parse/validate input, invoke one application Command or Query, and map `Result<T, E>` to an HTTP response.
2. **CQRS-Lite Separation:**
   - **Commands** (writes) validate invariants, execute atomic PostgreSQL transactions, publish typed domain events, and return immediately.
   - **Queries** (reads) bypass heavy domain hydration and run indexed, projection-specific SQL queries.
3. **Event-Typed Decoupling:**
   - Every new domain event MUST be added to `DomainEventMap` in `packages/contracts/src/events.ts`.
   - Non-critical side effects (funnel analytics, engagement telemetry, cache invalidation/pre-warming, future notifications) MUST run asynchronously in event subscribers—never blocking the HTTP response.
4. **Database Efficiency:**
   - Always use **cursor-based pagination** for lists (e.g., opportunities feed); never unbounded `SELECT *`.
   - Avoid N+1 queries; use explicit joins or batched `inArray` queries.
   - Use connection pooling (`pg.Pool`) configured via `DATABASE_POOL_MAX`.
5. **Pure Compute Engines:**
   - Algorithmic logic (such as the Rule-Based Career Clarity Engine) MUST be pure, deterministic, zero-IO TypeScript so it runs in sub-millisecond time and can be unit-tested exhaustively.
