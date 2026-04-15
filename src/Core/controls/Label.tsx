import React from 'react';
import './Label.css';

export type LabelProps = {
  htmlFor?: string;
  children?: React.ReactNode;
  required?: boolean;
  tooltip?: string;
  className?: string;
};

export default function Label({ htmlFor, children, required, tooltip, className }: LabelProps): JSX.Element {
  return (
    <label className={['core-label', className].filter(Boolean).join(' ')} htmlFor={htmlFor} title={tooltip}>
      <span className="core-label-text">{children}</span>
      {required ? <span className="core-label-required" aria-hidden>*</span> : null}
      {tooltip ? <span className="core-label-tip" aria-hidden>i</span> : null}
    </label>
  );
}
