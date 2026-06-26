import crypto from "node:crypto";
import type { NextFunction, Request, Response } from "express";

export function requestId(request: Request, response: Response, next: NextFunction): void {
  const existingId = request.header("x-request-id");
  request.id = existingId ?? `req_${crypto.randomUUID()}`;
  response.setHeader("x-request-id", request.id);
  next();
}
