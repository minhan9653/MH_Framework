import type { ApiDefinition } from 'Core/api-core';

// 샘플 API 타입들
export type User = {
  id: number;
  name: string;
  email: string;
};

export type CreateUserReq = {
  name: string;
  email: string;
};

export type CreateUserRes = User;

export type UsersListRes = User[];

// API 정의만 포함되어 있으며 실제 HTTP 호출은 executor가 수행합니다.
export const SampleApi: {
  getUsers: ApiDefinition<void, UsersListRes>;
  getUser: ApiDefinition<{ id: number }, User>;
  createUser: ApiDefinition<CreateUserReq, CreateUserRes>;
} = {
  getUsers: {
    method: 'GET',
    url: '/api/users',
  },

  getUser: {
    method: 'GET',
    // 경로 토큰 :id 는 payload를 제공하면 executor가 치환합니다.
    url: '/api/users/:id',
  },

  createUser: {
    method: 'POST',
    url: '/api/users',
  },
};

export default SampleApi;
