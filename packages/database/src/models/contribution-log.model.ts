import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const contributionLogSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    source: {
      type: String,
      enum: ["projects", "events", "github", "mentoring", "blogs", "attendance", "innovation"],
      required: true,
      index: true,
    },
    score: { type: Number, required: true },
    quantity: { type: Number, default: 1 },
    qualityMultiplier: { type: Number, default: 1 },
    reason: { type: String, required: true, maxlength: 400 },
    relatedEntityType: {
      type: String,
      enum: ["Project", "Event", "Blog", "Attendance", "Task", "Manual"],
      required: true,
    },
    relatedEntityId: { type: Schema.Types.ObjectId },
    awardedById: { type: Schema.Types.ObjectId, ref: "User" },
    occurredAt: { type: Date, required: true, default: Date.now, index: true },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true, collection: "contributionlogs" },
);

contributionLogSchema.index({ userId: 1, occurredAt: -1 });
contributionLogSchema.index({ source: 1, occurredAt: -1 });

export type ContributionLogDocument = InferSchemaType<typeof contributionLogSchema> & {
  _id: Types.ObjectId;
};

export const ContributionLogModel =
  (models.ContributionLog as Model<ContributionLogDocument> | undefined) ??
  model<ContributionLogDocument>("ContributionLog", contributionLogSchema);
