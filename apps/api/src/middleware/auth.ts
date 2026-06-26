import type { NextFunction, Request, Response } from "express";
import { authCookieNames, permissionsForRoles, verifyAccessToken } from "@devunity/auth";
import { UnauthorizedError } from "@devunity/utils";
import { getEnv } from "../config/env";

function getBearerToken(request: Request): string | null {
  const authorization = request.header("authorization");

  if (authorization?.startsWith("Bearer ")) {
    return authorization.slice("Bearer ".length);
  }

  const cookieValue = request.cookies?.[authCookieNames.access] as string | undefined;
  return cookieValue ?? null;
}

export function authenticate(request: Request, _response: Response, next: NextFunction): void {
  try {
    const token = getBearerToken(request);

    if (!token) {
      throw new UnauthorizedError();
    }

    const payload = verifyAccessToken(token, getEnv().JWT_ACCESS_SECRET);
    request.auth = {
      userId: payload.sub,
      email: payload.email,
      roles: payload.roles,
      permissions: permissionsForRoles(payload.roles),
      tokenVersion: payload.tokenVersion,
    };

    next();
  } catch {
    next(new UnauthorizedError());
  }
}
