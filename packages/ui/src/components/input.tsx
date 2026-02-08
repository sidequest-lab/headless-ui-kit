import * as React from "react";

export type InputProps = {
  label?: string;
  helperText?: string;
  error?: string;
  id?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ label, helperText, error, id, ...props }: InputProps) {
  const inputId = id || React.useId();
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div data-invalid={error ? "" : undefined}>
      {label && (
        <label htmlFor={inputId} data-slot="label">
          {label}
        </label>
      )}

      <input
        {...props}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={errorId || helperId}
      />

      {helperText && !error && (
        <div id={helperId} data-slot="helper">
          {helperText}
        </div>
      )}

      {error && (
        <div id={errorId} role="alert" data-slot="error">
          {error}
        </div>
      )}
    </div>
  );
}
