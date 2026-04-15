import React from 'react';
import './Panel.css';

export type PanelProps = {
  title: string;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

export default function Panel({ title, actions, footer, children, className }: PanelProps): JSX.Element {
  return (
    <section className={['panel', className].filter(Boolean).join(' ')} role="region" aria-label={title}>
      <header className="panel-header">
        <div className="panel-title">{title}</div>
        {actions ? <div className="panel-actions">{actions}</div> : null}
      </header>

      <div className="panel-body">{children}</div>
      {footer ? <footer className="panel-footer">{footer}</footer> : null}
    </section>
  );
}
