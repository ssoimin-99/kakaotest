import type { HTMLAttributes } from 'react';
import type { TabBarItemConfig } from './TabBar';
import { BottomNav } from './BottomNav';
import { HomeIndicator } from './HomeIndicator';
import styles from './Bottom.module.css';

export interface BottomProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: TabBarItemConfig[];
  activeId?: string;
  onChange?: (id: string) => void;
  fabState?: 'default';
}

/**
 * Bottom — full bottom dock: BottomNav (TabBar + Fab) + HomeIndicator.
 * Figma node: 1:6501
 */
export function Bottom({
  items,
  activeId,
  onChange,
  fabState = 'default',
  className,
  ...rest
}: BottomProps) {
  return (
    <div className={[styles.bottom, className].filter(Boolean).join(' ')} {...rest}>
      <BottomNav items={items} activeId={activeId} onChange={onChange} fabState={fabState} />
      <HomeIndicator />
    </div>
  );
}
