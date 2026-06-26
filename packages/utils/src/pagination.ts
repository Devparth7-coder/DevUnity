import type { PaginationMeta } from "@devunity/types";

export interface PaginationInput {
  page?: number;
  limit?: number;
}

export interface PaginationWindow {
  page: number;
  limit: number;
  skip: number;
}

export function createPaginationWindow(input: PaginationInput): PaginationWindow {
  const page = Math.max(1, input.page ?? 1);
  const limit = Math.min(100, Math.max(1, input.limit ?? 20));

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
}

export function createPaginationMeta(page: number, limit: number, total: number): PaginationMeta {
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    page,
    limit,
    total,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
}
