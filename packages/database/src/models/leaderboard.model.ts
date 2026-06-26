import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";

const leaderboardEntrySchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    score: { type: Number, required: true },
    rank: { type: Number, required: true },
    previousRank: { type: Number },
    sourceBreakdown: {
      projects: { type: Number, default: 0 },
      events: { type: Number, default: 0 },
      github: { type: Number, default: 0 },
      mentoring: { type: Number, default: 0 },
      blogs: { type: Number, default: 0 },
      attendance: { type: Number, default: 0 },
      innovation: { type: Number, default: 0 },
    },
  },
  { _id: false },
);

const leaderboardSchema = new Schema(
  {
    period: { type: String, enum: ["weekly", "monthly", "semester", "overall"], required: true },
    periodKey: { type: String, required: true },
    entries: { type: [leaderboardEntrySchema], default: [] },
    generatedAt: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true, collection: "leaderboards" },
);

leaderboardSchema.index({ period: 1, periodKey: 1 }, { unique: true });

export type LeaderboardDocument = InferSchemaType<typeof leaderboardSchema> & { _id: Types.ObjectId };

export const LeaderboardModel =
  (models.Leaderboard as Model<LeaderboardDocument> | undefined) ??
  model<LeaderboardDocument>("Leaderboard", leaderboardSchema);
