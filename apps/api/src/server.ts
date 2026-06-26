import http from "node:http";
import { connectDatabase } from "@devunity/database";
import { createApp } from "./app";
import { getEnv } from "./config/env";
import { logger } from "./config/logger";
import { connectRedis } from "./config/redis";
import { createSocketServer } from "./realtime/socket";

async function bootstrap(): Promise<void> {
  const env = getEnv();
  await connectDatabase({ uri: env.MONGODB_URI });
  await connectRedis();

  const app = createApp();
  const server = http.createServer(app);

  createSocketServer(server, [env.WEB_PUBLIC_URL, env.ADMIN_PUBLIC_URL]);

  server.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, "DevUnity API is running");
  });
}

bootstrap().catch((error) => {
  logger.fatal({ error }, "Failed to start API");
  process.exit(1);
});
