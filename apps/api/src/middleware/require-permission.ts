import type { NextFunction, Request, Response } from "express";
import type { PermissionKey } from "@devunity/types";
import { ForbiddenError, UnauthorizedError } from "@devunity/utils";

export function requirePermission(permission: PermissionKey) {
  return (request: Request, _response: Response, next: NextFunction): void => {
    if (!request.auth) {
      next(new UnauthorizedError());
      return;
    }

    if (!request.auth.permissions.includes(permission)) {
      next(new ForbiddenError());
      return;
    }

    next();
  };
}
