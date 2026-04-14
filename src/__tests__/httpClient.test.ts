import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ApiError, httpRequest, httpClient } from 'Core/api-core/httpClient';
import { createApiExecutor } from 'Core/api-core/apiExecutor';
import type { ApiDefinition } from 'Core/api-core/apiExecutor';

// fetch를 모킹합니다.
const mockFetch = vi.fn();
beforeEach(() => {
  vi.stubGlobal('fetch', mockFetch);
});
afterEach(() => {
  vi.restoreAllMocks();
  mockFetch.mockReset();
});

function makeJsonResponse(data: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: () => 'application/json' },
    json: () => Promise.resolve(data),
    text: () => Promise.resolve(JSON.stringify(data)),
  } as unknown as Response;
}

describe('ApiError', () => {
  it('name이 ApiError이다', () => {
    const err = new ApiError('오류 메시지', 400, { code: 'BAD_REQUEST' });
    expect(err.name).toBe('ApiError');
    expect(err.message).toBe('오류 메시지');
    expect(err.status).toBe(400);
    expect(err.data).toEqual({ code: 'BAD_REQUEST' });
  });

  it('Error를 상속한다', () => {
    const err = new ApiError('오류');
    expect(err).toBeInstanceOf(Error);
  });
});

describe('httpRequest', () => {
  it('GET 요청이 성공하면 JSON 데이터를 반환한다', async () => {
    mockFetch.mockResolvedValue(makeJsonResponse({ id: 1, name: '홍길동' }));
    const result = await httpRequest('GET', '/api/users/1');
    expect(result).toEqual({ id: 1, name: '홍길동' });
    expect(mockFetch).toHaveBeenCalledWith('/api/users/1', expect.objectContaining({ method: 'GET' }));
  });

  it('baseUrl이 있으면 URL을 조합한다', async () => {
    mockFetch.mockResolvedValue(makeJsonResponse([]));
    await httpRequest('GET', '/users', null, { baseUrl: 'https://api.example.com' });
    expect(mockFetch).toHaveBeenCalledWith(
      'https://api.example.com/users',
      expect.anything()
    );
  });

  it('서버가 4xx를 반환하면 ApiError를 throw한다', async () => {
    mockFetch.mockResolvedValue(makeJsonResponse({ message: 'Not Found' }, 404));
    await expect(httpRequest('GET', '/api/missing')).rejects.toThrow(ApiError);
  });

  it('네트워크 오류가 발생하면 ApiError를 throw한다', async () => {
    mockFetch.mockRejectedValue(new Error('Failed to fetch'));
    await expect(httpRequest('GET', '/api/fail')).rejects.toThrow(ApiError);
  });
});

describe('httpClient', () => {
  it('get()이 GET 요청을 보낸다', async () => {
    mockFetch.mockResolvedValue(makeJsonResponse({ ok: true }));
    await httpClient.get('/api/test');
    expect(mockFetch).toHaveBeenCalledWith('/api/test', expect.objectContaining({ method: 'GET' }));
  });

  it('post()가 POST 요청을 보낸다', async () => {
    mockFetch.mockResolvedValue(makeJsonResponse({ created: true }));
    await httpClient.post('/api/items', { name: '아이템' });
    expect(mockFetch).toHaveBeenCalledWith(
      '/api/items',
      expect.objectContaining({ method: 'POST' })
    );
  });
});

describe('createApiExecutor', () => {
  it('ApiDefinition을 사용하여 GET 요청을 수행한다', async () => {
    mockFetch.mockResolvedValue(makeJsonResponse([{ id: 1 }]));

    const exec = createApiExecutor({ baseUrl: '/api' });
    const def: ApiDefinition<void, { id: number }[]> = { method: 'GET', url: '/items' };
    const result = await exec(def);

    expect(result).toEqual([{ id: 1 }]);
    expect(mockFetch).toHaveBeenCalledWith('/api/items', expect.objectContaining({ method: 'GET' }));
  });

  it('URL 토큰(:id)을 payload로 치환한다', async () => {
    mockFetch.mockResolvedValue(makeJsonResponse({ id: 42 }));

    const exec = createApiExecutor({ baseUrl: '/api' });
    const def: ApiDefinition<{ id: number }, { id: number }> = { method: 'GET', url: '/items/:id' };
    await exec(def, { id: 42 });

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/items/42'),
      expect.anything()
    );
  });

  it('GET 요청의 남은 payload를 쿼리스트링으로 직렬화한다', async () => {
    mockFetch.mockResolvedValue(makeJsonResponse([]));

    const exec = createApiExecutor({ baseUrl: '/api' });
    const def: ApiDefinition<{ page: number; size: number }, unknown[]> = {
      method: 'GET',
      url: '/items',
    };
    await exec(def, { page: 2, size: 20 });

    const calledUrl = mockFetch.mock.calls[0][0] as string;
    expect(calledUrl).toContain('page=2');
    expect(calledUrl).toContain('size=20');
  });
});
