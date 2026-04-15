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

export function TabItemComponent({ tab, active, onSelect, onClose, className }: TabItemProps): JSX.Element {
  return (
    <div
      role="tab"
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      className={['core-tab-item', active ? 'active' : '', className].filter(Boolean).join(' ')}
      onClick={() => onSelect(tab.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(tab.id);
        }

        if ((event.key === 'Delete' || event.key === 'Backspace') && tab.closable) {
          event.preventDefault();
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
          onClick={(event) => {
            event.stopPropagation();
            onClose(tab.id);
          }}
        >
          x
        </button>
      ) : null}
    </div>
  );
}
