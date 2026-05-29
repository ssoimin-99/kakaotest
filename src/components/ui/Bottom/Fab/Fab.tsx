import type { ButtonHTMLAttributes } from 'react';
import { Icon } from '../../Icon';
import styles from './Fab.module.css';

export interface FabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  state?: 'default';
}

/**
 * Fab — Floating Action Button with the KakaobankAI icon.
 * Figma node: Bottom/Fab
 */
export function Fab({ state = 'default', type = 'button', className, ...rest }: FabProps) {
  return (
    <button
      type={type}
      aria-label="카카오뱅크 AI"
      className={[styles.fab, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <Icon name="kakaobank-ai" size={32} state="color" />
    </button>
  );
}
