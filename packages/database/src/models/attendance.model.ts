import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const attendanceSchema = new Schema(
  {
    eventId: { type: Schema.Types.ObjectId, ref: "Event", required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    scannedById: { type: Schema.Types.ObjectId, ref: "User" },
    checkedInAt: { type: Date, required: true, default: Date.now },
    method: { type: String, enum: ["qr", "manual", "import"], default: "qr" },
    status: { type: String, enum: ["verified", "flagged", "revoked"], default: "verified" },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true, collection: "attendance" },
);

attendanceSchema.index({ eventId: 1, userId: 1 }, { unique: true });
attendanceSchema.index({ checkedInAt: -1 });

export type AttendanceDocument = InferSchemaType<typeof attendanceSchema> & { _id: Types.ObjectId };

export const AttendanceModel =
  (models.Attendance as Model<AttendanceDocument> | undefined) ??
  model<AttendanceDocument>("Attendance", attendanceSchema);
