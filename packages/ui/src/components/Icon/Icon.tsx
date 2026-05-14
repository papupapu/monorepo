import type { IconSize, SvgIconComponent } from './types';

const sizePx: Record<IconSize, number> = {
  xs: 12,
  sm: 16,
  md: 24,
  lg: 32,
};

export interface IconProps {
  name?: SvgIconComponent | null;
  size?: IconSize;
  className?: string;
  stroke?: boolean;
  ariaHidden?: boolean | null;
}

export const Icon = ({
  name,
  size = 'md',
  className,
  stroke = false,
  ariaHidden = null,
}: IconProps) => {
  if (!name) {
    return null;
  }

  const IconComponent = name;
  const px = sizePx[size];

  return (
    <IconComponent
      className={className}
      stroke={stroke}
      width={px}
      height={px}
      aria-hidden={ariaHidden ?? undefined}
    />
  );
};