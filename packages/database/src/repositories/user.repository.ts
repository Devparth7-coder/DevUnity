import type { FilterQuery } from "mongoose";
import { UserModel } from "../models/user.model";
import type { UserDocument } from "../models/user.model";
import { BaseRepository } from "./base.repository";

const publicProjection = {
  passwordHash: 0,
  refreshTokens: 0,
  emailVerificationTokenHash: 0,
  passwordResetTokenHash: 0,
  tokenVersion: 0,
};

export class UserRepository extends BaseRepository<UserDocument> {
  constructor() {
    super(UserModel);
  }

  findPublicById(id: string) {
    return UserModel.findById(id, publicProjection).lean();
  }

  findByEmailForAuth(email: string) {
    return UserModel.findOne({ email }).select("+passwordHash +refreshTokens +tokenVersion").lean();
  }

  findByEmail(email: string) {
    return UserModel.findOne({ email }, publicProjection).lean();
  }

  searchMembers(filter: FilterQuery<UserDocument>, page: number, limit: number) {
    return this.paginate(filter, { page, limit }, { sort: { contributionScore: -1, createdAt: -1 } });
  }
}
