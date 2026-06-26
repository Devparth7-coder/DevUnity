import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const scheduleItemSchema = new Schema(
  {
    title: { type: String, required: true, maxlength: 140 },
    startsAt: { type: Date, required: true },
    endsAt: { type: Date, required: true },
    speakerName: { type: String, maxlength: 120 },
  },
  { _id: true },
);

const eventSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    slug: { type: String, required: true, trim: true, unique: true, lowercase: true },
    description: { type: String, required: true, maxlength: 4000 },
    mode: { type: String, enum: ["online", "offline", "hybrid"], required: true },
    venue: { type: String, maxlength: 180 },
    meetingUrl: { type: String },
    startsAt: { type: Date, required: true, index: true },
    endsAt: { type: Date, required: true },
    capacity: { type: Number },
    registrationClosesAt: { type: Date },
    schedule: { type: [scheduleItemSchema], default: [] },
    organizerIds: [{ type: Schema.Types.ObjectId, ref: "User", index: true }],
    volunteerIds: [{ type: Schema.Types.ObjectId, ref: "User", index: true }],
    registeredUserIds: [{ type: Schema.Types.ObjectId, ref: "User", index: true }],
    galleryUrls: { type: [String], default: [] },
    feedbackEnabled: { type: Boolean, default: true },
    certificateTemplateId: { type: Schema.Types.ObjectId, ref: "Certificate" },
    qrSecretHash: { type: String, select: false },
    status: {
      type: String,
      enum: ["draft", "published", "completed", "cancelled"],
      default: "draft",
      index: true,
    },
  },
  { timestamps: true, collection: "events" },
);

eventSchema.index({ title: "text", description: "text", venue: "text" });
eventSchema.index({ status: 1, startsAt: 1 });

export type EventDocument = InferSchemaType<typeof eventSchema> & { _id: Types.ObjectId };

export const EventModel =
  (models.Event as Model<EventDocument> | undefined) ?? model<EventDocument>("Event", eventSchema);
