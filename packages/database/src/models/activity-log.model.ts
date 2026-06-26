import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const activityLogSchema = new Schema(
  {
    actorId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    action: { type: String, required: true, index: true },
    targetType: { type: String, required: true, index: true },
    targetId: { type: Schema.Types.ObjectId },
    severity: { type: String, enum: ["info", "warning", "critical"], default: "info", index: true },
    ipAddress: { type: String },
    userAgent: { type: String },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true, collection: "activitylogs" },
);

activityLogSchema.index({ createdAt: -1 });
activityLogSchema.index({ actorId: 1, createdAt: -1 });

export type ActivityLogDocument = InferSchemaType<typeof activityLogSchema> & { _id: Types.ObjectId };

export const ActivityLogModel =
  (models.ActivityLog as Model<ActivityLogDocument> | undefined) ??
  model<ActivityLogDocument>("ActivityLog", activityLogSchema);
