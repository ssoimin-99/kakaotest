import type { ButtonHTMLAttributes } from 'react';
import { Icon } from '../../Icon';
import type { IconName } from '../../Icon';
import styles from './TabBarItem.module.css';

export interface TabBarItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  label: string;
  active?: boolean;
  hasNotification?: boolean;
}

/**
 * TabBarItem — individual tab in the bottom navigation bar.
 * Active state uses a pill background; default is transparent.
 */
export function TabBarItem({
  icon,
  label,
  active = false,
  type = 'button',
  className,
  ...rest
}: TabBarItemProps) {
  return (
    <button
      type={type}
      aria-current={active ? 'page' : undefined}
      className={[styles.item, active ? styles.active : styles.inactive, className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <Icon name={icon} size={24} state={active ? 'active' : 'default'} />
      <span className={styles.label}>{label}</span>
    </button>
  );
}
