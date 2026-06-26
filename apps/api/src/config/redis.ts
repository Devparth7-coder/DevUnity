import { createClient } from "redis";
import type { RedisClientType } from "redis";
import { getEnv } from "./env";
import { logger } from "./logger";

let client: RedisClientType | null = null;

export function getRedisClient(): RedisClientType {
  if (!client) {
    client = createClient({
      url: getEnv().REDIS_URL,
    });

    client.on("error", (error) => {
      logger.error({ error }, "Redis client error");
    });
  }

  return client;
}

export async function connectRedis(): Promise<void> {
  const redis = getRedisClient();

  if (!redis.isOpen) {
    await redis.connect();
  }
}
