import React, { useEffect, useMemo, useRef, useState } from 'react';
import './DataGrid.css';

export type RowId = string | number;
export type ColumnKey<T extends Record<string, unknown>> = Extract<keyof T, string>;

export type Column<T extends Record<string, unknown>> = {
  key: ColumnKey<T>;
  header: string;
  width?: number;
  minWidth?: number;
  resizable?: boolean;
  editable?: boolean;
  sortable?: boolean;
  sortFn?: (left: unknown, right: unknown, leftRow: T, rightRow: T) => number;
  align?: 'left' | 'center' | 'right';
  render?: (value: unknown, row: T) => React.ReactNode;
};

export type DataGridProps<T extends Record<string, unknown>> = {
  columns: Array<Column<T>>;
  data: T[];
  rowKey: ColumnKey<T>;
  onCellChange?: (rowId: RowId, columnKey: ColumnKey<T>, newValue: string) => void;
  selectionMode?: 'single' | 'multiple' | 'none';
  onSelectionChange?: (selected: RowId[]) => void;
  loading?: boolean;
  noDataMessage?: string;
  className?: string;
  style?: React.CSSProperties;
};

type SortState<T extends Record<string, unknown>> = {
  key: ColumnKey<T>;
  dir: 'asc' | 'desc';
};

type EditingState<T extends Record<string, unknown>> = {
  id: RowId;
  key: ColumnKey<T>;
  value: string;
};

function defaultCompare(left: unknown, right: unknown): number {
  if (left == null && right == null) return 0;
  if (left == null) return -1;
  if (right == null) return 1;

  if (typeof left === 'number' && typeof right === 'number') {
    return left - right;
  }

  const leftNumber = Number(left);
  const rightNumber = Number(right);
  if (!Number.isNaN(leftNumber) && !Number.isNaN(rightNumber)) {
    return leftNumber - rightNumber;
  }

  return String(left).localeCompare(String(right));
}

function normalizeWidth<T extends Record<string, unknown>>(column: Column<T>): number {
  if (typeof column.width === 'number') return column.width;
  return column.minWidth || 120;
}

function toRowId(value: unknown): RowId {
  if (typeof value === 'string' || typeof value === 'number') {
    return value;
  }
  return String(value ?? '');
}

