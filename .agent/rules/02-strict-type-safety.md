# Rule 02: Strict Type Safety (Zero `any` / Zero `unknown`)

## Absolute Prohibitions

1. **NEVER use `any`** — no explicit `any`, no implicit `any`, no `Record<string, any>`.
2. **NEVER use `unknown`** anywhere in `apps/` or `packages/` EXCEPT inside the designated boundary parser (`packages/contracts/src/boundary-parser.ts`).
3. **NEVER use type assertions (`as Type` or `<Type>value`)** — use Zod parsing, discriminated unions, or proper type guards instead.
4. **NEVER silence the compiler** — `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, and `eslint-disable` for type rules are forbidden.

## Mandatory Patterns

1. **Boundary Validation:** All external data (HTTP bodies, query params, env vars, webhook payloads) MUST pass through `parseWithSchema()` in `@afrciq/contracts` at the system boundary before entering application/domain code.
2. **Branded Domain IDs:** Always use nominal branded types (`UserId`, `CareerPathId`, `AssessmentId`, `OpportunityId`, `SessionId`) from `@afrciq/contracts` so IDs cannot be accidentally swapped.
3. **Typed `Result<T, E>` Pattern:** Application use cases and domain services MUST return `Result<SuccessValue, DomainError>` from `@afrciq/contracts` instead of throwing untyped exceptions.
4. **Explicit Return Types:** All exported functions, service methods, and controller methods MUST declare explicit return types.
