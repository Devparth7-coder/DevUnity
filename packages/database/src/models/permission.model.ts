import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";
import { permissionKeys } from "@devunity/types";

const permissionSchema = new Schema(
  {
    key: { type: String, enum: permissionKeys, required: true, unique: true },
    label: { type: String, required: true, maxlength: 100 },
    description: { type: String, maxlength: 600 },
    group: { type: String, required: true, index: true },
  },
  { timestamps: true, collection: "permissions" },
);

export type PermissionDocument = InferSchemaType<typeof permissionSchema> & { _id: Types.ObjectId };

export const PermissionModel =
  (models.Permission as Model<PermissionDocument> | undefined) ??
  model<PermissionDocument>("Permission", permissionSchema);