export default function DataGrid<T extends Record<string, unknown>>({
  columns,
  data,
  rowKey,
  onCellChange,
  selectionMode = 'none',
  onSelectionChange,
  loading = false,
  noDataMessage = 'No data',
  className,
  style,
}: DataGridProps<T>): JSX.Element {
  const [localData, setLocalData] = useState<T[]>(data || []);
  const [sorts, setSorts] = useState<Array<SortState<T>>>([]);
  const [selected, setSelected] = useState<RowId[]>([]);
  const [editing, setEditing] = useState<EditingState<T> | null>(null);

  const resizeRef = useRef<{ key: ColumnKey<T>; startX: number; startWidth: number; minWidth: number } | null>(null);

  const [columnWidths, setColumnWidths] = useState<Record<string, number>>(() =>
    columns.reduce<Record<string, number>>((acc, column) => {
      acc[column.key] = normalizeWidth(column);
      return acc;
    }, {})
  );

  useEffect(() => {
    setLocalData(data || []);
  }, [data]);

  useEffect(() => {
    setColumnWidths((previous) => {
      const next: Record<string, number> = {};
      columns.forEach((column) => {
        next[column.key] = previous[column.key] ?? normalizeWidth(column);
      });
      return next;
    });
  }, [columns]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!resizeRef.current) return;
      const delta = event.clientX - resizeRef.current.startX;
      const { key, startWidth, minWidth } = resizeRef.current;

      setColumnWidths((previous) => ({
        ...previous,
        [key]: Math.max(minWidth, startWidth + delta),
      }));
    };

    const handleMouseUp = () => {
      resizeRef.current = null;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  useEffect(() => {
    onSelectionChange?.(selected);
  }, [selected, onSelectionChange]);

  const gridTemplateColumns = useMemo(() => {
    return columns
      .map((column) => {
        const width = columnWidths[column.key] ?? normalizeWidth(column);
        const minWidth = column.minWidth || 60;
        return `${Math.max(width, minWidth)}px`;
      })
      .join(' ');
  }, [columns, columnWidths]);

  const displayedData = useMemo(() => {
    if (sorts.length === 0) return localData;

    const columnMap = new Map(columns.map((column) => [column.key, column]));
    const sorted = [...localData];

    sorted.sort((leftRow, rightRow) => {
      for (const sort of sorts) {
        const column = columnMap.get(sort.key);
        const leftValue = leftRow[sort.key];
        const rightValue = rightRow[sort.key];

        const result = column?.sortFn
          ? column.sortFn(leftValue, rightValue, leftRow, rightRow)
          : defaultCompare(leftValue, rightValue);

        if (result !== 0) {
          return sort.dir === 'asc' ? result : -result;
        }
      }

      return 0;
    });

    return sorted;
  }, [columns, localData, sorts]);

  const startResize = (column: Column<T>, clientX: number) => {
    resizeRef.current = {
      key: column.key,
      startX: clientX,
      startWidth: columnWidths[column.key] ?? normalizeWidth(column),
      minWidth: column.minWidth || 60,
    };

    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  };

  const toggleSort = (column: Column<T>, event?: React.MouseEvent) => {
    if (!column.sortable) return;

    const isMultiSort = Boolean(event?.shiftKey || event?.ctrlKey);

    setSorts((previous) => {
      const index = previous.findIndex((item) => item.key === column.key);

      if (!isMultiSort) {
        if (index === -1) return [{ key: column.key, dir: 'asc' }];
        if (previous[index].dir === 'asc') return [{ key: column.key, dir: 'desc' }];
        return [];
      }

      if (index === -1) {
        return [...previous, { key: column.key, dir: 'asc' }];
      }

      const current = previous[index];
      if (current.dir === 'asc') {
        const copy = [...previous];
        copy[index] = { ...current, dir: 'desc' };
        return copy;
      }

      return previous.filter((item) => item.key !== column.key);
    });
  };

  const beginEdit = (rowId: RowId, column: Column<T>, value: unknown) => {
    if (!column.editable) return;
    setEditing({ id: rowId, key: column.key, value: String(value ?? '') });
  };

  const commitEdit = () => {
    if (!editing) return;

    setLocalData((previous) =>
      previous.map((row) => {
        const id = toRowId(row[rowKey]);
        if (id !== editing.id) return row;

        return {
          ...row,
          [editing.key]: editing.value,
        };
      })
    );

    onCellChange?.(editing.id, editing.key, editing.value);
    setEditing(null);
  };

  const handleRowClick = (event: React.MouseEvent, row: T) => {
    if (selectionMode === 'none') return;

    const id = toRowId(row[rowKey]);

    if (selectionMode === 'single') {
      setSelected([id]);
      return;
    }

    const toggle = event.ctrlKey || event.metaKey;
    if (toggle) {
      setSelected((previous) =>
        previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]
      );
      return;
    }

    setSelected([id]);
  };

  return (
    <div className={['datagrid', className].filter(Boolean).join(' ')} style={style}>
      <div className="datagrid-scroll">
        <div className="datagrid-table" style={{ minWidth: 'max-content' }}>
          <div className="datagrid-header" style={{ gridTemplateColumns }}>
            {columns.map((column) => {
              const sortIndex = sorts.findIndex((sort) => sort.key === column.key);
              const sortEntry = sortIndex >= 0 ? sorts[sortIndex] : undefined;

              return (
                <div
                  key={column.key}
                  className="datagrid-header-cell"
                  style={{ textAlign: column.align || 'left', cursor: column.sortable ? 'pointer' : 'default' }}
                  onClick={(event) => toggleSort(column, event)}
                >
                  <div className="datagrid-header-inner">
                    <span className="datagrid-header-text">
                      {column.header}
                      {sortEntry ? (
                        <span className="datagrid-sort-indicator">
                          <span aria-hidden>{sortEntry.dir === 'asc' ? '▲' : '▼'}</span>
                          {sorts.length > 1 ? <span className="datagrid-sort-order">{sortIndex + 1}</span> : null}
                        </span>
                      ) : null}
                    </span>

                    {column.resizable ? (
                      <div
                        className="datagrid-resizer"
                        onMouseDown={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          startResize(column, event.clientX);
                        }}
                        role="separator"
                        aria-orientation="vertical"
                        onClick={(event) => event.stopPropagation()}
                      />
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="datagrid-body">
            {loading ? (
              <div className="datagrid-overlay">
                <div className="datagrid-spinner" />
              </div>
            ) : null}

            {!loading && displayedData.length === 0 ? (
              <div className="datagrid-empty">{noDataMessage}</div>
            ) : (
              displayedData.map((row) => {
                const id = toRowId(row[rowKey]);
                const isSelected = selected.includes(id);

                return (
                  <div
                    key={String(id)}
                    className={['datagrid-row', isSelected ? 'datagrid-row--selected' : ''].filter(Boolean).join(' ')}
                    onClick={(event) => handleRowClick(event, row)}
                    role="row"
                    style={{ gridTemplateColumns }}
                  >
                    {columns.map((column) => {
                      const value = row[column.key];
                      const isEditingCell = editing?.id === id && editing.key === column.key;

                      return (
                        <div
                          key={column.key}
                          className="datagrid-cell"
                          style={{ textAlign: column.align || 'left' }}
                          onDoubleClick={() => beginEdit(id, column, value)}
                          onClick={() => beginEdit(id, column, value)}
                        >
                          {isEditingCell ? (
                            <input
                              className="datagrid-input"
                              autoFocus
                              value={editing.value}
                              onChange={(event) =>
                                setEditing((previous) =>
                                  previous ? { ...previous, value: event.target.value } : previous
                                )
                              }
                              onKeyDown={(event) => {
                                if (event.key === 'Enter') commitEdit();
                                if (event.key === 'Escape') setEditing(null);
                              }}
                              onBlur={commitEdit}
                            />
                          ) : (
                            <div className="datagrid-cell-value">{column.render ? column.render(value, row) : String(value ?? '')}</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
