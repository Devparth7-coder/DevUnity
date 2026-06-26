# DevUnity Tech Club Platform

Production-grade monorepo for a university technical club platform covering public discovery, member dashboards, admin operations, real-time collaboration, content, AI assistance, analytics, and governance.

## Apps

- `apps/web`: Next.js App Router member-facing site and dashboard.
- `apps/admin`: Next.js App Router administrative console.
- `apps/api`: Express, MongoDB, Redis, Socket.IO, and REST API service.

## Packages

- `packages/ui`: shared shadcn-inspired UI primitives and platform components.
- `packages/database`: Mongoose schemas, indexes, and repositories.
- `packages/auth`: JWT, password hashing, RBAC, and permission helpers.
- `packages/types`: domain contracts and API DTOs.
- `packages/utils`: pagination, errors, scoring, logging, and shared helpers.
- `packages/config`: environment and runtime configuration.

## Quick Start

```bash
pnpm install
cp .env.example .env
docker compose -f docker/docker-compose.yml up -d
pnpm dev
```

The default local ports are:

- Web: `http://localhost:3000`
- Admin: `http://localhost:3001`
- API: `http://localhost:4000`
- API docs: `http://localhost:4000/docs`

## Documentation

- [Architecture](./docs/architecture.md)
- [Database](./docs/database.md)
- [API](./docs/api.md)
- [Design System](./docs/design-system.md)
- [Deployment](./docs/deployment.md)
- [Developer Guide](./docs/developer-guide.md)
- [Contribution Guide](./docs/contribution-guide.md)
