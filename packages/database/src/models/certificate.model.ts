import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const certificateSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    eventId: { type: Schema.Types.ObjectId, ref: "Event", index: true },
    projectId: { type: Schema.Types.ObjectId, ref: "Project", index: true },
    title: { type: String, required: true, maxlength: 160 },
    type: { type: String, enum: ["participation", "winner", "mentor", "organizer"], required: true },
    verificationCode: { type: String, required: true, unique: true },
    fileUrl: { type: String, required: true },
    issuedById: { type: Schema.Types.ObjectId, ref: "User", required: true },
    issuedAt: { type: Date, required: true, default: Date.now },
    revokedAt: { type: Date },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true, collection: "certificates" },
);

certificateSchema.index({ title: "text", verificationCode: "text" });

export type CertificateDocument = InferSchemaType<typeof certificateSchema> & { _id: Types.ObjectId };

export const CertificateModel =
  (models.Certificate as Model<CertificateDocument> | undefined) ??
  model<CertificateDocument>("Certificate", certificateSchema);
