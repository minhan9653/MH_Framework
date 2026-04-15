import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError, createApiExecutor, httpClient, httpRequest, type ApiDefinition } from 'Core';

const mockFetch = vi.fn();

beforeEach(() => {
  vi.stubGlobal('fetch', mockFetch);
});

afterEach(() => {
  vi.restoreAllMocks();
  mockFetch.mockReset();
});

function createJsonResponse(data: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: () => 'application/json' },
    json: () => Promise.resolve(data),
    text: () => Promise.resolve(JSON.stringify(data)),
  } as unknown as Response;
}

describe('ApiError', () => {
  it('stores status and data payload', () => {
    const error = new ApiError('Bad request', 400, { reason: 'invalid' });
    expect(error.name).toBe('ApiError');
    expect(error.status).toBe(400);
    expect(error.data).toEqual({ reason: 'invalid' });
  });
});

describe('httpRequest/httpClient', () => {
  it('executes GET request and returns parsed data', async () => {
    mockFetch.mockResolvedValue(createJsonResponse({ id: 1, name: 'User 1' }));

    const result = await httpRequest<{ id: number; name: string }>('GET', '/api/users/1');

    expect(result).toEqual({ id: 1, name: 'User 1' });
    expect(mockFetch).toHaveBeenCalledWith('/api/users/1', expect.objectContaining({ method: 'GET' }));
  });

  it('throws ApiError on non-2xx response', async () => {
    mockFetch.mockResolvedValue(createJsonResponse({ message: 'Not Found' }, 404));
    await expect(httpClient.get('/api/missing')).rejects.toThrow(ApiError);
  });
});

describe('createApiExecutor', () => {
  it('resolves tokenized URL and appends query string for GET', async () => {
    mockFetch.mockResolvedValue(createJsonResponse([{ id: 1 }]));

    const execute = createApiExecutor({ baseUrl: '/api' });
    const definition: ApiDefinition<{ id: number; page: number }, Array<{ id: number }>> = {
      method: 'GET',
      url: '/items/:id',
    };

    await execute(definition, { id: 42, page: 2 });

    const calledUrl = mockFetch.mock.calls[0][0] as string;
    expect(calledUrl).toContain('/api/items/42');
    expect(calledUrl).toContain('page=2');
  });
});
