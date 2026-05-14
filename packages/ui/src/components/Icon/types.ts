import type { ComponentType } from 'react';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg';

export interface SvgIconProps {
    className?: string;
    stroke?: boolean;
    ariaHidden?: boolean | null;
    width?: number;
    height?: number;
}

export type SvgIconComponent = ComponentType<SvgIconProps>;