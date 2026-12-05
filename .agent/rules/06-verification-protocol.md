# Rule 06: Verification Protocol

Before marking any task or PR complete, an agent MUST run and verify all four gates with zero errors and zero warnings:

1. `pnpm typecheck` — Strict TypeScript compilation across all workspaces.
2. `pnpm lint` — ESLint with `--max-warnings=0` (verifies zero `any`, zero unauthorized `unknown`, zero `as` casts).
3. `pnpm test` — All unit and integration tests pass.
4. `pnpm build` — Production build succeeds for `apps/api`, `apps/web`, and all `packages/*`.

Any new domain logic or event contract MUST include unit tests in the same change.
