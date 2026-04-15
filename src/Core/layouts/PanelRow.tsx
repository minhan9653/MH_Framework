import React from 'react';
import './layouts.css';

export type ColumnsOption = '1' | '2' | '1-2' | '2-1';

export type PanelRowProps = {
  columns?: ColumnsOption;
  gap?: string | number;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export default function PanelRow({
  columns = '2',
  gap = '16px',
  children,
  className,
  style,
}: PanelRowProps): JSX.Element {
  const normalizedGap = typeof gap === 'number' ? `${gap}px` : gap;
  const panelRowClassName = ['panel-row', `panel-row--${columns}`, className].filter(Boolean).join(' ');

  return (
    <div className={panelRowClassName} style={{ gap: normalizedGap, ...style }}>
      {children}
    </div>
  );
}
