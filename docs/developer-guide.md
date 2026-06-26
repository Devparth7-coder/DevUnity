# Developer Guide

## Workflow

1. Create a feature branch.
2. Add or update shared DTOs in `packages/types`.
3. Add validation with Zod at the feature boundary.
4. Implement repository, service, controller, and route.
5. Consume the contract from web or admin.
6. Add focused unit or integration tests.
7. Run lint, typecheck, and tests before opening a pull request.

## Coding Rules

- TypeScript is strict in every package.
- Avoid module-scope initialization of runtime clients in Next.js apps.
- API code never trusts request bodies, params, cookies, or headers.
- Repositories never return password hashes.
- UI text must fit at mobile and desktop widths.
- Prefer server components and keep client components at interactive leaves.
