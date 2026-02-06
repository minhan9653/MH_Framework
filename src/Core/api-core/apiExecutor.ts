import { httpClient, HttpClientOptions, HttpMethod, ApiError } from './httpClient';

/**
 * ApiDefinition
 * - 역할: Panel 등에서 API 엔드포인트를 설명하기 위해 사용하는 간단한 정의 객체입니다.
 * - `url`에는 `/users/:id`처럼 토큰 자리표시자를 포함할 수 있으며, payload로부터 치환됩니다.
 *   토큰으로 사용되지 않은 payload 키는 POST/PUT의 body나 GET의 쿼리 문자열로 사용됩니다.
 */
export type ApiDefinition<Req = any, Res = any> = {
  method: HttpMethod;
  /**
   * url can be a string (may include tokens like :id) or a function that returns a url given the request payload
   */
  url: string | ((payload?: Req) => string);
  options?: Partial<HttpClientOptions>;
};

/**
 * URL 내의 :token 세그먼트를 payload 값으로 치환합니다.
 * 치환된 URL과, 토큰으로 사용되지 않은 나머지 payload 항목들을 함께 반환합니다.
 */
function replaceUrlTokens(path: string, payload?: Record<string, any>): { url: string; remaining: Record<string, any> } {
  const used = new Set<string>();
  const url = path.replace(/:([a-zA-Z0-9_\-]+)/g, (_, key) => {
    const v = payload && Object.prototype.hasOwnProperty.call(payload, key) ? String(payload[key]) : '';
    used.add(key);
    return encodeURIComponent(v);
  });

  const remaining: Record<string, any> = {};
  if (payload) {
    Object.keys(payload).forEach((k) => {
      if (!used.has(k)) remaining[k] = (payload as any)[k];
    });
  }

  return { url, remaining };
}

/**
 * createApiExecutor
 * - 기본 옵션(`baseUrl`, 헤더 등`)을 바인딩한 `execute` 함수를 반환합니다.
 * - `execute`는 ApiDefinition과 선택적 payload를 받아 httpClient로 요청을 수행합니다.
 * - GET 요청은 남은 payload를 쿼리 문자열로 직렬화하고, POST/PUT은 본문으로 전송합니다.
 * - 발생한 오류는 ApiError 형태로 정규화합니다.
 */
export function createApiExecutor(defaultOptions?: HttpClientOptions) {
  return async function execute<Req = any, Res = any>(def: ApiDefinition<Req, Res>, payload?: Req): Promise<Res> {
    const opts: HttpClientOptions = { ...(defaultOptions || {}), ...(def.options || {}) };

    // URL 해석: 함수인 경우 실행하고, 문자열인 경우 토큰 치환을 수행합니다.
    let url: string;
    let remainingPayload: any = payload;
    if (typeof def.url === 'function') {
      url = def.url(payload);
    } else {
      const r = replaceUrlTokens(def.url, payload as any);
      url = r.url;
      remainingPayload = r.remaining;
    }

    try {
      switch (def.method) {
        case 'GET': {
          // build query string from remainingPayload
          const qs = remainingPayload && Object.keys(remainingPayload).length > 0
            ? '?' + new URLSearchParams(Object.entries(remainingPayload).map(([k, v]) => [k, String(v)])).toString()
            : '';
          return await httpClient.get<Res>(url + qs, opts as HttpClientOptions);
        }
        case 'POST':
          return await httpClient.post<Res, Req>(url, remainingPayload, opts as HttpClientOptions);
        case 'PUT':
          return await httpClient.put<Res, Req>(url, remainingPayload, opts as HttpClientOptions);
        case 'DELETE':
          return await httpClient.delete<Res>(url, opts as HttpClientOptions);
        default:
          throw new ApiError('Unsupported method', 0, null);
      }
    } catch (err) {
      // 호출자는 항상 ApiError 인스턴스를 받도록 보장합니다.
      if (err instanceof ApiError) throw err;
      const message = (err && (err as any).message) || 'Unknown API error';
      throw new ApiError(message, (err as any)?.status || 0, (err as any)?.data || null);
    }
  };
}

export type ApiExecutor = ReturnType<typeof createApiExecutor>;
