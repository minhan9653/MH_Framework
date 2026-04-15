import type { ApiDefinition } from 'Core';

export type User = {
  id: number;
  name: string;
  email: string;
};

export type CreateUserRequest = {
  name: string;
  email: string;
};

export const samplePageApi = {
  getUsers: {
    method: 'GET',
    url: '/users',
  } as ApiDefinition<void, User[]>,

  getUser: {
    method: 'GET',
    url: '/users/:id',
  } as ApiDefinition<{ id: number }, User>,

  createUser: {
    method: 'POST',
    url: '/users',
  } as ApiDefinition<CreateUserRequest, User>,
};
