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
  /**
   * Controlled expand state: list of expanded item ids.
   * Parent manages expansion; Sidebar only invokes onToggleExpand when user toggles.
   */
  expandedIds?: string[];
  onToggleExpand?: (id: string) => void;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Sidebar
 * - Controlled component: selection and expansion are managed by parent.
 * - Presents a tree of SidebarItem.
 */
export function Sidebar({
  items,
  selectedId,
  onSelect,
  expandedIds = [],
  onToggleExpand,
  className,
  style,
}: SidebarProps) {
  return (
    <nav className={['core-sidebar', className].filter(Boolean).join(' ')} style={style} aria-label="Sidebar">
      <ul role="tree" className="core-sidebar-root">
        <SidebarTree
          items={items}
          level={1}
          selectedId={selectedId}
          expandedIds={expandedIds}
          onSelect={onSelect}
          onToggleExpand={onToggleExpand}
        />
      </ul>
    </nav>
  );
}
