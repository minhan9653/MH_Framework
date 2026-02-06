import React, { useMemo, useState } from 'react';
import Panel from 'Core/components/Panel';
import DataGrid from 'Core/ui/DataGrid';

/**
 * SampleGridPanel
 * - 목적: `DataGrid`와 `Panel`을 결합한 샘플 패널입니다.
 * - 설명: 로컬에서 생성한 더미 데이터를 표시하며, 셀 편집이 발생하면 부모 상태를 갱신하도록
 *   `onCellChange` 콜백을 사용합니다. 이 파일은 컴포넌트 사용 예시로서 개발 가이드용입니다.
 */

type Row = {
  id: number;
  name: string;
  age: number;
  email: string;
  status: string;
};

function makeRows(count = 60): Row[] {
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

function SampleGridPanel(): JSX.Element {
  const [rows, setRows] = useState<Row[]>(() => makeRows(60));

  const columns = useMemo(
      () => [
      { key: 'id', header: 'ID', width: 80, minWidth: 60, sortable: true },
      { key: 'name', header: 'Name', width: 220, minWidth: 140, resizable: true, editable: true, sortable: true },
      { key: 'age', header: 'Age', width: 100, minWidth: 60, resizable: true, editable: true, align: 'right', sortable: true },
      { key: 'email', header: 'Email', minWidth: 180, editable: true, resizable: true,sortable: true },
      { key: 'status', header: 'Status', width: 120, minWidth: 90, resizable: true, align: 'center', sortable: true },
    ],
    []
  );

  function handleCellChange(rowId: string | number, columnKey: string, newValue: any) {
    // 샘플: 셀 변경 로그와 함께 로컬 상태를 갱신합니다.
    console.log('Cell changed:', { rowId, columnKey, newValue });
    setRows((prev) => prev.map((r) => (r.id === rowId ? { ...r, [columnKey]: newValue } : r)));
  }

  return (
    <div style={{ height: '100%', minHeight: 300 }}>
      <Panel title="Sample Data">
        <div style={{ height: '100%' }}>
          <DataGrid
            columns={columns as any}
            data={rows as any}
            rowKey={'id'}
            onCellChange={handleCellChange}
            selectionMode={'multiple'}
            loading={false}
            noDataMessage={'No rows available'}
            style={{ height: '100%' }}
          />
        </div>
      </Panel>
    </div>
  );
}

export default SampleGridPanel;
