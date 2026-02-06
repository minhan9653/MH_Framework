import React, { ReactNode, useState } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md';

export type ButtonProps = {
  children?: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * If provided, clicking the button will open a confirmation dialog instead of calling onClick directly.
   * Confirmation dialog is UI-only; when user confirms, `onClick` is invoked.
   */
  confirm?: {
    message?: string;
    confirmLabel?: string;
    cancelLabel?: string;
  };
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className,
  type = 'button',
  onClick,
  confirm,
}: ButtonProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    if (confirm) {
      setConfirmOpen(true);
      return;
    }
    onClick?.(e);
  };

  const handleConfirm = (e?: React.MouseEvent) => {
    setConfirmOpen(false);
    if (!disabled && !loading) onClick?.(e as any);
  };

  return (
    <>
      <button
        type={type}
        className={["btn", `btn-${variant}`, `btn-${size}`, className].filter(Boolean).join(' ')}
        aria-busy={loading || undefined}
        disabled={disabled || loading}
        onClick={handleClick}
      >
        {loading ? <span className="btn-spinner" aria-hidden /> : null}
        <span className="btn-content">{children}</span>
      </button>

      {confirm && confirmOpen ? (
        <div className="btn-confirm-overlay" role="dialog" aria-modal="true">
          <div className="btn-confirm">
            <div className="btn-confirm-message">{confirm.message || 'Are you sure?'}</div>
            <div className="btn-confirm-actions">
              <button className="btn btn-secondary" onClick={() => setConfirmOpen(false)}>
                {confirm.cancelLabel || 'Cancel'}
              </button>
              <button className="btn btn-primary" onClick={handleConfirm}>
                {confirm.confirmLabel || 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
