import type { HTMLAttributes } from 'react';
import styles from './HomeIndicator.module.css';

export interface HomeIndicatorProps extends HTMLAttributes<HTMLDivElement> {}

/**
 * HomeIndicator — iOS home indicator bar at the bottom of the screen.
 * Figma node: Bottom/HomeIndicator
 */
export function HomeIndicator({ className, ...rest }: HomeIndicatorProps) {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={[styles.container, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className={styles.bar} />
    </div>
  );
}
