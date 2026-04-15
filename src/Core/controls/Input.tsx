import React from 'react';
import './TextInput.css';

export type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> & {
  value: string;
  onValueChange: (value: string) => void;
  clearable?: boolean;
  error?: string | null;
  helperText?: string | null;
};

export default function Input({
  value,
  onValueChange,
  clearable = true,
  error,
  helperText,
  disabled,
  className,
  ...rest
}: InputProps): JSX.Element {
  return (
    <div className={['core-textinput', className].filter(Boolean).join(' ')}>
      <div className={['core-textinput-inner', error ? 'has-error' : ''].filter(Boolean).join(' ')}>
        <input
          className="core-textinput-input"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          disabled={disabled}
          {...rest}
        />
        {clearable && !disabled && value ? (
          <button
            type="button"
            className="core-textinput-clear"
            onClick={() => onValueChange('')}
            aria-label="Clear"
          >
            x
          </button>
        ) : null}
      </div>

      {error ? <div className="core-textinput-error">{error}</div> : null}
      {!error && helperText ? <div className="core-textinput-helper">{helperText}</div> : null}
    </div>
  );
}
