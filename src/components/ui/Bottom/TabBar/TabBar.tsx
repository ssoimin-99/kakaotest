import type { HTMLAttributes } from 'react';
import type { IconName } from '../../Icon';
import { TabBarItem } from '../TabBarItem';
import styles from './TabBar.module.css';

export interface TabBarItemConfig {
  id: string;
  icon: IconName;
  label: string;
  hasNotification?: boolean;
}

export interface TabBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: TabBarItemConfig[];
  activeId?: string;
  onChange?: (id: string) => void;
}

/**
 * TabBar — pill-shaped container holding 4 tab items.
 * Figma node: Bottom/TabBar
 */
export function TabBar({ items, activeId, onChange, className, ...rest }: TabBarProps) {
  return (
    <nav
      className={[styles.tabBar, className].filter(Boolean).join(' ')}
      aria-label="메인 내비게이션"
      {...rest}
    >
      {items.map((item) => (
        <TabBarItem
          key={item.id}
          icon={item.icon}
          label={item.label}
          active={item.id === activeId}
          hasNotification={item.hasNotification}
          onClick={() => onChange?.(item.id)}
        />
      ))}
    </nav>
  );
}
