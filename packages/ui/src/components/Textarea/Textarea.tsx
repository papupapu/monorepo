"use client";

import { useRef, useState, type ChangeEvent, type TextareaHTMLAttributes } from "react";

type Size = "sm" | "md" | "lg";

interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  label?: string;
  helperText?: string;
  errorText?: string;
  size?: Size;
  maxChars?: number;
  value: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

const pyClasses: Record<Size, string> = {
  sm: "py-1.5",
  md: "py-2",
  lg: "py-3",
};

const pxClasses: Record<Size, string> = {
  sm: "px-3",
  md: "px-4",
  lg: "px-4",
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

export function Textarea({
  label,
  helperText,
  errorText,
  size = "md",
  disabled = false,
  className = "",
  id,
  maxChars,
  value,
  onChange,
  onFocus,
  onBlur,
  onMouseDown,
  rows = 3,
  ...props
}: TextareaProps) {
  const hasError = Boolean(errorText);
  const [isFocused, setIsFocused] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const isPointer = useRef(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const showFooter = value !== "" || maxChars !== undefined;

  const focusStyle = isFocused
    ? {
        boxShadow: hasError ? "0 0 0 4px rgba(239,68,68,.2)" : "0 0 0 4px rgba(26,31,36,.2)",
        ...(isKeyboardFocused && {
          outline: hasError ? "2px solid rgb(239,68,68)" : "2px solid rgba(26,31,36,1)",
          outlineOffset: "2px",
        }),
      }
    : undefined;

  function handleErase() {
    const syntheticEvent = {
      target: { value: "" },
      currentTarget: { value: "" },
    } as ChangeEvent<HTMLTextAreaElement>;
    onChange(syntheticEvent);
    textareaRef.current?.focus();
  }

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className={`font-medium text-gray-dark ${labelSizeClasses[size]}`}>
          {label}
        </label>
      )}
      <div
        style={focusStyle}
        className={`flex flex-col rounded-md border transition-all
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
        <textarea
          ref={textareaRef}
          id={id}
          disabled={disabled}
          rows={rows}
          maxLength={maxChars}
          value={value}
          onChange={onChange}
          onMouseDown={(e) => { onMouseDown?.(e); }}
          onFocus={(e) => {
            if (!isPointer.current) setIsKeyboardFocused(true);
            isPointer.current = false;
            onFocus?.(e);
          }}
          onBlur={onBlur}
          className={`outline-none bg-transparent resize-none w-full
            ${pyClasses[size]} ${pxClasses[size]} ${textSizeClasses[size]}`}
          {...props}
        />
        {showFooter && (
          <div className={`flex items-center justify-between ${pxClasses[size]} pb-2`}>
            <span>
              {value !== "" && (
                <button
                  type="button"
                  className="text-xs text-gray-mid hover:text-gray-dark cursor-pointer"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleErase}
                >
                  Erase everything
                </button>
              )}
            </span>
            {maxChars !== undefined && (
              <span className="text-xs text-gray-mid">
                {value.length} / {maxChars}
              </span>
            )}
          </div>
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
