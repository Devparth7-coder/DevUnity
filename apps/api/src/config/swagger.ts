import type { OpenAPIV3 } from "openapi-types";

export const openApiDocument: OpenAPIV3.Document = {
  openapi: "3.0.3",
  info: {
    title: "DevUnity Tech Club Platform API",
    version: "0.1.0",
    description:
      "REST API for members, projects, events, leaderboards, chat, content, AI tools, and analytics.",
  },
  servers: [
    {
      url: "http://localhost:4000",
      description: "Local API",
    },
  ],
  paths: {
    "/health": {
      get: {
        summary: "Health check",
        responses: {
          "200": {
            description: "Service status",
          },
        },
      },
    },
    "/api/v1/auth/register": {
      post: {
        summary: "Register a member account",
        responses: {
          "201": {
            description: "Created account and token pair",
          },
        },
      },
    },
    "/api/v1/auth/login": {
      post: {
        summary: "Log in with email and password",
        responses: {
          "200": {
            description: "Authenticated token pair",
          },
        },
      },
    },
    "/api/v1/platform/overview": {
      get: {
        summary: "Public platform overview",
        responses: {
          "200": {
            description: "Public metrics, featured projects, events, and leaderboard",
          },
        },
      },
    },
    "/api/v1/projects": {
      get: {
        summary: "List approved public projects",
        responses: {
          "200": {
            description: "Paginated project list",
          },
        },
      },
      post: {
        summary: "Create a project",
        security: [{ bearerAuth: [] }],
        responses: {
          "201": {
            description: "Created project",
          },
        },
      },
    },
    "/api/v1/events": {
      get: {
        summary: "List published events",
        responses: {
          "200": {
            description: "Paginated event list",
          },
        },
      },
      post: {
        summary: "Create an event",
        security: [{ bearerAuth: [] }],
        responses: {
          "201": {
            description: "Created event",
          },
        },
      },
    },
    "/api/v1/leaderboard": {
      get: {
        summary: "Get leaderboard snapshot",
        responses: {
          "200": {
            description: "Leaderboard entries",
          },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
};
