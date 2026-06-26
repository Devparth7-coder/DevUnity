import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";
import { permissionKeys, roleKeys } from "@devunity/types";

const roleSchema = new Schema(
  {
    key: { type: String, enum: roleKeys, required: true, unique: true },
    label: { type: String, required: true, maxlength: 80 },
    description: { type: String, maxlength: 600 },
    permissions: { type: [String], enum: permissionKeys, default: [] },
    system: { type: Boolean, default: true },
  },
  { timestamps: true, collection: "roles" },
);

export type RoleDocument = InferSchemaType<typeof roleSchema> & { _id: Types.ObjectId };

export const RoleModel =
  (models.Role as Model<RoleDocument> | undefined) ?? model<RoleDocument>("Role", roleSchema);
