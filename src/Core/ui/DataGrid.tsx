import React, { useEffect, useRef, useState } from 'react';
import './DataGrid.css';

/**
 * DataGrid
 * - 목적: Panel 내부에서 표 형태 데이터를 렌더링하기 위한 경량 재사용 가능한 그리드 컴포넌트입니다.
 * - 기능: 컬럼 리사이징, 인라인 편집, 단일/복수 선택, 클라이언트 측 정렬, 고정 헤더, 로딩 오버레이 등.
 * - 참고:
 *   - 정렬은 현재 제공된 `data`에 대해 클라이언트에서 수행됩니다. 대규모 데이터셋의 경우
 *     서버 측 정렬을 사용하여 정렬된 `data`를 전달하는 것을 권장합니다.
 *   - 이 컴포넌트는 UI에 집중하며 자체적으로 데이터 페칭을 수행하지 않습니다.
 */

export type Column<T = any> = {
  key: string;
  header: string;
  width?: number; // 권장 단위: px
  minWidth?: number; // 최소 너비(px)
  resizable?: boolean;
  editable?: boolean;
  sortable?: boolean;
  /**
   * 선택적 커스텀 비교 함수입니다. 두 셀 값을 비교하여 Array.prototype.sort 규약(음수/0/양수)을 따릅니다.
   */
  sortFn?: (a: any, b: any) => number;
  align?: 'left' | 'center' | 'right';
};

type DataGridProps<T = any> = {
  columns: Column<T>[];
  data: T[];
  rowKey: string;
  onCellChange?: (rowId: string | number, columnKey: string, newValue: any) => void;
  selectionMode?: 'single' | 'multiple' | 'none';
  onSelectionChange?: (selected: Array<string | number>) => void;
  loading?: boolean;
  noDataMessage?: string;
  className?: string;
  style?: React.CSSProperties;
};

