import { useId } from "react";

export type SpinnerSize = "sm" | "md" | "lg" | "xl";

const sizePx: Record<SpinnerSize, number> = {
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
};

interface SpinnerProps {
  size?: SpinnerSize;
  color?: string;
  className?: string;
}

export function Spinner({ size = "md", color, className }: SpinnerProps) {
  const id = useId();
  const gradientId = `spinner-gradient-${id}`;
  const circleId = `spinner-circle-${id}`;
  const px = sizePx[size];

  return (
    <svg
      fill="none"
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
      width={px}
      height={px}
      style={color ? { color } : undefined}
      className={className}
    >
      <defs>
        <linearGradient id={gradientId}>
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <style>{`
        @keyframes spinner-spin {
          to { transform: rotate(360deg); }
        }
        #${circleId} {
          transform-origin: 50% 50%;
          stroke: url(#${gradientId});
          fill: none;
          animation: spinner-spin 0.5s infinite linear;
        }
      `}</style>
      <circle cx="10" cy="10" r="8" id={circleId} strokeWidth="2" />
    </svg>
  );
}
