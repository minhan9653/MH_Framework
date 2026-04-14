import React from 'react';
import Panel from 'Core/components/Panel';
import PanelRow from 'Core/layouts/PanelRow';
import DataGrid from 'Core/ui/DataGrid';
import { Button, Label, TextInput, ComboBox } from 'Core/controls';
import type { ReturnTypeOfHook } from './types';
import { makeRows } from './sampleGrid.data';

export default function SampleGridPage({ s }: { s: ReturnTypeOfHook }): JSX.Element {

  return (
    <div style={{ height: '100%', minHeight: 420 }}>
      <PanelRow columns="1-2" gap={16}>
        <Panel title="Controls">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Label required tooltip="샘플 이름을 입력하세요">Name</Label>
              <div style={{ flex: 1 }}>
                <TextInput
                  value={s.nameFilter}
                  onValueChange={(v) => {
                    s.setNameFilter(v);
                    s.validateName(v);
                  }}
                  clearable
                  error={s.nameError}
                  helperText={!s.nameError ? '검색어나 새 항목 이름으로 사용됩니다.' : null}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Label tooltip="상태를 선택하세요">Status</Label>
              <div style={{ width: 220 }}>
                <ComboBox
                  items={[{ id: 'active', label: 'Active' }, { id: 'inactive', label: 'Inactive' }]}
                  valueKey="id"
                  labelKey="label"
                  value={s.statusValue}
                  onChange={(v) => s.setStatusValue(v)}
                  placeholder="Select status"
                  search
                  clearable
                />
              </div>

              <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                <Button variant="ghost" size="sm" onClick={() => { s.setNameFilter(''); s.setStatusValue(undefined); }}>
                  Clear
                </Button>

                <Button variant="secondary" size="sm" onClick={() => { console.log('Filter action (UI-only)', { nameFilter: s.nameFilter, status: s.statusValue }); }}>
                  Apply
                </Button>

                <Button variant="primary" size="sm" loading={s.creating} onClick={s.handleCreateSample}>
                  Create
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Label tooltip="비활성화된 콤보박스 예시">Disabled Combo</Label>
              <div style={{ width: 220 }}>
                <ComboBox
                  items={[{ id: 1, label: 'One' }, { id: 2, label: 'Two' }]}
                  value={undefined}
                  onChange={() => {}}
                  placeholder="Disabled"
                  disabled
                />
              </div>
            </div>
          </div>
        </Panel>

        <Panel
          title="Sample Data"
          actions={
            <div style={{ display: 'flex', gap: 8 }}>
                <Button variant="ghost" size="sm" onClick={() => { s.setRows(makeReset()); }}>
                Reset
              </Button>

              <Button variant="secondary" size="sm" onClick={() => { console.log('Log selected IDs:', s.selectedIds); }}>
                Log Selection
              </Button>

              <Button variant="primary" size="sm" loading={s.deleting} onClick={() => { if (window.confirm('선택한 행을 삭제하시겠습니까?')) s.handleDeleteConfirmed(); }}>
                Delete ({s.selectedIds.length})
              </Button>
            </div>
          }
        >
          <div style={{ height: '100%' }}>
            <DataGrid
              columns={s.columns as any}
              data={s.rows as any}
              rowKey={'id'}
              onCellChange={s.handleCellChange}
              selectionMode={'multiple'}
              onSelectionChange={s.handleSelectionChange}
              loading={false}
              noDataMessage={'No rows available'}
              style={{ height: '100%' }}
            />
          </div>
        </Panel>
      </PanelRow>
    </div>
  );
}

function makeReset() {
  return makeRows(60);
}
