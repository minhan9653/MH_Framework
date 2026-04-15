import React from 'react';
import './layouts.css';

export type DashboardLayoutProps = {
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export default function DashboardLayout({ children, className, style }: DashboardLayoutProps): JSX.Element {
  return (
    <div className={['dashboard-layout', className].filter(Boolean).join(' ')} style={style}>
      {children}
    </div>
  );
}
