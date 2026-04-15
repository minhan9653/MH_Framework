import React from 'react';
import './navigation.css';
import { TabItemComponent, type TabItem } from './TabItem';

export type TabBarProps = {
  tabs: TabItem[];
  activeTabId?: string;
  onTabSelect: (id: string) => void;
  onTabClose: (id: string) => void;
  onCloseAll: () => void;
  className?: string;
  style?: React.CSSProperties;
};

export function TabBar({
  tabs,
  activeTabId,
  onTabSelect,
  onTabClose,
  onCloseAll,
  className,
  style,
}: TabBarProps): JSX.Element {
  return (
    <div className={['core-tabbar', className].filter(Boolean).join(' ')} style={style}>
      <div className="core-tabbar-list" role="tablist" aria-label="Tabs">
        {tabs.map((tab) => (
          <TabItemComponent
            key={tab.id}
            tab={tab}
            active={tab.id === activeTabId}
            onSelect={onTabSelect}
            onClose={onTabClose}
          />
        ))}
      </div>

      <div className="core-tabbar-actions">
        <button
          type="button"
          className="core-tabbar-closeall"
          onClick={onCloseAll}
          aria-label="Close all tabs"
          disabled={tabs.length === 0}
        >
          Close All x
        </button>
      </div>
    </div>
  );
}
