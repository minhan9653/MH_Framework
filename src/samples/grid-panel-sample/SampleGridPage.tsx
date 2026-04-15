import React from 'react';
import {
  Button,
  ComboBox,
  DataGrid,
  Input,
  Label,
  Panel,
  PanelRow,
} from 'Core';
import { STATUS_OPTIONS } from './sampleGrid.data';
import type { SampleGridState } from './types';

export default function SampleGridPage({ state }: { state: SampleGridState }): JSX.Element {
  return (
    <div style={{ height: '100%', minHeight: 420 }}>
      <PanelRow columns="1-2" gap={16}>
        <Panel title="Controls">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Label required tooltip="Sample filter text">Name</Label>
              <div style={{ flex: 1 }}>
                <Input
                  value={state.nameFilter}
                  onValueChange={(value) => {
                    state.setNameFilter(value);
                    state.validateName(value);
                  }}
                  clearable
                  error={state.nameError}
                  helperText={!state.nameError ? 'Type a name or email fragment to filter rows.' : null}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Label tooltip="Filter by status">Status</Label>
              <div style={{ width: 220 }}>
                <ComboBox
                  items={STATUS_OPTIONS.map((option) => ({ ...option }))}
                  valueKey="id"
                  labelKey="label"
                  value={state.statusFilter}
                  onChange={(value) => state.setStatusFilter(value === 'inactive' ? 'inactive' : value === 'active' ? 'active' : undefined)}
                  placeholder="Select status"
                  search
                  clearable
                />
              </div>

              <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    state.setNameFilter('');
                    state.setStatusFilter(undefined);
                  }}
                >
                  Clear
                </Button>

                <Button variant="primary" size="sm" loading={state.creating} onClick={state.handleCreateSample}>
                  Create
                </Button>
              </div>
            </div>
          </div>
        </Panel>

        <Panel
          title="Sample Data"
          actions={
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="ghost" size="sm" onClick={state.resetRows}>
                Reset
              </Button>

              <Button
                variant="secondary"
                size="sm"
                loading={state.deleting}
                onClick={state.handleDeleteConfirmed}
                confirm={{
                  message: `Delete ${state.selectedIds.length} selected rows?`,
                  confirmLabel: 'Delete',
                  cancelLabel: 'Cancel',
                }}
                disabled={state.selectedIds.length === 0}
              >
                Delete ({state.selectedIds.length})
              </Button>
            </div>
          }
        >
          <div style={{ height: '100%' }}>
            <DataGrid
              columns={state.columns}
              data={state.filteredRows}
              rowKey="id"
              onCellChange={state.handleCellChange}
              selectionMode="multiple"
              onSelectionChange={state.handleSelectionChange}
              noDataMessage="No rows available"
              style={{ height: '100%' }}
            />
          </div>
        </Panel>
      </PanelRow>
    </div>
  );
}
