import React, { useEffect, useRef, useState } from 'react';
import './ComboBox.css';

export type ComboBoxProps<T = any> = {
  items: T[];
  valueKey?: keyof T | string;
  labelKey?: keyof T | string;
  value?: any;
  onChange: (value: any) => void;
  placeholder?: string;
  disabled?: boolean;
  search?: boolean;
  clearable?: boolean;
  className?: string;
};

function getItemLabel<T>(item: T, labelKey?: keyof T | string) {
  if (!item) return '';
  if (!labelKey) return String(item);
  return String((item as any)[labelKey]);
}

function getItemValue<T>(item: T, valueKey?: keyof T | string) {
  if (!item) return undefined;
  if (!valueKey) return item;
  return (item as any)[valueKey];
}

export default function ComboBox<T = any>({
  items,
  valueKey = 'id',
  labelKey = 'label',
  value,
  onChange,
  placeholder = '',
  disabled = false,
  search = true,
  clearable = true,
  className,
}: ComboBoxProps<T>) {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const [highlight, setHighlight] = useState<number>(-1);
  const ref = useRef<HTMLDivElement | null>(null);

  const displayItems = filter && search
    ? items.filter((it) => getItemLabel(it, labelKey).toLowerCase().includes(filter.toLowerCase()))
    : items;

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const selectedItem = items.find((it) => getItemValue(it, valueKey) === value);

  function handleSelect(item: T) {
    onChange(getItemValue(item, valueKey));
    setOpen(false);
    setFilter('');
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!open) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') setOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') setHighlight((h) => Math.min(h + 1, displayItems.length - 1));
    if (e.key === 'ArrowUp') setHighlight((h) => Math.max(h - 1, 0));
    if (e.key === 'Enter' && highlight >= 0) handleSelect(displayItems[highlight]);
    if (e.key === 'Escape') setOpen(false);
  }

  return (
    <div className={["core-combobox", className].filter(Boolean).join(' ')} ref={ref}>
      <div className={["core-combobox-control", disabled ? 'disabled' : ''].filter(Boolean).join(' ')}>
        <input
          className="core-combobox-input"
          value={open && search ? filter : selectedItem ? getItemLabel(selectedItem, labelKey) : ''}
          onChange={(e) => { setFilter(e.target.value); setOpen(true); setHighlight(-1); }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          onKeyDown={handleKeyDown}
        />
        <button className="core-combobox-toggle" type="button" onClick={() => setOpen((s) => !s)} aria-label="Toggle" />
        {clearable && !disabled && value != null ? (
          <button className="core-combobox-clear" type="button" onClick={() => onChange(undefined)} aria-label="Clear">×</button>
        ) : null}
      </div>

      {open ? (
        <ul className="core-combobox-list" role="listbox">
          {displayItems.length === 0 ? (
            <li className="core-combobox-item empty">No results</li>
          ) : (
            displayItems.map((it, idx) => (
              <li
                key={idx}
                role="option"
                aria-selected={getItemValue(it, valueKey) === value}
                className={["core-combobox-item", highlight === idx ? 'highlight' : ''].filter(Boolean).join(' ')}
                onMouseEnter={() => setHighlight(idx)}
                onClick={() => handleSelect(it)}
              >
                {getItemLabel(it, labelKey)}
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}
