# Deployment Guide

## Local

```bash
pnpm install
cp .env.example .env
docker compose -f docker/docker-compose.yml up -d
pnpm dev
```

## Vercel

Deploy `apps/web` and `apps/admin` as separate Vercel projects. Configure `NEXT_PUBLIC_API_URL` for both apps and mirror the root environment variables required by each app.

## API Containers

Build the API image:

```bash
docker build -f docker/api.Dockerfile -t devunity-api .
```

Run behind NGINX or a managed load balancer. Enable sticky sessions or a Redis Socket.IO adapter when scaling chat horizontally.

## Production Checklist

- Rotate JWT secrets and SMTP credentials.
- Configure MongoDB backups and point-in-time restore.
- Use Redis AUTH and private networking.
- Enforce HTTPS, secure cookies, and strict CORS origins.
- Configure log drains and uptime checks.
- Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm test:e2e` in CI.
