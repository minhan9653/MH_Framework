import { useCallback, useMemo, useState } from 'react';
import {
  createApiExecutor,
  type Column,
  type RowId,
  type SidebarItem,
  type TabItem,
} from 'Core';
import { makeRows, SIDEBAR_ITEMS, type SampleRow } from './sampleGrid.data';
import { sampleGridApi } from './sampleGrid.api';

function findSidebarItem(items: SidebarItem[], id: string): SidebarItem | undefined {
  for (const item of items) {
    if (item.id === id) return item;
    if (item.children?.length) {
      const nested = findSidebarItem(item.children, id);
      if (nested) return nested;
    }
  }
  return undefined;
}

function findSidebarLabel(items: SidebarItem[], id: string): string {
  return findSidebarItem(items, id)?.label || id;
}

export function useSampleGrid() {
  const executeApi = useMemo(() => createApiExecutor({ baseUrl: '/api' }), []);

  const [rows, setRows] = useState<SampleRow[]>(() => makeRows(30));
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [nameFilter, setNameFilter] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'active' | 'inactive' | undefined>(undefined);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const columns = useMemo<Array<Column<SampleRow>>>(
    () => [
      { key: 'id', header: 'ID', width: 80, minWidth: 60, sortable: true, align: 'right' },
      { key: 'name', header: 'Name', minWidth: 150, resizable: true, editable: true, sortable: true },
      { key: 'age', header: 'Age', width: 90, minWidth: 70, editable: true, sortable: true, align: 'right' },
      { key: 'email', header: 'Email', minWidth: 220, resizable: true, editable: true, sortable: true },
      { key: 'status', header: 'Status', width: 120, minWidth: 90, sortable: true, align: 'center' },
    ],
    []
  );

  const filteredRows = useMemo(() => {
    const normalized = nameFilter.trim().toLowerCase();

    return rows.filter((row) => {
      if (statusFilter && row.status !== statusFilter) {
        return false;
      }

      if (!normalized) {
        return true;
      }

      return row.name.toLowerCase().includes(normalized) || row.email.toLowerCase().includes(normalized);
    });
  }, [rows, nameFilter, statusFilter]);

  const handleCellChange = useCallback((rowId: RowId, columnKey: keyof SampleRow & string, newValue: string) => {
    setRows((previous) =>
      previous.map((row) => {
        if (row.id !== Number(rowId)) return row;

        if (columnKey === 'age') {
          const parsedAge = Number(newValue);
          return {
            ...row,
            age: Number.isNaN(parsedAge) ? row.age : parsedAge,
          };
        }

        if (columnKey === 'status') {
          const normalized = newValue === 'inactive' ? 'inactive' : 'active';
          return { ...row, status: normalized };
        }

        return {
          ...row,
          [columnKey]: newValue,
        };
      })
    );
  }, []);

  const handleSelectionChange = useCallback((ids: RowId[]) => {
    setSelectedIds(ids.map((value) => Number(value)).filter((value) => !Number.isNaN(value)));
  }, []);

  const handleCreateSample = useCallback(async () => {
    const nextId = rows.length > 0 ? Math.max(...rows.map((row) => row.id)) + 1 : 1;
    const nextRow: SampleRow = {
      id: nextId,
      name: nameFilter || `User ${nextId}`,
      age: 30,
      email: `user${nextId}@example.com`,
      status: statusFilter || 'active',
    };

    setRows((previous) => [nextRow, ...previous]);
    setCreating(true);

    try {
      await executeApi(sampleGridApi.createRow, {
        name: nextRow.name,
        age: nextRow.age,
        email: nextRow.email,
        status: nextRow.status,
      });
    } catch {
      // API failure does not block local playground usage.
    } finally {
      setCreating(false);
    }
  }, [executeApi, nameFilter, rows, statusFilter]);

  const handleDeleteConfirmed = useCallback(async () => {
    if (selectedIds.length === 0) return;

    const removing = new Set(selectedIds);
    setRows((previous) => previous.filter((row) => !removing.has(row.id)));
    setSelectedIds([]);
    setDeleting(true);

    try {
      await executeApi(sampleGridApi.deleteRows, { ids: selectedIds });
    } catch {
      // API failure does not block local playground usage.
    } finally {
      setDeleting(false);
    }
  }, [executeApi, selectedIds]);

  const resetRows = useCallback(() => {
    setRows(makeRows(30));
    setSelectedIds([]);
  }, []);

  const validateName = useCallback((value: string) => {
    if (value.length > 40) {
      setNameError('Name must be 40 characters or less.');
      return;
    }

    setNameError(null);
  }, []);

  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [sidebarSelectedId, setSidebarSelectedId] = useState<string | undefined>(undefined);
  const [tabs, setTabs] = useState<TabItem[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | undefined>(undefined);

  const handleSidebarSelect = useCallback((id: string) => {
    const selectedItem = findSidebarItem(SIDEBAR_ITEMS, id);
    const hasChildren = Boolean(selectedItem?.children && selectedItem.children.length > 0);

    if (hasChildren) {
      setExpandedIds((previous) =>
        previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]
      );
      return;
    }

    setSidebarSelectedId(id);
    setActiveTabId(id);

    setTabs((previous) => {
      if (previous.some((tab) => tab.id === id)) {
        return previous;
      }

      return [
        ...previous,
        {
          id,
          title: findSidebarLabel(SIDEBAR_ITEMS, id),
          closable: true,
        },
      ];
    });
  }, []);

  const handleToggleExpand = useCallback((id: string) => {
    setExpandedIds((previous) =>
      previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]
    );
  }, []);

  const handleTabSelect = useCallback((id: string) => {
    setActiveTabId(id);
    setSidebarSelectedId(id);
  }, []);

  const handleTabClose = useCallback((id: string) => {
    setTabs((previous) => {
      const next = previous.filter((tab) => tab.id !== id);
      setActiveTabId((current) => (current === id ? next[next.length - 1]?.id : current));
      return next;
    });
  }, []);

  const handleCloseAll = useCallback(() => {
    setTabs([]);
    setActiveTabId(undefined);
    setSidebarSelectedId(undefined);
  }, []);

  return {
    rows,
    filteredRows,
    columns,
    selectedIds,
    nameFilter,
    nameError,
    statusFilter,
    creating,
    deleting,
    setNameFilter,
    setStatusFilter,
    handleCellChange,
    handleSelectionChange,
    handleCreateSample,
    handleDeleteConfirmed,
    validateName,
    resetRows,

    sidebarItems: SIDEBAR_ITEMS,
    expandedIds,
    sidebarSelectedId,
    tabs,
    activeTabId,
    handleSidebarSelect,
    handleToggleExpand,
    handleTabSelect,
    handleTabClose,
    handleCloseAll,
  } as const;
}
