import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const attachmentSchema = new Schema(
  {
    url: { type: String, required: true },
    name: { type: String, required: true, maxlength: 180 },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
  },
  { _id: true },
);

const messageSchema = new Schema(
  {
    conversationId: { type: Schema.Types.ObjectId, required: true, index: true },
    conversationType: { type: String, enum: ["private", "group", "team"], required: true, index: true },
    senderId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    body: { type: String, maxlength: 8000 },
    codeSnippet: {
      language: { type: String, maxlength: 60 },
      code: { type: String, maxlength: 20000 },
    },
    attachments: { type: [attachmentSchema], default: [] },
    readBy: [
      {
        userId: { type: Schema.Types.ObjectId, ref: "User" },
        readAt: { type: Date, default: Date.now },
      },
    ],
    reactions: [
      {
        userId: { type: Schema.Types.ObjectId, ref: "User" },
        emoji: { type: String, required: true, maxlength: 32 },
      },
    ],
    editedAt: { type: Date },
    deletedAt: { type: Date },
  },
  { timestamps: true, collection: "messages" },
);

messageSchema.index({ conversationId: 1, createdAt: -1 });
messageSchema.index({ body: "text", "codeSnippet.code": "text" });

export type MessageDocument = InferSchemaType<typeof messageSchema> & { _id: Types.ObjectId };

export const MessageModel =
  (models.Message as Model<MessageDocument> | undefined) ??
  model<MessageDocument>("Message", messageSchema);
