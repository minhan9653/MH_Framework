import React from 'react';
import './navigation.css';

export type TabItem = {
  id: string;
  title: string;
  closable?: boolean;
  icon?: React.ReactNode;
};

export type TabItemProps = {
  tab: TabItem;
  active?: boolean;
  onSelect: (id: string) => void;
  onClose: (id: string) => void;
  className?: string;
};

/**
 * TabItemComponent
 * - Stateless, controlled tab item. Parent controls active state and handles callbacks.
 */
export function TabItemComponent({ tab, active, onSelect, onClose, className }: TabItemProps) {
  return (
    <div
      role="tab"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      className={['core-tab-item', active ? 'active' : '', className].filter(Boolean).join(' ')}
      onClick={() => onSelect(tab.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(tab.id);
        }
        if ((e.key === 'Delete' || e.key === 'Backspace') && tab.closable) {
          e.preventDefault();
          onClose(tab.id);
        }
      }}
    >
      {tab.icon ? <span className="core-tab-icon">{tab.icon}</span> : null}
      <span className="core-tab-title">{tab.title}</span>
      {tab.closable ? (
        <button
          type="button"
          aria-label={`Close ${tab.title}`}
          className="core-tab-close"
          onClick={(e) => {
            e.stopPropagation();
            onClose(tab.id);
          }}
        >
          ×
        </button>
      ) : null}
    </div>
  );
}
