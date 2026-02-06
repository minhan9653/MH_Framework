import { useCallback, useMemo, useState } from 'react';
import { httpClient } from 'Core/api-core';
import type { Row, makeRows as _makeRows } from './sampleGrid.data';
import { makeRows, SIDEBAR_ITEMS } from './sampleGrid.data';
import type { TabItem, SidebarItem } from 'Core/navigation';

export function useSampleGrid() {
  const [rows, setRows] = useState<Row[]>(() => makeRows(60));

  const columns = useMemo(
    () => [
      { key: 'id', header: 'ID', width: 80, minWidth: 60, sortable: true },
      { key: 'name', header: 'Name', width: 220, minWidth: 140, resizable: true, editable: true, sortable: true },
      { key: 'age', header: 'Age', width: 100, minWidth: 60, resizable: true, editable: true, align: 'right', sortable: true },
      { key: 'email', header: 'Email', minWidth: 180, editable: true, resizable: true, sortable: true },
      { key: 'status', header: 'Status', width: 120, minWidth: 90, resizable: true, align: 'center', sortable: true },
    ],
    []
  );

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [nameFilter, setNameFilter] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [statusValue, setStatusValue] = useState<string | undefined>(undefined);
  const [deleting, setDeleting] = useState(false);
  const [creating, setCreating] = useState(false);

  const handleCellChange = useCallback((rowId: string | number, columnKey: string, newValue: any) => {
    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, [columnKey]: newValue } : r)));
  }, []);

  const handleSelectionChange = useCallback((ids: Array<string | number>) => {
    const numeric = ids.map((v) => (typeof v === 'string' ? Number(v) : v)) as number[];
    setSelectedIds(numeric);
  }, []);

  const handleDeleteConfirmed = useCallback(async () => {
    if (selectedIds.length === 0) return;
    const payload = { ids: selectedIds };

    // Optimistic UI
    setRows((prev) => prev.filter((r) => !selectedIds.includes(r.id)));
    setSelectedIds([]);

    setDeleting(true);
    try {
      await httpClient.post('/sample/delete', payload, { timeoutMs: 5000 });
    } catch (err) {
      console.error('Delete API error (sample):', err);
    } finally {
      setDeleting(false);
    }
  }, [selectedIds]);

  const handleCreateSample = useCallback(async () => {
    const newItem = {
      name: nameFilter || `User ${rows.length + 1}`,
      age: 30,
      email: `new${rows.length + 1}@example.com`,
      status: statusValue || 'active',
    };
    setCreating(true);
    const newRow: Row = { id: rows.length + 1, ...newItem } as Row;
    setRows((prev) => [newRow, ...prev]);
    try {
      await httpClient.post('/sample/create', newItem, { timeoutMs: 5000 });
    } catch (err) {
      console.error('Create API error (sample):', err);
    } finally {
      setCreating(false);
    }
  }, [nameFilter, rows.length, statusValue]);

  function validateName(v: string) {
    if (v.length > 40) {
      setNameError('이름이 너무 깁니다 (최대 40자).');
    } else {
      setNameError(null);
    }
  }

  // Navigation state
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [sidebarSelectedId, setSidebarSelectedId] = useState<string | undefined>(undefined);

  const [tabs, setTabs] = useState<TabItem[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | undefined>(undefined);

  function findItemLabel(items: SidebarItem[], id: string): string | undefined {
    for (const it of items) {
      if (it.id === id) return it.label;
      if (it.children) {
        const r = findItemLabel(it.children, id);
        if (r) return r;
      }
    }
    return undefined;
  }

  function findItemById(items: SidebarItem[] | undefined, id: string): SidebarItem | undefined {
    if (!items) return undefined;
    for (const it of items) {
      if (it.id === id) return it;
      if (it.children) {
        const r = findItemById(it.children, id);
        if (r) return r;
      }
    }
    return undefined;
  }

  const handleSidebarSelect = useCallback((id: string) => {
    // If the clicked item has children, toggle expansion instead of opening a tab.
    const item = findItemById(SIDEBAR_ITEMS, id);
    if (item && item.children && item.children.length > 0) {
      // Toggle expand/collapse for parent items
      setExpandedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
      // Do not open a tab for parent nodes that have children
      return;
    }

    // Leaf node: select and open/activate tab
    setSidebarSelectedId(id);
    const exists = tabs.find((t) => t.id === id);
    if (exists) {
      setActiveTabId(id);
      return;
    }
    const title = findItemLabel(SIDEBAR_ITEMS, id) || id;
    const newTab: TabItem = { id, title, closable: true };
    setTabs((prev) => [...prev, newTab]);
    setActiveTabId(id);
  }, [tabs]);

  const handleToggleExpand = useCallback((id: string) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const handleTabSelect = useCallback((id: string) => {
    setActiveTabId(id);
    setSidebarSelectedId(id);
  }, []);

  const handleTabClose = useCallback((id: string) => {
    setTabs((prev) => prev.filter((t) => t.id !== id));
    setActiveTabId((current) => {
      if (current !== id) return current;
      const remaining = tabs.filter((t) => t.id !== id);
      return remaining.length > 0 ? remaining[remaining.length - 1].id : undefined;
    });
  }, [tabs]);

  const handleCloseAll = useCallback(() => {
    setTabs([]);
    setActiveTabId(undefined);
    setSidebarSelectedId(undefined);
  }, []);

  return {
    rows,
    setRows,
    columns,
    selectedIds,
    setSelectedIds,
    nameFilter,
    setNameFilter,
    nameError,
    statusValue,
    setStatusValue,
    deleting,
    creating,
    handleCellChange,
    handleSelectionChange,
    handleDeleteConfirmed,
    handleCreateSample,
    validateName,

    // navigation
    SIDEBAR_ITEMS,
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
