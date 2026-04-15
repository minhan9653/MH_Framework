import React from 'react';
import { DashboardLayout, Sidebar, TabBar } from 'Core';
import SampleGridPage from './SampleGridPage';
import { useSampleGrid } from './useSampleGrid';

export default function SampleGridShell(): JSX.Element {
  const state = useSampleGrid();

  return (
    <DashboardLayout style={{ height: '100%' }}>
      <div style={{ height: '100%', display: 'flex', gap: 16, padding: 16, boxSizing: 'border-box' }}>
        <div style={{ width: 260, flexShrink: 0 }}>
          <Sidebar
            items={state.sidebarItems}
            selectedId={state.sidebarSelectedId}
            expandedIds={state.expandedIds}
            onToggleExpand={state.handleToggleExpand}
            onSelect={state.handleSidebarSelect}
          />
        </div>

        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <TabBar
            tabs={state.tabs}
            activeTabId={state.activeTabId}
            onTabSelect={state.handleTabSelect}
            onTabClose={state.handleTabClose}
            onCloseAll={state.handleCloseAll}
          />

          <div style={{ flex: 1, minHeight: 0 }}>
            {state.activeTabId ? (
              <SampleGridPage state={state} />
            ) : (
              <PanelPlaceholder />
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function PanelPlaceholder(): JSX.Element {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#64748b',
        background: '#f8fafc',
        border: '1px dashed #cbd5e1',
        borderRadius: 8,
      }}
    >
      Select a sidebar item to open a sample tab.
    </div>
  );
}
