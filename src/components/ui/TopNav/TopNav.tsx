import type { HTMLAttributes } from 'react';
import { Icon } from '../Icon';
import styles from './TopNav.module.css';

export interface TopNavProps extends HTMLAttributes<HTMLDivElement> {
  /** Nickname / greeting text displayed on the left. */
  title: string;
  /** When true, renders the red notification dot on the bell icon. @default false */
  hasNotification?: boolean;
}

/**
 * TopNav — top navigation bar with a title on the left and a bell icon on the right.
 * Figma node: 19:5725
 */
export function TopNav({ title, hasNotification = false, className, ...rest }: TopNavProps) {
  return (
    <div className={[styles.topNav, className].filter(Boolean).join(' ')} {...rest}>
      <div className={styles.titleArea}>
        <p className={styles.title}>{title}</p>
      </div>
      <button type="button" className={styles.iconButton} aria-label="알림">
        <Icon name="bell" size={32} state={hasNotification ? 'active' : 'default'} />
      </button>
    </div>
  );
}
