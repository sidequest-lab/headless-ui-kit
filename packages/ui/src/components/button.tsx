import * as React from "react";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={className}
      disabled={disabled || loading}
      data-variant={variant}
      data-size={size}
      data-loading={loading ? "" : undefined}
    >
      {loading ? "Loading…" : children}
    </button>
  );
}
