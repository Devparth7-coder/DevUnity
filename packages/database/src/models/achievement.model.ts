import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const achievementSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    name: { type: String, required: true, maxlength: 120 },
    description: { type: String, required: true, maxlength: 600 },
    icon: { type: String, required: true, maxlength: 80 },
    weight: { type: Number, default: 0 },
    criteria: { type: Schema.Types.Mixed, required: true },
    visibility: { type: String, enum: ["public", "members", "private"], default: "public" },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true, collection: "achievements" },
);

achievementSchema.index({ name: "text", description: "text" });

export type AchievementDocument = InferSchemaType<typeof achievementSchema> & { _id: Types.ObjectId };

export const AchievementModel =
  (models.Achievement as Model<AchievementDocument> | undefined) ??
  model<AchievementDocument>("Achievement", achievementSchema);
