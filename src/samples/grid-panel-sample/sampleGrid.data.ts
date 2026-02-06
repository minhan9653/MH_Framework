import type { SidebarItem } from 'Core/navigation';

export type Row = {
  id: number;
  name: string;
  age: number;
  email: string;
  status: string;
};

export function makeRows(count = 60): Row[] {
  const rows: Row[] = [];
  const statuses = ['active', 'inactive'];
  for (let i = 1; i <= count; i++) {
    rows.push({
      id: i,
      name: `User ${i}`,
      age: 20 + (i % 40),
      email: `user${i}@example.com`,
      status: statuses[i % statuses.length],
    });
  }
  return rows;
}

export const SIDEBAR_ITEMS: SidebarItem[] = [
  {
    id: 'overview',
    label: 'Overview',
  },
  {
    id: 'users',
    label: 'Users',
    children: [
      { id: 'users.list', label: 'User List' },
      { id: 'users.create', label: 'Create User' },
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
  },
];
