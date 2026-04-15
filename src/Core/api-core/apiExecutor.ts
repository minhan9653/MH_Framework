import { ApiError, httpClient, type HttpClientOptions, type HttpMethod } from './httpClient';

export type Primitive = string | number | boolean | null | undefined;
export type ApiPayload = Record<string, Primitive>;

export type ApiDefinition<Req = unknown, Res = unknown> = {
  method: HttpMethod;
  url: string | ((payload?: Req) => string);
  options?: Partial<HttpClientOptions>;
};

function replaceUrlTokens(path: string, payload?: ApiPayload): { url: string; remaining: ApiPayload } {
  const used = new Set<string>();

  const url = path.replace(/:([a-zA-Z0-9_-]+)/g, (_, key: string) => {
    const value = payload?.[key];
    used.add(key);
    return encodeURIComponent(String(value ?? ''));
  });

  const remaining: ApiPayload = {};
  if (payload) {
    Object.entries(payload).forEach(([key, value]) => {
      if (!used.has(key)) {
        remaining[key] = value;
      }
    });
  }

  return { url, remaining };
}

function toQueryString(payload: ApiPayload): string {
  const entries = Object.entries(payload).filter(([, value]) => value !== undefined);
  if (entries.length === 0) return '';

  const params = new URLSearchParams(entries.map(([key, value]) => [key, String(value)]));
  return `?${params.toString()}`;
}

export function createApiExecutor(defaultOptions?: HttpClientOptions) {
  return async function execute<Req = unknown, Res = unknown>(
    definition: ApiDefinition<Req, Res>,
    payload?: Req
  ): Promise<Res> {
    const options: HttpClientOptions = {
      ...(defaultOptions || {}),
      ...(definition.options || {}),
    };

    let url: string;
    let bodyOrQueryPayload: ApiPayload = {};

    if (typeof definition.url === 'function') {
      url = definition.url(payload);
      if (payload && typeof payload === 'object') {
        bodyOrQueryPayload = payload as ApiPayload;
      }
    } else {
      const replaced = replaceUrlTokens(definition.url, (payload as ApiPayload) || undefined);
      url = replaced.url;
      bodyOrQueryPayload = replaced.remaining;
    }

    try {
      switch (definition.method) {
        case 'GET':
          return await httpClient.get<Res>(url + toQueryString(bodyOrQueryPayload), options);
        case 'POST':
          return await httpClient.post<Res, ApiPayload>(url, bodyOrQueryPayload, options);
        case 'PUT':
          return await httpClient.put<Res, ApiPayload>(url, bodyOrQueryPayload, options);
        case 'DELETE':
          return await httpClient.delete<Res>(url, options);
        default:
          throw new ApiError('Unsupported method', 0, null);
      }
    } catch (error: unknown) {
      if (error instanceof ApiError) {
        throw error;
      }

      const typed = error as { message?: string; status?: number; data?: unknown };
      throw new ApiError(typed.message || 'Unknown API error', typed.status || 0, typed.data || null);
    }
  };
}

export type ApiExecutor = ReturnType<typeof createApiExecutor>;
