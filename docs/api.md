# API Specification

The API is versioned under `/api/v1` and returns JSON envelopes.

## Envelope

```json
{
  "data": {},
  "meta": {},
  "error": null
}
```

Errors use:

```json
{
  "data": null,
  "meta": {
    "requestId": "req_..."
  },
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid payload",
    "details": []
  }
}
```

## Public

- `GET /health`: liveness and dependency status.
- `GET /api/v1/platform/overview`: public club statistics, featured projects, events, and leaders.

## Auth

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/verify-email`
- `POST /api/v1/auth/password/forgot`
- `POST /api/v1/auth/password/reset`
- `GET /api/v1/auth/oauth/google`
- `GET /api/v1/auth/oauth/github`

## Users

- `GET /api/v1/users/me`
- `PATCH /api/v1/users/me`
- `GET /api/v1/users`
- `GET /api/v1/users/:id`
- `PATCH /api/v1/users/:id/roles`

## Projects

- `GET /api/v1/projects`
- `POST /api/v1/projects`
- `GET /api/v1/projects/:id`
- `PATCH /api/v1/projects/:id`
- `POST /api/v1/projects/:id/approve`
- `POST /api/v1/projects/:id/comments`
- `POST /api/v1/projects/:id/like`
- `POST /api/v1/projects/:id/bookmark`

## Events

- `GET /api/v1/events`
- `POST /api/v1/events`
- `GET /api/v1/events/:id`
- `POST /api/v1/events/:id/register`
- `POST /api/v1/events/:id/attendance/scan`
- `POST /api/v1/events/:id/feedback`
- `POST /api/v1/events/:id/certificates/generate`

## Leaderboard

- `GET /api/v1/leaderboard?period=weekly|monthly|semester|overall`
- `POST /api/v1/leaderboard/recalculate`
- `GET /api/v1/leaderboard/users/:id`

## Chat

- `GET /api/v1/chats`
- `GET /api/v1/chats/:id/messages`
- `POST /api/v1/chats/:id/messages`

Socket namespaces:

- `connection`
- `chat:join`
- `chat:message`
- `chat:typing`
- `chat:read`
- `notification:new`

## Blogs and Resources

- `GET /api/v1/blogs`
- `POST /api/v1/blogs`
- `GET /api/v1/blogs/:slug`
- `POST /api/v1/blogs/:id/comments`
- `GET /api/v1/resources`
- `POST /api/v1/resources`

## AI

- `POST /api/v1/ai/assistant`
- `POST /api/v1/ai/resume`
- `POST /api/v1/ai/project-ideas`
- `POST /api/v1/ai/roadmap`
- `POST /api/v1/ai/interview`
- `POST /api/v1/ai/code-review`
- `POST /api/v1/ai/documentation`
