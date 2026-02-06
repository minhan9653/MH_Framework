import React from 'react';
import DashboardLayout from 'Core/layouts/DashboardLayout';
import { Sidebar, TabBar } from 'Core/navigation';
import SampleGridPage from './SampleGridPage';
import { useSampleGrid } from './useSampleGrid';

export default function SampleGridShell(): JSX.Element {
  const s = useSampleGrid();

  return (
    <div style={{ height: '100vh', display: 'flex', gap: 16, padding: 16, boxSizing: 'border-box' }}>
      <div style={{ width: 260 }}>
        <Sidebar
          items={s.SIDEBAR_ITEMS}
          selectedId={s.sidebarSelectedId}
          expandedIds={s.expandedIds}
          onToggleExpand={s.handleToggleExpand}
          onSelect={s.handleSidebarSelect}
        />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <TabBar
            tabs={s.tabs}
            activeTabId={s.activeTabId}
            onTabSelect={s.handleTabSelect}
            onTabClose={s.handleTabClose}
            onCloseAll={s.handleCloseAll}
          />
        </div>

        <div style={{ flex: 1, minHeight: 0 }}>
          {s.activeTabId ? <SampleGridPage s={s} /> : (
            <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
              선택된 탭이 없습니다. 사이드바에서 샘플을 선택하세요.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
