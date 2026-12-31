import { getAuthToken, refreshAccessTokenSingleFlight } from "./auth-session";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type QueryParamValue = string | number | boolean | null | undefined;

export type ApiRequestOptions<TBody = unknown> = {
  method?: HttpMethod;
  params?: Record<string, QueryParamValue>;
  body?: TBody;
  headers?: HeadersInit;
  signal?: AbortSignal;
};

export class ApiError extends Error {
  readonly status: number;
  readonly details: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

function buildRequestUrl(url: string, params?: Record<string, QueryParamValue>): string {
  if (!params) return url;
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) {
      search.set(key, String(value));
    }
  }
  const queryString = search.toString();
  if (!queryString) return url;
  return `${url}${url.includes("?") ? "&" : "?"}${queryString}`;
}

function extractErrorMessage(payload: unknown, fallback: string): string {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "error" in payload &&
    typeof (payload as { error?: unknown }).error === "string"
  ) {
    return (payload as { error: string }).error;
  }
  if (
    typeof payload === "object" &&
    payload !== null &&
    "message" in payload &&
    typeof (payload as { message?: unknown }).message === "string"
  ) {
    return (payload as { message: string }).message;
  }
  return fallback;
}

export async function apiRequest<TResponse, TBody = unknown>(
  url: string,
  options: ApiRequestOptions<TBody> = {},
  hasRetried = false
): Promise<TResponse> {
  const { method = "GET", params, body, headers, signal } = options;
  const targetUrl = buildRequestUrl(url, params);

  const requestHeaders = new Headers(headers);
  const hasJsonBody = body !== undefined && !(body instanceof FormData);
  if (hasJsonBody && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  const token = getAuthToken();
  if (token && !requestHeaders.has("Authorization")) {
    requestHeaders.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(targetUrl, {
    method,
    headers: requestHeaders,
    body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
    signal,
  });

  if (response.status === 401 && !hasRetried) {
    const refreshedToken = await refreshAccessTokenSingleFlight();
    if (refreshedToken) {
      return apiRequest<TResponse, TBody>(url, options, true);
    }
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  const contentType = response.headers.get("content-type") ?? "";
  const payload: unknown = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : await response.text().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      extractErrorMessage(payload, `Request failed with status ${response.status}.`),
      response.status,
      payload
    );
  }

  return payload as TResponse;
}

export const http = {
  get: <TResponse>(url: string, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    apiRequest<TResponse>(url, { ...options, method: "GET" }),
  post: <TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    options?: Omit<ApiRequestOptions<TBody>, "method" | "body">
  ) => apiRequest<TResponse, TBody>(url, { ...options, method: "POST", body }),
  put: <TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    options?: Omit<ApiRequestOptions<TBody>, "method" | "body">
  ) => apiRequest<TResponse, TBody>(url, { ...options, method: "PUT", body }),
  patch: <TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    options?: Omit<ApiRequestOptions<TBody>, "method" | "body">
  ) => apiRequest<TResponse, TBody>(url, { ...options, method: "PATCH", body }),
  delete: <TResponse>(url: string, options?: Omit<ApiRequestOptions, "method" | "body">) =>
    apiRequest<TResponse>(url, { ...options, method: "DELETE" }),
};