function DataGrid<T = any>(props: DataGridProps<T>) {
  const {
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
  } = props;

  const [localData, setLocalData] = useState<T[]>(data || []);
  useEffect(() => setLocalData(data || []), [data]);

  // 컬럼 너비 상태(px 단위). 초기값은 컬럼 정의의 width 또는 minWidth에서 가져옵니다.
  const normalizeWidth = (col: Column) => (typeof col.width === 'number' ? col.width : col.minWidth || 120);
  const initialWidths = columns.reduce<Record<string, number>>((acc, col) => {
    acc[col.key] = normalizeWidth(col);
    return acc;
  }, {});
  const [colWidths, setColWidths] = useState<Record<string, number>>(initialWidths);
  useEffect(() => {
    setColWidths((prev) => {
      const next: Record<string, number> = {};
      columns.forEach((col) => {
        next[col.key] = prev[col.key] ?? normalizeWidth(col);
      });
      return next;
    });
  }, [columns]);

  // 리사이징 관련 상태/참조
  const resizeRef = useRef<{ key: string; startX: number; startWidth: number; minWidth: number } | null>(null);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      if (!resizeRef.current) return;
      const delta = e.clientX - resizeRef.current.startX;
      const { key, minWidth, startWidth } = resizeRef.current;
      setColWidths((prev) => {
        const newWidth = Math.max(minWidth, startWidth + delta);
        return { ...prev, [key]: newWidth };
      });
    }

    function onUp() {
      resizeRef.current = null;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
  }, []);

  // 편집 상태
  // - currently active cell: 편집 중인 셀의 행 id, 컬럼 key, 현재 입력값을 보관합니다.
  // - non-null일 때 해당 셀에 <input>이 렌더링 됩니다.
  const [editing, setEditing] = useState<{ id: string | number; key: string; value: any } | null>(null);

  // 정렬 상태
  // - 다중 컬럼 정렬을 지원합니다(Shift/Ctrl 클릭으로 다중 정렬 추가/제거).
  const [sorts, setSorts] = useState<Array<{ key: string; dir: 'asc' | 'desc' }>>([]);

  // 선택 상태
  // - 선택된 행 id들의 목록입니다. selectionMode에 따라 동작이 달라집니다 (single/multiple/none).
  const [selected, setSelected] = useState<Array<string | number>>([]);

  useEffect(() => onSelectionChange && onSelectionChange(selected), [selected]);

  // 헬퍼 값/함수
  const gridTemplate = columns
    .map((col) => {
      const width = colWidths[col.key] ?? normalizeWidth(col);
      const minWidth = col.minWidth || 60;
      return `${Math.max(width, minWidth)}px`;
    })
    .join(' ');
  const gridStyle = { gridTemplateColumns: gridTemplate };

  function defaultCompare(a: any, b: any) {
    if (a == null && b == null) return 0;
    if (a == null) return -1;
    if (b == null) return 1;
    const ta = typeof a;
    const tb = typeof b;
    if (ta === 'number' && tb === 'number') return a - b;
    const na = Number(a);
    const nb = Number(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
    return String(a).localeCompare(String(b));
  }

  /**
   * 컬럼 정렬 토글 함수
   * - 일반 클릭: 단일 컬럼 정렬을 설정(asc -> desc -> 해제)합니다.
   * - Shift/Ctrl 클릭: 기존 정렬 목록을 유지하면서 다중 컬럼 정렬을 추가/수정/제거합니다.
   */
  function handleSortToggle(columnKey: string, col?: Column, e?: React.MouseEvent) {
    if (!col || !col.sortable) return;
    const shift = !!(e && (e.shiftKey || e.ctrlKey));
    setSorts((prev) => {
      const idx = prev.findIndex((s) => s.key === columnKey);
      if (!shift) {
        // 단일 정렬 동작
        if (idx === -1) return [{ key: columnKey, dir: 'asc' }];
        const cur = prev[idx];
        if (cur.dir === 'asc') return [{ key: columnKey, dir: 'desc' }];
        return []; // 정렬 해제
      }
      // Shift/Ctrl 클릭: 다중 정렬 토글/순환 동작 (없음 -> asc -> desc -> 없음)
      if (idx === -1) return [...prev, { key: columnKey, dir: 'asc' }];
      const cur = prev[idx];
      if (cur.dir === 'asc') {
        const copy = [...prev];
        copy[idx] = { ...cur, dir: 'desc' };
        return copy;
      }
      // cur.dir === 'desc' 이면 목록에서 제거
      return prev.filter((s) => s.key !== columnKey);
    });
  }

  // displayedData: localData에 대해 현재 설정된 정렬(sorts)을 적용한 결과를 메모이즈하여 반환합니다.
  const displayedData = React.useMemo(() => {
    if (!sorts || sorts.length === 0) return localData;
    const colsByKey = new Map(columns.map((c) => [c.key, c]));
    const arr = [...localData];
    arr.sort((r1: any, r2: any) => {
      for (const s of sorts) {
        const col = colsByKey.get(s.key) as Column | undefined;
        const v1 = r1[s.key];
        const v2 = r2[s.key];
        let cmp = 0;
        if (col?.sortFn) cmp = col.sortFn(v1, v2);
        else cmp = defaultCompare(v1, v2);
        if (cmp !== 0) return s.dir === 'asc' ? cmp : -cmp;
      }
      return 0;
    });
    return arr;
  }, [localData, sorts, columns]);

  // 컬럼 리사이즈를 시작합니다. 실제 크기 변경은 외부의 mousemove/mouseup 리스너에서 수행되고 정리됩니다.
  function startResize(col: Column, clientX: number) {
    const current = colWidths[col.key] ?? normalizeWidth(col);
    const minWidth = col.minWidth || 60;
    resizeRef.current = {
      key: col.key,
      startX: clientX,
      startWidth: current,
      minWidth,
    };
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
  }

  function beginEdit(rowId: any, col: Column, value: any) {
    // 특정 셀을 편집 모드로 전환합니다. 실제 변경은 commitEdit 호출 시 부모에게 통지됩니다.
    if (!col.editable) return;
    setEditing({ id: rowId, key: col.key, value });
  }

  function commitEdit() {
    // 편집 내용을 로컬 데이터에 적용하고, 부모 컴포넌트에 변경을 통지합니다.
    if (!editing) return;
    const { id, key, value } = editing;
    setLocalData((prev) => prev.map((r: any) => (r[rowKey] === id ? { ...r, [key]: value } : r)));
    onCellChange && onCellChange(id, key, value);
    setEditing(null);
  }

  function cancelEdit() {
    setEditing(null);
  }

  function onRowClick(e: React.MouseEvent, row: any) {
    // 설정된 selectionMode에 따라 행 선택을 처리합니다.
    if (selectionMode === 'none') return;
    const id = row[rowKey];
    if (selectionMode === 'single') {
      setSelected([id]);
      return;
    }
    // 다중 선택 모드: Ctrl/Cmd 클릭은 토글, 일반 클릭은 해당 행만 선택합니다.
    const isToggle = e.ctrlKey || e.metaKey;
    if (isToggle) {
      setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    } else {
      setSelected([id]);
    }
  }

  return (
    <div className={['datagrid', className].filter(Boolean).join(' ')} style={style}>
      <div className="datagrid-scroll">
        <div className="datagrid-table" style={{ minWidth: 'max-content' }}>
          <div className="datagrid-header" style={gridStyle}>
        {columns.map((col, idx) => {
          const sortIndex = sorts.findIndex((s) => s.key === col.key);
          const isSorted = sortIndex !== -1;
          const sortEntry = sorts[sortIndex];
          const renderIcon = (dir?: 'asc' | 'desc') => (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              {dir === 'asc' ? (
                <path d="M6 15l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          );
          return (
            <div
              key={col.key}
              className="datagrid-header-cell"
              style={{ textAlign: col.align || 'left', cursor: col.sortable ? 'pointer' : 'default' }}
              onClick={(e) => handleSortToggle(col.key, col, e)}
            >
              <div className="datagrid-header-inner">
                <span className="datagrid-header-text">
                  {col.header}
                  {isSorted ? (
                    <span className="datagrid-sort-indicator">
                      {renderIcon(sortEntry?.dir)}
                      {sorts.length > 1 ? <span className="datagrid-sort-order">{sortIndex + 1}</span> : null}
                    </span>
                  ) : null}
                </span>
                {col.resizable ? (
                  <div
                    className="datagrid-resizer"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      startResize(col, e.clientX);
                    }}
                    role="separator"
                    aria-orientation="vertical"
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : null}
              </div>
            </div>
          );
        })}
          </div>

          <div className="datagrid-body">
        {loading && (
          <div className="datagrid-overlay">
            <div className="datagrid-spinner" />
          </div>
        )}
        {displayedData.length === 0 && !loading ? (
          <div className="datagrid-empty">{noDataMessage}</div>
        ) : (
          displayedData.map((row: any) => {
            const id = row[rowKey];
            const isSelected = selected.includes(id);
            return (
              <div
                key={id}
                className={["datagrid-row", isSelected ? 'datagrid-row--selected' : ''].join(' ')}
                onClick={(e) => onRowClick(e, row)}
                role="row"
                style={gridStyle}
              >
                {columns.map((col) => {
                  const cellValue = row[col.key];
                  const editingThis = editing && editing.id === id && editing.key === col.key;
                  return (
                    <div
                      key={col.key}
                      className="datagrid-cell"
                      style={{ textAlign: col.align || 'left' }}
                      onDoubleClick={() => beginEdit(id, col, cellValue)}
                      onClick={(e) => {
                        // 단일 클릭으로도 편집을 시작할 수 있게 처리합니다.
                        if (col.editable) {
                          beginEdit(id, col, cellValue);
                        }
                      }}
                    >
                      {editingThis ? (
                        <input
                          className="datagrid-input"
                          autoFocus
                          value={editing.value}
                          onChange={(e) => setEditing((prev) => (prev ? { ...prev, value: e.target.value } : prev))}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') commitEdit();
                            if (e.key === 'Escape') cancelEdit();
                          }}
                          onBlur={() => commitEdit()}
                        />
                      ) : (
                        <div className="datagrid-cell-value">{String(cellValue ?? '')}</div>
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

export default DataGrid;
