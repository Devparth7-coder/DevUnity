import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const resourceSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, maxlength: 1200 },
    url: { type: String, required: true },
    type: { type: String, enum: ["article", "video", "course", "tool", "book", "repo"], required: true },
    difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], required: true },
    tags: { type: [String], default: [], index: true },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: { type: String, enum: ["draft", "review", "published", "archived"], default: "draft" },
    likes: { type: Number, default: 0 },
    bookmarks: { type: Number, default: 0 },
  },
  { timestamps: true, collection: "resources" },
);

resourceSchema.index({ title: "text", description: "text", tags: "text" });
resourceSchema.index({ status: 1, difficulty: 1, createdAt: -1 });

export type ResourceDocument = InferSchemaType<typeof resourceSchema> & { _id: Types.ObjectId };

export const ResourceModel =
  (models.Resource as Model<ResourceDocument> | undefined) ??
  model<ResourceDocument>("Resource", resourceSchema);
