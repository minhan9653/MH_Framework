import type { ApiDefinition } from 'Core';
import type { SampleRow } from './sampleGrid.data';

export type CreateSampleRowRequest = {
  name: string;
  age: number;
  email: string;
  status: 'active' | 'inactive';
};

export type DeleteSampleRowsRequest = {
  ids: number[];
};

export const sampleGridApi = {
  createRow: {
    method: 'POST',
    url: '/samples/users',
  } as ApiDefinition<CreateSampleRowRequest, SampleRow>,

  deleteRows: {
    method: 'POST',
    url: '/samples/users/delete',
  } as ApiDefinition<DeleteSampleRowsRequest, { ok: true }>,
};
