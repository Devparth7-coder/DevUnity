import { describe, expect, it, beforeAll } from "vitest";
import request from "supertest";

beforeAll(() => {
  process.env.NODE_ENV = "test";
  process.env.PORT = "4000";
  process.env.API_PUBLIC_URL = "http://localhost:4000";
  process.env.WEB_PUBLIC_URL = "http://localhost:3000";
  process.env.ADMIN_PUBLIC_URL = "http://localhost:3001";
  process.env.MONGODB_URI = "mongodb://localhost:27017/devunity_test";
  process.env.REDIS_URL = "redis://localhost:6379";
  process.env.JWT_ACCESS_SECRET = "test-access-secret-at-least-thirty-two-bytes";
  process.env.JWT_REFRESH_SECRET = "test-refresh-secret-at-least-thirty-two-bytes";
});

describe("health route", () => {
  it("returns service status", async () => {
    const { createApp } = await import("../src/app");
    const response = await request(createApp()).get("/health").expect(200);

    expect(response.body.data.status).toBe("ok");
  });
});
