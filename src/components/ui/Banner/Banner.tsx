import type { HTMLAttributes, ReactNode } from 'react';
import { Slider } from '../Slider';
import styles from './Banner.module.css';

export interface BannerProps extends HTMLAttributes<HTMLDivElement> {
  /** Small caption text (e.g., "종소세 신고하기 기간이에요!"). Typography/caption-info. */
  caption: string;
  /** Main title text (e.g., "종소세 신고부터 계산까지 한번에"). Typography/body-strong. */
  title: string;
  /** Illustration node — typically a <BannerImage />. */
  illustration?: ReactNode;
  /** Current active slide index (0-based). @default 0 */
  currentIndex?: number;
  /** Total number of slides. @default 3 */
  total?: number;
}

/**
 * Banner — promotional card with caption, title, illustration, and a page indicator.
 * Figma node: 19:5658
 */
export function Banner({
  caption,
  title,
  illustration,
  currentIndex = 0,
  total = 3,
  className,
  ...rest
}: BannerProps) {
  return (
    <div className={[styles.banner, className].filter(Boolean).join(' ')} {...rest}>
      <div className={styles.labelArea}>
        <p className={styles.caption}>{caption}</p>
        <p className={styles.title}>{title}</p>
      </div>

      {illustration ? <div className={styles.imageArea}>{illustration}</div> : null}

      <div className={styles.sliderArea}>
        <Slider count={total} activeIndex={currentIndex} aria-label="배너 페이지" />
      </div>
    </div>
  );
}
