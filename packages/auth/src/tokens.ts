import jwt from "jsonwebtoken";
import type { StringValue } from "ms";
import type { RoleKey } from "@devunity/types";

export interface TokenPayload {
  sub: string;
  email: string;
  roles: RoleKey[];
  tokenVersion: number;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface TokenOptions {
  accessSecret: string;
  refreshSecret: string;
  accessTtl: StringValue;
  refreshTtl: StringValue;
}

export function signAccessToken(payload: TokenPayload, options: TokenOptions): string {
  return jwt.sign(payload, options.accessSecret, {
    expiresIn: options.accessTtl,
    audience: "devunity-web",
    issuer: "devunity-api",
  });
}

export function signRefreshToken(payload: TokenPayload, options: TokenOptions): string {
  return jwt.sign(payload, options.refreshSecret, {
    expiresIn: options.refreshTtl,
    audience: "devunity-refresh",
    issuer: "devunity-api",
  });
}

export function signTokenPair(payload: TokenPayload, options: TokenOptions): TokenPair {
  return {
    accessToken: signAccessToken(payload, options),
    refreshToken: signRefreshToken(payload, options),
  };
}

export function verifyAccessToken(token: string, secret: string): TokenPayload {
  return jwt.verify(token, secret, {
    audience: "devunity-web",
    issuer: "devunity-api",
  }) as TokenPayload;
}

export function verifyRefreshToken(token: string, secret: string): TokenPayload {
  return jwt.verify(token, secret, {
    audience: "devunity-refresh",
    issuer: "devunity-api",
  }) as TokenPayload;
}
