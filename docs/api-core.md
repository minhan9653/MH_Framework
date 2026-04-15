# API Core

`src/Core/api-core` provides reusable HTTP and API execution primitives.

## Exports

```ts
import { ApiError, httpClient, createApiExecutor, type ApiDefinition } from 'Core';
```

## httpClient

Low-level HTTP wrapper around `fetch`.

```ts
const users = await httpClient.get<User[]>('/users', { baseUrl: '/api' });
await httpClient.post('/users', { name: 'Alice' }, { baseUrl: '/api' });
```

Features:
- JSON request/response handling
- timeout support via `AbortController`
- unified `ApiError` on failure

## createApiExecutor

Typed executor for endpoint definition objects.

```ts
type User = { id: number; name: string };

const userApi = {
  getOne: { method: 'GET', url: '/users/:id' } as ApiDefinition<{ id: number }, User>,
};

const execute = createApiExecutor({ baseUrl: '/api' });
const user = await execute(userApi.getOne, { id: 42 });
```

Behavior:
- token replacement for `:id` style URLs
- GET payload extras become query string
- throws `ApiError` for non-2xx or transport failures

## Error Handling Pattern

```ts
try {
  const result = await execute(api.getUsers);
} catch (error) {
  if (error instanceof ApiError) {
    console.error(error.status, error.message, error.data);
  }
}
```

## Recommended Boundary

- Keep endpoint definitions close to sample/project domain code.
- Keep `api-core` generic and domain-agnostic.
