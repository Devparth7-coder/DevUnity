# Architecture

## Product Scope

DevUnity Tech Club Platform is a modular SaaS-style platform for a university technical club. It supports public discovery, member operations, project showcases, event workflows, real-time chat, blogs, AI assistance, leaderboards, certificates, and administrative analytics.

## System Topology

- `apps/web` renders the public site and authenticated member dashboard with Next.js App Router.
- `apps/admin` renders the operational control plane for club leadership.
- `apps/api` exposes REST APIs and Socket.IO channels backed by MongoDB and Redis.
- `packages/*` hold shared contracts, UI primitives, auth logic, database models, and utility modules.

## Clean Architecture

Each backend feature follows:

1. Route: HTTP transport and middleware composition.
2. Controller: request parsing and response mapping.
3. Service: business rules and orchestration.
4. Repository: persistence operations and query construction.
5. Model: MongoDB schema, indexes, and aggregation support.

The web apps consume typed DTOs from `packages/types`. Validation schemas live beside the feature boundary and use Zod so API validation and form validation share one contract when practical.

## Feature Modules

- Identity: email auth, OAuth, verification, password reset, refresh tokens, secure cookies.
- Access Control: role-based and permission-based guards for Admin, President, Vice President, Tech Head, Mentor, Member, and Visitor.
- Projects: lifecycle, approval, contributors, galleries, roadmap, likes, bookmarks, and comments.
- Events: registration, schedules, QR attendance, certificates, gallery, feedback, organizers, and volunteers.
- Leaderboard: contribution scoring, rank movement, periods, achievements, and animated client views.
- Content: MDX blogs, resources, comments, moderation, tags, categories, and SEO metadata.
- Collaboration: private, group, and team chat through Socket.IO with typing, reads, and attachments.
- AI: assistant tools for resumes, roadmaps, project ideas, interviews, reviews, and documentation.
- Analytics: user growth, contribution trends, project and event metrics, exports, and audit logs.

## Security Model

- Helmet, compression, strict CORS, secure cookies, CSRF-ready cookie strategy, and rate limiting.
- Passwords are hashed with bcrypt and never returned by repositories.
- JWT access tokens are short-lived; refresh tokens are rotated and hashed.
- Zod validates every external payload before business logic.
- Audit logs record privileged actions and sensitive workflow changes.
- File uploads go through Multer constraints before Cloudinary storage.

## Runtime Strategy

- MongoDB is the system of record.
- Redis supports rate limiting, sessions, socket scaling, caching, and leaderboard snapshots.
- REST is the public API contract; Socket.IO handles live collaboration.
- Next.js uses server components by default and pushes client components to interactive leaves.
- Vercel can host web/admin, while the API can run on containers, PM2, or AWS behind NGINX.

## Increment Plan

1. Foundation: monorepo, contracts, schemas, API shell, UI shell, CI, Docker, and docs.
2. Identity: email login, OAuth, refresh rotation, verification, password reset, RBAC.
3. Member Dashboard: profile, contribution score, projects, tasks, events, certificates, notifications.
4. Admin Console: users, roles, approvals, events, announcements, certificates, settings.
5. Projects and Events: full public and member workflows.
6. Realtime Chat: channels, private rooms, reads, typing, file uploads, notifications.
7. Content and AI: blogs, resources, AI assistant tools, code review, roadmaps.
8. Analytics and Deployment Hardening: dashboards, exports, observability, scale testing.
