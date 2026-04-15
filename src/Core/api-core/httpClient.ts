export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export interface HttpClientOptions {
  baseUrl?: string;
  headers?: Record<string, string>;
  timeoutMs?: number;
}

export class ApiError extends Error {
  status?: number;
  data?: unknown;

  constructor(message: string, status?: number, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function buildUrl(baseUrl: string | undefined, path: string): string {
  if (!baseUrl) return path;
  return `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export async function httpRequest<TResponse = unknown, TBody = unknown>(
  method: HttpMethod,
  path: string,
  body?: TBody | null,
  options?: HttpClientOptions
): Promise<TResponse> {
  const url = buildUrl(options?.baseUrl, path);

  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(options?.headers || {}),
  };

  const requestInit: RequestInit = {
    method,
    headers,
  };

  if (body != null && method !== 'GET') {
    if (body instanceof FormData) {
      requestInit.body = body;
    } else {
      headers['Content-Type'] = 'application/json';
      requestInit.body = JSON.stringify(body);
    }
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : undefined;
  let timeout: ReturnType<typeof setTimeout> | undefined;

  if (controller) {
    requestInit.signal = controller.signal;
    if (options?.timeoutMs) {
      timeout = setTimeout(() => controller.abort(), options.timeoutMs);
    }
  }

  let response: Response;

  try {
    response = await fetch(url, requestInit);
  } catch (error: unknown) {
    const typed = error as { name?: string; message?: string };
    if (typed.name === 'AbortError') {
      throw new ApiError('Request aborted (timeout)', 0, null);
    }

    throw new ApiError(typed.message || 'Network error', 0, null);
  } finally {
    if (timeout) clearTimeout(timeout);
  }

  const contentType = response.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');

  let responseData: unknown = null;
  try {
    responseData = isJson ? await response.json() : await response.text();
  } catch {
    responseData = null;
  }

  if (!response.ok) {
    throw new ApiError('HTTP error', response.status, responseData);
  }

  return responseData as TResponse;
}

export const httpClient = {
  get: <TResponse = unknown>(path: string, options?: HttpClientOptions): Promise<TResponse> =>
    httpRequest<TResponse>('GET', path, null, options),

  post: <TResponse = unknown, TBody = unknown>(
    path: string,
    body?: TBody,
    options?: HttpClientOptions
  ): Promise<TResponse> => httpRequest<TResponse, TBody>('POST', path, body ?? null, options),

  put: <TResponse = unknown, TBody = unknown>(
    path: string,
    body?: TBody,
    options?: HttpClientOptions
  ): Promise<TResponse> => httpRequest<TResponse, TBody>('PUT', path, body ?? null, options),

  delete: <TResponse = unknown>(path: string, options?: HttpClientOptions): Promise<TResponse> =>
    httpRequest<TResponse>('DELETE', path, null, options),
};
