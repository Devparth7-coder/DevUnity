import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const roadmapItemSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 120 },
    status: { type: String, enum: ["planned", "in_progress", "done"], default: "planned" },
    targetDate: { type: Date },
  },
  { _id: true },
);

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    excerpt: { type: String, required: true, maxlength: 280 },
    problemStatement: { type: String, required: true, maxlength: 2000 },
    architecture: { type: String, required: true, maxlength: 4000 },
    features: { type: [String], default: [] },
    techStack: { type: [String], required: true, index: true },
    bannerUrl: { type: String },
    galleryUrls: { type: [String], default: [] },
    screenshotUrls: { type: [String], default: [] },
    roadmap: { type: [roadmapItemSchema], default: [] },
    contributorIds: [{ type: Schema.Types.ObjectId, ref: "User", index: true }],
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    githubUrl: { type: String },
    deploymentUrl: { type: String },
    documentationUrl: { type: String },
    status: {
      type: String,
      enum: ["draft", "pending", "approved", "rejected"],
      default: "draft",
      index: true,
    },
    approvedById: { type: Schema.Types.ObjectId, ref: "User" },
    approvedAt: { type: Date },
    rejectionReason: { type: String, maxlength: 1000 },
    likes: { type: Number, default: 0 },
    bookmarks: { type: Number, default: 0 },
    visibility: { type: String, enum: ["public", "members", "private"], default: "public" },
  },
  { timestamps: true, collection: "projects" },
);

projectSchema.index({ title: "text", excerpt: "text", problemStatement: "text", techStack: "text" });
projectSchema.index({ status: 1, createdAt: -1 });
projectSchema.index({ visibility: 1, status: 1, createdAt: -1 });

export type ProjectDocument = InferSchemaType<typeof projectSchema> & { _id: Types.ObjectId };

export const ProjectModel =
  (models.Project as Model<ProjectDocument> | undefined) ??
  model<ProjectDocument>("Project", projectSchema);
