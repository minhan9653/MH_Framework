# API Core 가이드

`Core/api-core`는 네트워크 호출을 표준화하는 HTTP 추상화 레이어입니다.  
직접 `fetch`를 쓰는 대신 이 모듈을 통해 일관된 오류 처리와 URL 토큰 치환을 활용하세요.

---

## 구성 요소

| 모듈 | 역할 |
|------|------|
| `httpClient` | `fetch` 위의 가벼운 래퍼. GET/POST/PUT/DELETE 메서드 제공 |
| `createApiExecutor` | API 정의(선언)와 실행을 분리. URL 토큰 치환과 쿼리 직렬화 담당 |
| `ApiError` | 모든 HTTP 오류를 통일된 형태로 변환 |
| `ApiDefinition<Req, Res>` | API 엔드포인트를 선언하는 타입 |

---

## httpClient

```ts
import { httpClient } from 'Core';

// GET
const users = await httpClient.get<User[]>('/api/users', { baseUrl: 'https://example.com' });

// POST
const newUser = await httpClient.post<User, CreateUserReq>('/api/users', { name: '홍길동', email: '...' });

// PUT
await httpClient.put('/api/users/1', { name: '홍길동 수정' });

// DELETE
await httpClient.delete('/api/users/1');
```

### 옵션 (HttpClientOptions)

| 옵션 | 타입 | 설명 |
|------|------|------|
| `baseUrl` | `string` | 기본 URL (앞에 붙임) |
| `headers` | `Record<string, string>` | 추가 헤더 |
| `timeoutMs` | `number` | 타임아웃(ms), AbortController 사용 |

---

## ApiError

서버 오류(4xx, 5xx)나 네트워크 오류 모두 `ApiError` 인스턴스로 변환됩니다.

```ts
import { ApiError } from 'Core';

try {
  const data = await httpClient.get('/api/resource');
} catch (err) {
  if (err instanceof ApiError) {
    console.log(err.status);   // HTTP 상태 코드 (e.g. 404)
    console.log(err.data);     // 서버 응답 본문
    console.log(err.message);  // 오류 메시지
  }
}
```

---

## createApiExecutor — API 정의와 실행 분리

### 개념

```
API 정의 파일 (*.api.ts)  →  ApiDefinition 객체
실행기 (createApiExecutor)  →  execute(def, payload)
```

- **정의 파일**: "어떤 엔드포인트가 있는가" 를 선언합니다.
- **실행기**: 정의를 받아 실제 HTTP를 수행합니다.

이 분리로 인해 API 엔드포인트 목록을 한 곳에 모아 관리할 수 있고, 테스트 시 executor를 교체하기 쉽습니다.

### API 정의 작성

```ts
// src/projects/myProject/apis/user.api.ts
import type { ApiDefinition } from 'Core';

export type User = { id: number; name: string; email: string };
export type CreateUserReq = { name: string; email: string };

export const UserApi = {
  // GET /api/users
  getList: {
    method: 'GET',
    url: '/api/users',
  } as ApiDefinition<void, User[]>,

  // GET /api/users/:id  ← :id가 토큰 자리표시자
  getOne: {
    method: 'GET',
    url: '/api/users/:id',
  } as ApiDefinition<{ id: number }, User>,

  // POST /api/users
  create: {
    method: 'POST',
    url: '/api/users',
  } as ApiDefinition<CreateUserReq, User>,
};
```

### API 실행

```ts
import { createApiExecutor } from 'Core';
import { UserApi } from 'projects/myProject/apis/user.api';

// 실행기 생성 (baseUrl 한 번 설정)
const exec = createApiExecutor({ baseUrl: '/api' });

// 목록 조회 (GET /api/users)
const users = await exec(UserApi.getList);

// 단건 조회 (GET /api/users/42) — :id가 자동으로 42로 치환됨
const user = await exec(UserApi.getOne, { id: 42 });

// 생성 (POST /api/users, body: { name, email })
const created = await exec(UserApi.create, { name: '홍길동', email: 'hong@example.com' });
```

### URL 토큰 치환 규칙

- URL에 `:paramName` 형태의 토큰이 있으면 payload에서 해당 키를 꺼내 치환합니다.
- 치환에 사용된 키는 body/querystring에서 제거됩니다.
- GET 요청의 남은 payload는 쿼리스트링으로 변환됩니다.

```ts
// GET /api/items/:id?page=2
const def: ApiDefinition<{ id: number; page: number }, Item> = {
  method: 'GET',
  url: '/api/items/:id',
};
await exec(def, { id: 5, page: 2 });
// → GET /api/items/5?page=2
```

---

## Hook에서의 사용 패턴

API 호출은 Page 컴포넌트가 아니라 Hook에서 수행합니다.

```ts
// src/projects/myProject/hooks/useUserList.ts
import { useState, useEffect } from 'react';
import { createApiExecutor, ApiError } from 'Core';
import { UserApi } from '../apis/user.api';
import type { User } from '../apis/user.api';

const exec = createApiExecutor({ baseUrl: '/api' });

export function useUserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    exec(UserApi.getList)
      .then(setUsers)
      .catch((err) => {
        if (err instanceof ApiError) setError(`오류 ${err.status}: ${err.message}`);
      })
      .finally(() => setLoading(false));
  }, []);

  return { users, loading, error };
}
```
