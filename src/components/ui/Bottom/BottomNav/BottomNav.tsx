import type { HTMLAttributes } from 'react';
import type { TabBarItemConfig } from '../TabBar';
import { TabBar } from '../TabBar';
import { Fab } from '../Fab';
import styles from './BottomNav.module.css';

export interface BottomNavProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: TabBarItemConfig[];
  activeId?: string;
  onChange?: (id: string) => void;
  fabState?: 'default';
}

/**
 * BottomNav — TabBar + Fab side by side in a horizontal row.
 * Figma node: Bottom/BottomNav
 */
export function BottomNav({
  items,
  activeId,
  onChange,
  fabState = 'default',
  className,
  ...rest
}: BottomNavProps) {
  return (
    <div className={[styles.bottomNav, className].filter(Boolean).join(' ')} {...rest}>
      <TabBar items={items} activeId={activeId} onChange={onChange} />
      <Fab state={fabState} />
    </div>
  );
}
