import type { HTMLAttributes } from 'react';
import styles from './Divider.module.css';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {}

/**
 * Horizontal rule divider — 1px, full width, using the border-divider token.
 * Figma node: 19:5158
 */
export function Divider({ className, ...rest }: DividerProps) {
  return <hr className={[styles.divider, className].filter(Boolean).join(' ')} {...rest} />;
}
