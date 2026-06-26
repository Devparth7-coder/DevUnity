export interface ApiErrorBody {
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiEnvelope<TData, TMeta extends Record<string, unknown> = Record<string, never>> {
  data: TData | null;
  meta: TMeta & {
    requestId?: string;
  };
  error: ApiErrorBody | null;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedResponse<TItem> {
  items: TItem[];
  pagination: PaginationMeta;
}
