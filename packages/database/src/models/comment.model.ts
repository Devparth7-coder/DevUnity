import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const commentSchema = new Schema(
  {
    targetType: {
      type: String,
      enum: ["Project", "Blog", "Resource", "Event"],
      required: true,
      index: true,
    },
    targetId: { type: Schema.Types.ObjectId, required: true, index: true },
    authorId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    parentCommentId: { type: Schema.Types.ObjectId, ref: "Comment" },
    body: { type: String, required: true, maxlength: 2000 },
    likes: { type: Number, default: 0 },
    hiddenAt: { type: Date },
    hiddenById: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "comments" },
);

commentSchema.index({ targetType: 1, targetId: 1, createdAt: -1 });
commentSchema.index({ body: "text" });

export type CommentDocument = InferSchemaType<typeof commentSchema> & { _id: Types.ObjectId };

export const CommentModel =
  (models.Comment as Model<CommentDocument> | undefined) ??
  model<CommentDocument>("Comment", commentSchema);
