import crypto from "node:crypto";
import { createAuthCookieOptions, hashPassword, signTokenPair, verifyPassword } from "@devunity/auth";
import type { LoginInput, RegisterUserInput } from "@devunity/types";
import { UserModel } from "@devunity/database";
import { AppError, UnauthorizedError } from "@devunity/utils";
import { getEnv } from "../../config/env";
import { toUserProfile } from "../users/user.presenter";

export class AuthService {
  async register(input: RegisterUserInput) {
    const existing = await UserModel.findOne({
      $or: [{ email: input.email }, { username: input.username }],
    }).lean();

    if (existing) {
      throw new AppError("A user with this email or username already exists", 409, "USER_EXISTS");
    }

    const user = await UserModel.create({
      name: input.name,
      username: input.username,
      email: input.email,
      passwordHash: await hashPassword(input.password),
      department: input.department,
      graduationYear: input.graduationYear,
      roles: ["member"],
      emailVerificationTokenHash: crypto.randomBytes(32).toString("hex"),
      emailVerificationExpiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
    });

    return this.createSession(user._id.toString());
  }

  async login(input: LoginInput) {
    const user = await UserModel.findOne({ email: input.email })
      .select("+passwordHash +tokenVersion")
      .lean();

    if (!user?.passwordHash) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const valid = await verifyPassword(input.password, user.passwordHash);

    if (!valid) {
      throw new UnauthorizedError("Invalid email or password");
    }

    return this.createSession(user._id.toString());
  }

  async createSession(userId: string) {
    const env = getEnv();
    const user = await UserModel.findById(userId).select("+tokenVersion").lean();

    if (!user) {
      throw new UnauthorizedError();
    }

    const tokens = signTokenPair(
      {
        sub: user._id.toString(),
        email: user.email,
        roles: user.roles,
        tokenVersion: user.tokenVersion ?? 0,
      },
      {
        accessSecret: env.JWT_ACCESS_SECRET,
        refreshSecret: env.JWT_REFRESH_SECRET,
        accessTtl: env.JWT_ACCESS_TTL,
        refreshTtl: env.JWT_REFRESH_TTL,
      },
    );

    return {
      user: toUserProfile(user),
      tokens,
      cookieOptions: createAuthCookieOptions({
        production: env.NODE_ENV === "production",
        domain: env.COOKIE_DOMAIN,
      }),
    };
  }
}
