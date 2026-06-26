import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const blogSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, required: true, maxlength: 280 },
    contentMdx: { type: String, required: true },
    authorId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    coverUrl: { type: String },
    tags: { type: [String], default: [], index: true },
    categories: { type: [String], default: [], index: true },
    status: {
      type: String,
      enum: ["draft", "review", "published", "archived"],
      default: "draft",
      index: true,
    },
    seoTitle: { type: String, maxlength: 70 },
    seoDescription: { type: String, maxlength: 170 },
    likes: { type: Number, default: 0 },
    bookmarks: { type: Number, default: 0 },
    publishedAt: { type: Date },
    moderatedById: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "blogs" },
);

blogSchema.index({ title: "text", excerpt: "text", contentMdx: "text", tags: "text" });
blogSchema.index({ status: 1, publishedAt: -1 });

export type BlogDocument = InferSchemaType<typeof blogSchema> & { _id: Types.ObjectId };

export const BlogModel =
  (models.Blog as Model<BlogDocument> | undefined) ?? model<BlogDocument>("Blog", blogSchema);
