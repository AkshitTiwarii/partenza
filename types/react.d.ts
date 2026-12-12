import type { ForwardRefExoticComponent, RefAttributes, CSSProperties } from 'react';
import type { Options, PartenzaElement } from './index';

export interface DisplayProps extends Options {
  preset?: string;
  mode?: string;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

type Display = ForwardRefExoticComponent<DisplayProps & RefAttributes<PartenzaElement>>;

export const Flap: Display;
export const Flip: Display;
export const Segment: Display;
export const Matrix: Display;
export const FlipDot: Display;
export const Crt: Display;
export const Nixie: Display;
export const Roller: Display;
export const Bars: Display;
export const Needle: Display;
export const Lamp: Display;
export const Display: Display;
