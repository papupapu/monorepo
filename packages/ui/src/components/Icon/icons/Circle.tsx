import type { SvgIconProps } from '../types';

export const Circle = ({ className = '', stroke = false, ariaHidden = null, width, height }: SvgIconProps) => (
  <svg
    className={`${stroke ? 'stroke-current fill-none' : 'fill-current'}${className ? ` ${className}` : ''}`}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width={width}
    height={height}
    aria-hidden={ariaHidden ?? undefined}
  >
    <path
      fillRule="evenodd"
      d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12m10-8a8 8 0 1 0 0 16 8 8 0 0 0 0-16"
      clipRule="evenodd"
    />
  </svg>
);
