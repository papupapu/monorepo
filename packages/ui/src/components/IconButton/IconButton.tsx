import type { ButtonHTMLAttributes } from "react";
import { Icon } from "../Icon/Icon";
import type { SvgIconComponent } from "../Icon/types";
import { type Variant, type Size, variantClasses } from "../../styles/button";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: SvgIconComponent;
  "aria-label": string;
  "aria-hidden"?: boolean | "true" | "false";
  variant?: Variant;
  size?: Size;
  iconSize?: Size;
  disabled?: boolean;
  action?: () => void;
}

const sizeClasses: Record<Size, string> = {
  xs: "h-6 w-6",
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

export function IconButton({
  icon,
  variant = "primary",
  size = "md",
  iconSize = undefined,
  disabled = false,
  className = "",
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  action = undefined,
  type = "button",
  tabIndex,
  onMouseDown,
}: IconButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      onClick={action}
      type={type}
      tabIndex={tabIndex}
      onMouseDown={onMouseDown}
    >
      <Icon name={icon} size={iconSize || size} ariaHidden={true} />
    </button>
  );
}
