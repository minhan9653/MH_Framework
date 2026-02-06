import React from 'react';
import './TextInput.css';

export type TextInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> & {
  value: string;
  /** Use `onValueChange` to avoid conflicting with DOM `onChange` types */
  onValueChange: (v: string) => void;
  clearable?: boolean;
  error?: string | null;
  helperText?: string | null;
};

export default function TextInput({ value, onValueChange, clearable = true, error, helperText, disabled, className, ...rest }: TextInputProps) {
  return (
    <div className={["core-textinput", className].filter(Boolean).join(' ')}>
      <div className={["core-textinput-inner", error ? 'has-error' : ''].filter(Boolean).join(' ')}>
        <input
          className="core-textinput-input"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          disabled={disabled}
          {...(rest as React.InputHTMLAttributes<HTMLInputElement>)}
        />
        {clearable && !disabled && value ? (
          <button
            type="button"
            className="core-textinput-clear"
            onClick={() => onValueChange('')}
            aria-label="Clear"
          >
            ×
          </button>
        ) : null}
      </div>
      {error ? <div className="core-textinput-error">{error}</div> : helperText ? <div className="core-textinput-helper">{helperText}</div> : null}
    </div>
  );
}
