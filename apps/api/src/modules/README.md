# AFRCIQ API — DDD Bounded Contexts

Each folder in `apps/api/src/modules/` represents a single Domain-Driven Design bounded context following the strict 4-layer architecture defined in `.agent/rules/01-architecture-ddd.md`:

- `health/` — Reference DDD module (Phase 0)
- `auth/` — Authentication, sessions, RBAC (`USER` / `ADMIN`) (Phase 1)
- `clarity/` — Guided assessment & Rule-Based Career Clarity Engine (Phase 2)
- `profile/` — Structured Professional Profile & Personalized Dashboard queries (Phase 3)
- `opportunities/` — Curated Opportunity Layer & Admin Panel management (Phase 4)
