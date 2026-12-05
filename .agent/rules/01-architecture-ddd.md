# Rule 01: DDD Modular Monolith Architecture

## Bounded Context Layout (`apps/api/src/modules/<context>/`)

Every backend domain module MUST strictly follow this 4-layer Domain-Driven Design structure:

```text
modules/<context>/
├── domain/          # Pure entities, value objects, domain rules, repository interfaces (ZERO framework/IO imports)
├── application/     # Use cases (Commands & Queries), event handlers, ports (depends ONLY on domain + @afrciq/contracts + @afrciq/event-bus)
├── infrastructure/  # Drizzle/PostgreSQL repository implementations, external adapters
└── presentation/    # NestJS Fastify controllers, Zod validation pipes, HTTP mappers
```

## Dependency Direction Rules

1. `domain/` MUST NOT import from `application/`, `infrastructure/`, `presentation/`, `@nestjs/*`, `fastify`, or `drizzle-orm`.
2. `application/` MUST NOT import from `infrastructure/` or `presentation/`. It depends on repository interfaces defined in `domain/`.
3. **No Cross-Module Internal Imports:** Module A MUST NOT import files from `modules/B/domain`, `modules/B/infrastructure`, or `modules/B/presentation`.
4. **Cross-Module Communication:** Use one of two sanctioned mechanisms:
   - Async domain events published via `@afrciq/event-bus` (preferred for side effects and throughput).
   - Exported public application services via NestJS module DI exports (for synchronous reads only).
5. **Contracts-First Workflow:** Define shared DTOs, Zod schemas, Branded IDs, and Domain Events in `packages/contracts` before implementing backend or frontend handlers.
