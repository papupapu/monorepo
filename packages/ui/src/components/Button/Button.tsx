import type { ButtonHTMLAttributes } from "react";
import { Icon } from "../Icon/Icon";
import type { SvgIconComponent } from "../Icon/types";
import { type Variant, type Size, variantClasses } from "../../styles/button";
import { Spinner } from "../Spinner/Spinner";
import type { SpinnerSize } from "../Spinner/Spinner";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  loading?: boolean;
  action?: () => void;
  iconLeft?: SvgIconComponent | null;
  iconRight?: SvgIconComponent | null;
}

const sizeClasses: Record<Size, string> = {
  xs: "gap-1 py-1 text-xs",
  sm: "gap-1 py-1.5 text-sm",
  md: "gap-2 py-2 text-base",
  lg: "gap-2 py-3 text-lg",
};

const paddingLeft: Record<Size, string> = {
  xs: "pl-2",
  sm: "pl-3",
  md: "pl-4",
  lg: "pl-6",
};

const paddingRight: Record<Size, string> = {
  xs: "pr-2",
  sm: "pr-3",
  md: "pr-4",
  lg: "pr-6",
};

const iconPaddingLeft: Record<Size, string> = {
  xs: "pl-1.5",
  sm: "pl-2",
  md: "pl-3",
  lg: "pl-3",
};

const iconPaddingRight: Record<Size, string> = {
  xs: "pr-1.5",
  sm: "pr-2",
  md: "pr-3",
  lg: "pr-3",
};

const spinnerSize: Record<Size, SpinnerSize> = {
  xs: "sm",
  sm: "sm",
  md: "sm",
  lg: "md",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  loading = false,
  action = undefined,
  iconLeft = null,
  iconRight = null,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  children,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <button
      className={`relative inline-flex items-center justify-center rounded-md font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${iconLeft ? iconPaddingLeft[size] : paddingLeft[size]} ${iconRight ? iconPaddingRight[size] : paddingRight[size]} ${className}`}
      disabled={isDisabled}
      onClick={action}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      aria-busy={loading || undefined}
    >
      <span className={loading ? "invisible" : undefined}>
        <Icon name={iconLeft} size={size} />
        {children}
        <Icon name={iconRight} size={size} />
      </span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Spinner size={spinnerSize[size]} />
        </span>
      )}
    </button>
  );
}
