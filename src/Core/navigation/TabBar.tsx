import React from 'react';
import './navigation.css';
import type { TabItem as TabItemType } from './TabItem';
import { TabItemComponent } from './TabItem';

export type TabBarProps = {
  tabs: TabItemType[];
  activeTabId?: string;
  onTabSelect: (id: string) => void;
  onTabClose: (id: string) => void;
  onCloseAll: () => void;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * TabBar
 * - Fully controlled: parent supplies tabs and activeTabId, and handles all callbacks.
 */
export function TabBar({ tabs, activeTabId, onTabSelect, onTabClose, onCloseAll, className, style }: TabBarProps) {
  return (
    <div className={['core-tabbar', className].filter(Boolean).join(' ')} style={style}>
      <div className="core-tabbar-list" role="tablist" aria-label="Tabs">
        {tabs.map((t) => (
          <TabItemComponent key={t.id} tab={t} active={t.id === activeTabId} onSelect={onTabSelect} onClose={onTabClose} />
        ))}
      </div>

      <div className="core-tabbar-actions">
        <button
          type="button"
          className="core-tabbar-closeall"
          onClick={() => onCloseAll()}
          aria-label="Close all tabs"
          disabled={tabs.length === 0}
        >
          Close All ×
        </button>
      </div>
    </div>
  );
}
