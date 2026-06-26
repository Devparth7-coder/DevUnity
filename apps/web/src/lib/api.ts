import type { ApiEnvelope, PaginatedResponse, PlatformOverview } from "@devunity/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export async function fetchJson<TData>(
  path: string,
  init?: RequestInit,
): Promise<ApiEnvelope<TData>> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...init?.headers,
    },
    next: {
      revalidate: 60,
      ...init?.next,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json() as Promise<ApiEnvelope<TData>>;
}

export async function getPlatformOverview(): Promise<PlatformOverview | null> {
  try {
    const envelope = await fetchJson<PlatformOverview>("/api/v1/platform/overview");
    return envelope.data;
  } catch {
    return null;
  }
}

export async function getPaginated<TItem>(
  path: string,
): Promise<PaginatedResponse<TItem> | null> {
  try {
    const envelope = await fetchJson<PaginatedResponse<TItem>>(path);
    return envelope.data;
  } catch {
    return null;
  }
}
