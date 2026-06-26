import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { MessageModel } from "@devunity/database";
import { logger } from "../config/logger";

export function createSocketServer(httpServer: HttpServer, corsOrigin: string[]): Server {
  const io = new Server(httpServer, {
    cors: {
      origin: corsOrigin,
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    logger.info({ socketId: socket.id }, "Socket connected");

    socket.on("chat:join", (conversationId: string) => {
      socket.join(`conversation:${conversationId}`);
    });

    socket.on(
      "chat:message",
      async (payload: {
        conversationId: string;
        conversationType: "private" | "group" | "team";
        senderId: string;
        body: string;
      }) => {
        const message = await MessageModel.create(payload);
        io.to(`conversation:${payload.conversationId}`).emit("chat:message", message.toObject());
      },
    );

    socket.on("chat:typing", (payload: { conversationId: string; userId: string }) => {
      socket.to(`conversation:${payload.conversationId}`).emit("chat:typing", payload);
    });

    socket.on("disconnect", () => {
      logger.info({ socketId: socket.id }, "Socket disconnected");
    });
  });

  return io;
}
