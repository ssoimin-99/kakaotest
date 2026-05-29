import type { HTMLAttributes } from 'react';
import styles from './SliderDot.module.css';

export type SliderDotState = 'active' | 'default';

export interface SliderDotProps extends HTMLAttributes<HTMLSpanElement> {
  state?: SliderDotState;
  /** Diameter of the dot in px. @default 5 */
  size?: number;
}

export function SliderDot({
  state = 'default',
  size = 5,
  style,
  className,
  ...rest
}: SliderDotProps) {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      className={[styles.dot, state === 'active' ? styles.active : styles.inactive, className]
        .filter(Boolean)
        .join(' ')}
      style={{ width: size, height: size, ...style }}
      {...rest}
    />
  );
}
