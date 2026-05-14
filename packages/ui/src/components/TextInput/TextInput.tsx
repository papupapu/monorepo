"use client";

import { useRef, useState, type ChangeEvent, type InputHTMLAttributes } from "react";
import { Icon } from "../Icon/Icon";
import { IconButton } from "../IconButton/IconButton";
import { Clear } from "../Icon/icons/Clear";
import { HiddenPwd } from "../Icon/icons/HiddenPwd";
import { VisiblePwd } from "../Icon/icons/VisiblePwd";
import type { SvgIconComponent } from "../Icon/types";

type Size = "sm" | "md" | "lg";

interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  errorText?: string;
  size?: Size;
  iconLeft?: SvgIconComponent | null;
  rightButtonIcon?: SvgIconComponent;
  rightButtonAction?: () => void;
  rightButtonAriaLabel?: string;
  withEraseValue?: boolean;
}

const pyClasses: Record<Size, string> = {
  sm: "py-1.5",
  md: "py-2",
  lg: "py-3",
};

const plClasses: Record<Size, string> = {
  sm: "pl-3",
  md: "pl-4",
  lg: "pl-4",
};

const prClasses: Record<Size, string> = {
  sm: "pr-3",
  md: "pr-4",
  lg: "pr-4",
};

const iconSlotPl: Record<Size, string> = {
  sm: "pl-2",
  md: "pl-3",
  lg: "pl-4",
};

const iconSlotPr: Record<Size, string> = {
  sm: "pr-2",
  md: "pr-3",
  lg: "pr-4",
};

const textSizeClasses: Record<Size, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const labelSizeClasses: Record<Size, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

interface RightButton {
  icon: SvgIconComponent;
  action: (() => void) | undefined;
  ariaLabel: string;
}

export function TextInput({
  label,
  helperText,
  errorText,
  size = "md",
  disabled = false,
  className = "",
  id,
  iconLeft = null,
  rightButtonIcon,
  rightButtonAction,
  rightButtonAriaLabel,
  withEraseValue = false,
  type,
  value,
  onChange,
  onFocus,
  onBlur,
  onMouseDown,
  ...props
}: TextInputProps) {
  const hasError = Boolean(errorText);
  const [isFocused, setIsFocused] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState("");
  const isPointer = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? String(value) : uncontrolledValue;

  const isPassword = type === "password";
  const effectiveType = isPassword && passwordVisible ? "text" : type;

  const rightButtons: RightButton[] = [];

  if (withEraseValue && currentValue !== "") {
    rightButtons.push({
      icon: Clear,
      ariaLabel: "Clear value",
      action: () => {
        if (onChange) {
          const syntheticEvent = {
            target: { value: "" },
            currentTarget: { value: "" },
          } as ChangeEvent<HTMLInputElement>;
          onChange(syntheticEvent);
        } else if (inputRef.current) {
          inputRef.current.value = "";
          setUncontrolledValue("");
        }
        inputRef.current?.focus();
      },
    });
  }

  if (isPassword) {
    rightButtons.push({
      icon: passwordVisible ? HiddenPwd : VisiblePwd,
      ariaLabel: passwordVisible ? "Hide password" : "Show password",
      action: () => setPasswordVisible((v) => !v),
    });
  }

  if (!isPassword && !withEraseValue && rightButtonIcon) {
    rightButtons.push({
      icon: rightButtonIcon,
      action: rightButtonAction,
      ariaLabel: rightButtonAriaLabel ?? "",
    });
  }

  const hasRightButtons = rightButtons.length > 0;

  const focusStyle = isFocused
    ? {
        boxShadow: hasError ? "0 0 0 4px rgba(239,68,68,.2)" : "0 0 0 4px rgba(26,31,36,.2)",
        ...(isKeyboardFocused && {
          outline: hasError ? "2px solid rgb(239,68,68)" : "2px solid rgba(26,31,36,1)",
          outlineOffset: "2px",
        }),
      }
    : undefined;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={id}
          className={`font-medium text-gray-dark ${labelSizeClasses[size]}`}
        >
          {label}
        </label>
      )}
      <div
        style={focusStyle}
        className={`flex items-center rounded-md border transition-all
          ${hasError ? "border-red" : isFocused ? "border-gray-dark" : "border-gray-light"}
          ${disabled ? "opacity-50 pointer-events-none" : ""}
          ${className}`}
        onMouseDown={() => { isPointer.current = true; }}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setIsFocused(false);
            setIsKeyboardFocused(false);
            isPointer.current = false;
          }
        }}
      >
        {iconLeft && (
          <span className={`flex items-center shrink-0 text-gray-mid ${iconSlotPl[size]} pr-2`}>
            <Icon name={iconLeft} size={size} ariaHidden={true} />
          </span>
        )}
        <input
          ref={inputRef}
          id={id}
          disabled={disabled}
          type={effectiveType}
          value={value}
          onChange={(e) => {
            if (!isControlled) setUncontrolledValue(e.target.value);
            onChange?.(e);
          }}
          onMouseDown={(e) => { onMouseDown?.(e); }}
          onFocus={(e) => {
            if (!isPointer.current) setIsKeyboardFocused(true);
            isPointer.current = false;
            onFocus?.(e);
          }}
          onBlur={onBlur}
          className={`flex-1 outline-none bg-transparent min-w-0
            ${pyClasses[size]} ${textSizeClasses[size]}
            ${iconLeft ? "pl-0" : plClasses[size]}
            ${hasRightButtons ? "pr-2" : prClasses[size]}`}
          {...props}
        />
        {hasRightButtons && (
          <span className={`flex items-center gap-1 shrink-0 ${iconSlotPr[size]} pl-2`}>
            {rightButtons.map((btn) => (
              <IconButton
                key={btn.ariaLabel}
                icon={btn.icon}
                aria-label={btn.ariaLabel}
                variant="ghost"
                size={size === "sm" ? "xs" : "sm"}
                iconSize="md"
                action={btn.action}
                tabIndex={-1}
                onMouseDown={(e) => e.preventDefault()}
              />
            ))}
          </span>
        )}
      </div>
      {(helperText || errorText) && (
        <span className={`text-xs ${hasError ? "text-red" : "text-gray-mid"}`}>
          {errorText ?? helperText}
        </span>
      )}
    </div>
  );
}
