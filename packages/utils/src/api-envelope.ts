import type { ApiEnvelope } from "@devunity/types";

export function ok<TData, TMeta extends Record<string, unknown> = Record<string, never>>(
  data: TData,
  meta = {} as TMeta,
): ApiEnvelope<TData, TMeta> {
  return {
    data,
    meta,
    error: null,
  };
}

export function fail(code: string, message: string, details?: unknown): ApiEnvelope<never> {
  return {
    data: null,
    meta: {},
    error: {
      code,
      message,
      details,
    },
  };
}
