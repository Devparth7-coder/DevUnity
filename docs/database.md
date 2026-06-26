# Database Design

MongoDB is used for flexible product data, activity feeds, collaboration records, and leaderboards. Schemas are implemented in `packages/database/src/models`.

## Collections

- `users`: identity, profile, OAuth accounts, refresh token metadata, role references, contribution totals.
- `teams`: club teams, membership, leadership, and focus areas.
- `roles`: role keys and inherited permissions.
- `permissions`: permission registry for API guards and admin UI capability checks.
- `projects`: showcase data, approval lifecycle, tech stack, roadmap, contributors, galleries, and engagement.
- `events`: registrations, schedules, organizers, volunteers, QR attendance settings, gallery, and feedback config.
- `attendance`: QR scans, verification state, event relation, and member relation.
- `certificates`: generated certificate metadata, verification code, file URL, and issue history.
- `blogs`: MDX content, SEO metadata, tags, categories, moderation state, and engagement counters.
- `messages`: chat messages, attachments, code snippets, reactions, read receipts, and soft deletion.
- `notifications`: user-specific notifications, delivery state, and action metadata.
- `achievements`: badge definitions, criteria, weight, and visibility.
- `contributionlogs`: immutable scoring events with source, weight, and audit metadata.
- `leaderboards`: materialized leaderboard snapshots by weekly, monthly, semester, and overall periods.
- `tasks`: assignments for projects, events, teams, and admin workflows.
- `resources`: learning resources, owner, difficulty, tags, and publication state.
- `comments`: polymorphic comments for projects, blogs, resources, and events.
- `activitylogs`: append-only audit and activity stream records.
- `settings`: singleton-style platform settings with typed namespaces.

## Indexing Strategy

- Unique indexes for email, username, certificate verification code, role key, and permission key.
- Compound indexes for high-traffic lists such as project approval status plus created time.
- Text indexes for project, blog, event, and resource search.
- TTL indexes for short-lived verification and reset tokens.
- Aggregation-friendly indexes on contribution source, user, created date, and period keys.

## Aggregations

- Contribution scoring by period and source.
- Leaderboard snapshots with rank movement.
- Event attendance rates and registration conversion.
- Project activity grouped by tech stack and lifecycle status.
- User growth and retention cohorts.
