import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const teamSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, unique: true, maxlength: 120 },
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    description: { type: String, maxlength: 1000 },
    focusAreas: { type: [String], default: [] },
    leadIds: [{ type: Schema.Types.ObjectId, ref: "User", index: true }],
    memberIds: [{ type: Schema.Types.ObjectId, ref: "User", index: true }],
    isArchived: { type: Boolean, default: false, index: true },
  },
  { timestamps: true, collection: "teams" },
);

teamSchema.index({ name: "text", description: "text", focusAreas: "text" });

export type TeamDocument = InferSchemaType<typeof teamSchema> & { _id: Types.ObjectId };

export const TeamModel =
  (models.Team as Model<TeamDocument> | undefined) ?? model<TeamDocument>("Team", teamSchema);
