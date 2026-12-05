# AFRCIQ — Agent & Developer Engineering Guide

> **Read this file and all rules in `.agent/rules/` before modifying any code.**

AFRCIQ is the **Career Intelligence MVP** (Layer 1 of an "Economic OS" for Africa) by Job Up Career Consulting.
MVP principle: **`Clarity → Identity → Direction`**.

## Monorepo Architecture (DDD Modular Monolith)

```text
apps/
  web/                # Next.js (App Router) + Tailwind CSS — Mobile-first client & admin UI (Vercel-ready)
  api/                # NestJS + Fastify (@nestjs/platform-fastify) — DDD Modular Monolith API
packages/
  contracts/          # Single source of truth: Zod schemas, DTOs, Branded IDs, Domain Events, Result<T, E>
  event-bus/          # Strictly typed Event Bus for high-throughput async decoupling
  db/                 # PostgreSQL + Drizzle ORM schema, connection pool, migrations
.agent/
  rules/              # Mandatory rules for all AI agents and contributors
```

## Non-Negotiable Engineering Standards

1. **Zero `any` / Zero `unknown`:** Never use `any`, `unknown` (except inside `packages/contracts/src/boundary-parser.ts`), `as` type assertions, or `@ts-ignore` / `@ts-expect-error`.
2. **DDD Module Boundaries:** Every backend feature in `apps/api/src/modules/<context>/` follows strict layers: `domain/` → `application/` → `infrastructure/` → `presentation/`. Never import another module's internal files; communicate through public service interfaces or typed events in `@afrciq/event-bus`.
3. **Throughput-First Design:** Keep HTTP handlers thin. Validate at the boundary with Zod, persist state atomically, emit a typed domain event, and return immediately. Offload analytics, cache warming, and secondary side effects to event subscribers.
4. **Security-by-Design:** Parameterized ORM queries only, Argon2id password hashing, hardened `HttpOnly`/`Secure`/`SameSite=Lax` cookies, CSRF on state-changing routes, rate limiting, RBAC + ownership checks at the data layer, strict CSP headers, zero hardcoded secrets, zero PII in logs.
5. **MVP Scope Discipline:** Do NOT build out-of-scope features (AI career coach, communities, mentorship, advanced matching, company dashboards, learning integrations).

## Required Commands Before Completing Any Task

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Detailed Governance Rules

- [01-architecture-ddd.md](.agent/rules/01-architecture-ddd.md)
- [02-strict-type-safety.md](.agent/rules/02-strict-type-safety.md)
- [03-throughput-and-events.md](.agent/rules/03-throughput-and-events.md)
- [04-security-standards.md](.agent/rules/04-security-standards.md)
- [05-mvp-scope-guardrails.md](.agent/rules/05-mvp-scope-guardrails.md)
- [06-verification-protocol.md](.agent/rules/06-verification-protocol.md)
