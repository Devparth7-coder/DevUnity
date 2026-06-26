import type { Response } from "express";
import type { ApiEnvelope } from "@devunity/types";

export function sendOk<TData>(response: Response, data: TData, statusCode = 200): Response {
  const envelope: ApiEnvelope<TData> = {
    data,
    meta: {
      requestId: response.req.id,
    },
    error: null,
  };

  return response.status(statusCode).json(envelope);
}
