import React, { KeyboardEvent } from 'react';
import './navigation.css';
import type { SidebarItem } from './Sidebar';

export type SidebarTreeProps = {
  items: SidebarItem[];
  level?: number;
  selectedId?: string;
  expandedIds?: string[];
  onSelect: (id: string) => void;
  onToggleExpand?: (id: string) => void;
};

function isExpanded(id: string, expanded?: string[]) {
  return !!expanded && expanded.indexOf(id) !== -1;
}

/**
 * SidebarTree
 * - Recursive, controlled renderer of SidebarItem[]
 * - No internal business state; expansion + selection are controlled via props and callbacks.
 */
export function SidebarTree({
  items,
  level = 1,
  selectedId,
  expandedIds,
  onSelect,
  onToggleExpand,
}: SidebarTreeProps) {
  const handleKey = (e: KeyboardEvent, item: SidebarItem, hasChildren: boolean) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(item.id);
      return;
    }

    if (!hasChildren || !onToggleExpand) return;

    if (e.key === 'ArrowRight') {
      const exp = isExpanded(item.id, expandedIds);
      if (!exp) onToggleExpand(item.id);
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      const exp = isExpanded(item.id, expandedIds);
      if (exp) onToggleExpand(item.id);
      e.preventDefault();
    }
  };

  return (
    <>
      {items.map((it) => {
        const hasChildren = Array.isArray(it.children) && it.children.length > 0;
        const expanded = hasChildren ? isExpanded(it.id, expandedIds) : false;
        const isSelected = selectedId === it.id;

        return (
          <li
            key={it.id}
            role="treeitem"
            aria-expanded={hasChildren ? expanded : undefined}
            aria-selected={isSelected}
            className={['core-sidebar-item', isSelected ? 'selected' : '', hasChildren ? 'has-children' : '']
              .filter(Boolean)
              .join(' ')}
          >
            <div
              className="core-sidebar-item-row"
              tabIndex={0}
              onClick={() => onSelect(it.id)}
              onKeyDown={(e) => handleKey(e, it, hasChildren)}
            >
              {hasChildren ? (
                <button
                  type="button"
                  aria-label={expanded ? 'Collapse' : 'Expand'}
                  className={['core-sidebar-toggle', expanded ? 'expanded' : ''].join(' ')}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleExpand?.(it.id);
                  }}
                >
                  <span className="core-sidebar-toggle-icon" aria-hidden>
                    {expanded ? '▾' : '▸'}
                  </span>
                </button>
              ) : (
                <span className="core-sidebar-toggle-placeholder" aria-hidden />
              )}

              {it.icon ? <span className="core-sidebar-icon">{it.icon}</span> : null}
              <span className="core-sidebar-label">{it.label}</span>
            </div>

            {hasChildren && expanded ? (
              <ul role="group" className="core-sidebar-children">
                <SidebarTree
                  items={it.children!}
                  level={level + 1}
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
