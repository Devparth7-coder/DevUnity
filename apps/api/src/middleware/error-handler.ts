import type { NextFunction, Request, Response } from "express";
import { AppError } from "@devunity/utils";
import { logger } from "../config/logger";

export function notFound(request: Request, _response: Response, next: NextFunction): void {
  next(new AppError(`Route ${request.method} ${request.path} was not found`, 404, "ROUTE_NOT_FOUND"));
}

export function errorHandler(
  error: unknown,
  request: Request,
  response: Response,
  _next: NextFunction,
): Response {
  const appError =
    error instanceof AppError
      ? error
      : new AppError("An unexpected error occurred", 500, "INTERNAL_ERROR");

  if (appError.statusCode >= 500) {
    logger.error({ error, requestId: request.id }, appError.message);
  }

  return response.status(appError.statusCode).json({
    data: null,
    meta: {
      requestId: request.id,
    },
    error: {
      code: appError.code,
      message: appError.message,
      details: appError.details,
    },
  });
}
