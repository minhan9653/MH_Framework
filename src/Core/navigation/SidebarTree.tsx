import React from 'react';
import './navigation.css';
import type { SidebarItem } from './Sidebar';

export type SidebarTreeProps = {
  items: SidebarItem[];
  selectedId?: string;
  expandedIds?: string[];
  onSelect: (id: string) => void;
  onToggleExpand?: (id: string) => void;
};

function isExpanded(id: string, expandedIds: string[] | undefined): boolean {
  return !!expandedIds?.includes(id);
}

export function SidebarTree({
  items,
  selectedId,
  expandedIds,
  onSelect,
  onToggleExpand,
}: SidebarTreeProps): JSX.Element {
  const handleItemKeyDown = (event: React.KeyboardEvent, item: SidebarItem, hasChildren: boolean) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(item.id);
      return;
    }

    if (!hasChildren || !onToggleExpand) return;

    if (event.key === 'ArrowRight' && !isExpanded(item.id, expandedIds)) {
      event.preventDefault();
      onToggleExpand(item.id);
      return;
    }

    if (event.key === 'ArrowLeft' && isExpanded(item.id, expandedIds)) {
      event.preventDefault();
      onToggleExpand(item.id);
    }
  };

  return (
    <>
      {items.map((item) => {
        const hasChildren = Boolean(item.children && item.children.length > 0);
        const expanded = hasChildren ? isExpanded(item.id, expandedIds) : false;
        const selected = selectedId === item.id;

        return (
          <li
            key={item.id}
            role="treeitem"
            aria-expanded={hasChildren ? expanded : undefined}
            aria-selected={selected}
            className={['core-sidebar-item', selected ? 'selected' : '', hasChildren ? 'has-children' : '']
              .filter(Boolean)
              .join(' ')}
          >
            <div
              className="core-sidebar-item-row"
              tabIndex={0}
              onClick={() => onSelect(item.id)}
              onKeyDown={(event) => handleItemKeyDown(event, item, hasChildren)}
            >
              {hasChildren ? (
                <button
                  type="button"
                  aria-label={expanded ? 'Collapse' : 'Expand'}
                  className={['core-sidebar-toggle', expanded ? 'expanded' : ''].filter(Boolean).join(' ')}
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggleExpand?.(item.id);
                  }}
                >
                  <span className="core-sidebar-toggle-icon" aria-hidden>
                    {expanded ? '-' : '+'}
                  </span>
                </button>
              ) : (
                <span className="core-sidebar-toggle-placeholder" aria-hidden />
              )}

              {item.icon ? <span className="core-sidebar-icon">{item.icon}</span> : null}
              <span className="core-sidebar-label">{item.label}</span>
            </div>

            {hasChildren && expanded ? (
              <ul role="group" className="core-sidebar-children">
                <SidebarTree
                  items={item.children || []}
                  selectedId={selectedId}
                  expandedIds={expandedIds}
                  onSelect={onSelect}
                  onToggleExpand={onToggleExpand}
                />
              </ul>
            ) : null}
          </li>
        );
      })}
    </>
  );
}
