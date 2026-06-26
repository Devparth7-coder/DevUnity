import { Router } from "express";
import { MessageModel } from "@devunity/database";
import { authenticate } from "../../middleware/auth";
import { sendOk } from "../../http/response";

export const chatRouter = Router();

chatRouter.get("/", authenticate, async (request, response, next) => {
  try {
    const conversations = await MessageModel.aggregate([
      {
        $match: {
          $or: [{ senderId: request.auth!.userId }, { "readBy.userId": request.auth!.userId }],
        },
      },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: "$conversationId",
          conversationType: { $first: "$conversationType" },
          lastMessage: { $first: "$body" },
          updatedAt: { $first: "$createdAt" },
        },
      },
      { $sort: { updatedAt: -1 } },
    ]);

    sendOk(response, conversations);
  } catch (error) {
    next(error);
  }
});
