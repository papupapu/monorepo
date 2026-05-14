import type { SvgIconProps } from '../types';
export const Clear = ({ className = '', stroke = false, ariaHidden = null, width, height }: SvgIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`icon${stroke ? '-stroke' : ''}${className ? ` ${className}` : ''}`}
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 16 16"
    aria-hidden={ariaHidden ?? undefined}
  >
    <path
      fill="#505A65"
      fillRule="evenodd"
      d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14"
      clipRule="evenodd"
    ></path>
    <path
      fill="#fff"
      fillRule="evenodd"
      d="M5.22 5.22a.75.75 0 0 1 1.06 0L8 6.94l1.72-1.72a.75.75 0 1 1 1.06 1.06L9.06 8l1.72 1.72a.75.75 0 1 1-1.06 1.06L8 9.06l-1.72 1.72a.75.75 0 1 1-1.06-1.06L6.94 8 5.22 6.28a.75.75 0 0 1 0-1.06"
      clipRule="evenodd"
      className="path-original"
    ></path>
  </svg>
);
