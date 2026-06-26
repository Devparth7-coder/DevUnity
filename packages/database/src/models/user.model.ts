import { Schema, model, models } from "mongoose";
import type { InferSchemaType, Model, Types } from "mongoose";
import { roleKeys } from "@devunity/types";

const oauthAccountSchema = new Schema(
  {
    provider: { type: String, enum: ["google", "github"], required: true },
    providerAccountId: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
  },
  { _id: false },
);

const refreshTokenSchema = new Schema(
  {
    tokenHash: { type: String, required: true },
    userAgent: { type: String },
    ipAddress: { type: String },
    expiresAt: { type: Date, required: true },
    revokedAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true },
);

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 96 },
    username: { type: String, required: true, trim: true, unique: true, maxlength: 32 },
    email: { type: String, required: true, lowercase: true, trim: true, unique: true },
    passwordHash: { type: String, select: false },
    avatarUrl: { type: String },
    bio: { type: String, maxlength: 600 },
    department: { type: String, maxlength: 120 },
    graduationYear: { type: Number },
    githubUsername: { type: String, maxlength: 60 },
    linkedinUrl: { type: String },
    portfolioUrl: { type: String },
    roles: { type: [String], enum: roleKeys, default: ["member"], index: true },
    oauthAccounts: { type: [oauthAccountSchema], default: [] },
    refreshTokens: { type: [refreshTokenSchema], default: [], select: false },
    emailVerifiedAt: { type: Date },
    emailVerificationTokenHash: { type: String, select: false },
    emailVerificationExpiresAt: { type: Date, select: false },
    passwordResetTokenHash: { type: String, select: false },
    passwordResetExpiresAt: { type: Date, select: false },
    contributionScore: { type: Number, default: 0, index: true },
    badges: { type: [String], default: [] },
    lastActiveAt: { type: Date },
    disabledAt: { type: Date },
    tokenVersion: { type: Number, default: 0, select: false },
  },
  {
    timestamps: true,
    collection: "users",
  },
);

userSchema.index({ name: "text", username: "text", email: "text", githubUsername: "text" });
userSchema.index({ "oauthAccounts.provider": 1, "oauthAccounts.providerAccountId": 1 });
userSchema.index({ emailVerificationExpiresAt: 1 }, { expireAfterSeconds: 0, sparse: true });
userSchema.index({ passwordResetExpiresAt: 1 }, { expireAfterSeconds: 0, sparse: true });

export type UserDocument = InferSchemaType<typeof userSchema> & { _id: Types.ObjectId };

export const UserModel =
  (models.User as Model<UserDocument> | undefined) ?? model<UserDocument>("User", userSchema);
