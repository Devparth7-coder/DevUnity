import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const settingSchema = new Schema(
  {
    namespace: { type: String, required: true, index: true },
    key: { type: String, required: true },
    value: { type: Schema.Types.Mixed, required: true },
    encrypted: { type: Boolean, default: false },
    updatedById: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true, collection: "settings" },
);

settingSchema.index({ namespace: 1, key: 1 }, { unique: true });

export type SettingDocument = InferSchemaType<typeof settingSchema> & { _id: Types.ObjectId };

export const SettingModel =
  (models.Setting as Model<SettingDocument> | undefined) ??
  model<SettingDocument>("Setting", settingSchema);
