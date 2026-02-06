/**
 * 간단한 fetch 기반 HTTP 클라이언트 유틸리티
 * - `fetch` 위에 가벼운 추상 레이어를 제공하며 JSON 처리, AbortController 기반 타임아웃,
 *   일관된 `ApiError` 형태로 오류를 노출합니다.
 * - 의존성을 최소화하여 Panel 등 다양한 모듈에서 재사용하기 용이하도록 설계되었습니다.
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export interface HttpClientOptions {
  baseUrl?: string;
  headers?: Record<string, string>;
  timeoutMs?: number;
}

export class ApiError extends Error {
  status?: number;
  data?: any;
  constructor(message: string, status?: number, data?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function buildUrl(base: string | undefined, path: string) {
  if (!base) return path;
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export async function httpRequest<T = any, B = any>(
  method: HttpMethod,
  path: string,
  body?: B | null,
  options?: HttpClientOptions
): Promise<T> {
  const url = buildUrl(options?.baseUrl, path);

  const headers: Record<string, string> = {
    'Accept': 'application/json',
    ...(options?.headers || {}),
  };

  const init: RequestInit = { method, headers };

  if (body != null && method !== 'GET') {
    if (body instanceof FormData) {
      // FormData는 브라우저가 Content-Type을 설정하도록 둡니다.
      (init as any).body = body;
    } else {
      headers['Content-Type'] = 'application/json';
      (init as any).body = JSON.stringify(body);
    }
  }

  // 간단한 타임아웃 지원 (AbortController 사용)
  let timer: any;
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : undefined;
  if (controller) {
    init.signal = controller.signal as any;
    if (options?.timeoutMs) {
      timer = setTimeout(() => controller.abort(), options.timeoutMs);
    }
  }

  let res: Response;
  try {
    res = await fetch(url, init);
  } catch (err: any) {
    if (err.name === 'AbortError') throw new ApiError('Request aborted (timeout)', 0, null);
    throw new ApiError(err?.message || 'Network error', 0, null);
  } finally {
    if (timer) clearTimeout(timer);
  }

  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');

  let data: any = null;
  try {
    data = isJson ? await res.json() : await res.text();
  } catch (e) {
    // 파싱 오류는 무시하고 data를 null로 둡니다.
    data = null;
  }

  if (!res.ok) {
    throw new ApiError('HTTP error', res.status, data);
  }

  return data as T;
}

export const httpClient = {
  get: <T = any>(path: string, options?: HttpClientOptions) => httpRequest<T>('GET', path, null, options),
  post: <T = any, B = any>(path: string, body?: B, options?: HttpClientOptions) => httpRequest<T, B>('POST', path, body || null, options),
  put: <T = any, B = any>(path: string, body?: B, options?: HttpClientOptions) => httpRequest<T, B>('PUT', path, body || null, options),
  delete: <T = any>(path: string, options?: HttpClientOptions) => httpRequest<T>('DELETE', path, null, options),
};
