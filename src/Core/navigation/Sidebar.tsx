import React from 'react';
import './navigation.css';
import { SidebarTree } from './SidebarTree';

export type SidebarItem = {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: SidebarItem[];
};

export type SidebarProps = {
  items: SidebarItem[];
  selectedId?: string;
  onSelect: (id: string) => void;
  expandedIds?: string[];
  onToggleExpand?: (id: string) => void;
  className?: string;
  style?: React.CSSProperties;
};

export function Sidebar({
  items,
  selectedId,
  onSelect,
  expandedIds = [],
  onToggleExpand,
  className,
  style,
}: SidebarProps): JSX.Element {
  return (
    <nav className={['core-sidebar', className].filter(Boolean).join(' ')} style={style} aria-label="Sidebar">
      <ul role="tree" className="core-sidebar-root">
        <SidebarTree
          items={items}
          selectedId={selectedId}
          expandedIds={expandedIds}
          onSelect={onSelect}
          onToggleExpand={onToggleExpand}
        />
      </ul>
    </nav>
  );
}
