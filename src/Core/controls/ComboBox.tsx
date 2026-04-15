import React, { useEffect, useMemo, useRef, useState } from 'react';
import './ComboBox.css';

export type ComboBoxOptionValue = string | number | boolean;

export type ComboBoxProps<T extends Record<string, unknown>> = {
  items: T[];
  valueKey?: keyof T;
  labelKey?: keyof T;
  value?: ComboBoxOptionValue;
  onChange: (value: ComboBoxOptionValue | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  search?: boolean;
  clearable?: boolean;
  className?: string;
};

function toLabel<T extends Record<string, unknown>>(item: T, labelKey: keyof T): string {
  const value = item[labelKey];
  return typeof value === 'string' ? value : String(value ?? '');
}

function toValue<T extends Record<string, unknown>>(item: T, valueKey: keyof T): ComboBoxOptionValue {
  const value = item[valueKey];
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return value;
  }
  return String(value ?? '');
}

export default function ComboBox<T extends Record<string, unknown>>({
  items,
  valueKey = 'id' as keyof T,
  labelKey = 'label' as keyof T,
  value,
  onChange,
  placeholder = '',
  disabled = false,
  search = true,
  clearable = true,
  className,
}: ComboBoxProps<T>): JSX.Element {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const [highlight, setHighlight] = useState<number>(-1);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = useMemo(() => {
    if (!search || !filter) return items;
    const normalized = filter.toLowerCase();
    return items.filter((item) => toLabel(item, labelKey).toLowerCase().includes(normalized));
  }, [items, search, filter, labelKey]);

  useEffect(() => {
    const onDocumentMouseDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', onDocumentMouseDown);
    return () => document.removeEventListener('mousedown', onDocumentMouseDown);
  }, []);

  const selectedItem = items.find((item) => toValue(item, valueKey) === value);

  const handleSelect = (item: T) => {
    onChange(toValue(item, valueKey));
    setOpen(false);
    setFilter('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open) {
      if (event.key === 'ArrowDown' || event.key === 'Enter') {
        setOpen(true);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      setHighlight((current) => Math.min(current + 1, visibleItems.length - 1));
      return;
    }

    if (event.key === 'ArrowUp') {
      setHighlight((current) => Math.max(current - 1, 0));
      return;
    }

    if (event.key === 'Enter' && highlight >= 0) {
      handleSelect(visibleItems[highlight]);
      return;
    }

    if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className={['core-combobox', className].filter(Boolean).join(' ')} ref={rootRef}>
      <div className={['core-combobox-control', disabled ? 'disabled' : ''].filter(Boolean).join(' ')}>
        <input
          className="core-combobox-input"
          value={open && search ? filter : selectedItem ? toLabel(selectedItem, labelKey) : ''}
          onChange={(event) => {
            setFilter(event.target.value);
            setOpen(true);
            setHighlight(-1);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          onKeyDown={handleKeyDown}
        />

        <button
          className="core-combobox-toggle"
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle options"
        />

        {clearable && !disabled && value !== undefined ? (
          <button
            className="core-combobox-clear"
            type="button"
            onClick={() => onChange(undefined)}
            aria-label="Clear"
          >
            x
          </button>
        ) : null}
      </div>

      {open ? (
        <ul className="core-combobox-list" role="listbox">
          {visibleItems.length === 0 ? (
            <li className="core-combobox-item empty">No results</li>
          ) : (
            visibleItems.map((item, index) => (
              <li
                key={index}
                role="option"
                aria-selected={toValue(item, valueKey) === value}
                className={['core-combobox-item', highlight === index ? 'highlight' : ''].filter(Boolean).join(' ')}
                onMouseEnter={() => setHighlight(index)}
                onClick={() => handleSelect(item)}
              >
                {toLabel(item, labelKey)}
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
