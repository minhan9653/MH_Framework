import type { SidebarItem } from 'Core';

export type SampleRow = {
  id: number;
  name: string;
  age: number;
  email: string;
  status: 'active' | 'inactive';
};

export function makeRows(count = 30): SampleRow[] {
  const rows: SampleRow[] = [];

  for (let id = 1; id <= count; id += 1) {
    rows.push({
      id,
      name: `User ${id}`,
      age: 20 + (id % 35),
      email: `user${id}@example.com`,
      status: id % 2 === 0 ? 'active' : 'inactive',
    });
  }

  return rows;
}

export const STATUS_OPTIONS = [
  { id: 'active', label: 'Active' },
  { id: 'inactive', label: 'Inactive' },
] as const;

export const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: 'overview', label: 'Overview' },
  {
    id: 'users',
    label: 'Users',
    children: [
      { id: 'users.list', label: 'User List' },
      { id: 'users.create', label: 'Create User' },
    ],
  },
  { id: 'reports', label: 'Reports' },
];
