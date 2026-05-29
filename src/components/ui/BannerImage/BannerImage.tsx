import type { HTMLAttributes } from 'react';
import styles from './BannerImage.module.css';

export interface BannerImageProps extends HTMLAttributes<HTMLDivElement> {
  /** Image src. Defaults to the tax filing illustration. */
  src?: string;
  /** Alt text for the image. */
  alt?: string;
}

/**
 * BannerImage — illustration area shown in the right side of a Banner card.
 * Figma node: 172:695
 */
export function BannerImage({
  src = '/images/home/banner-tax.png',
  alt = '',
  className,
  ...rest
}: BannerImageProps) {
  return (
    <div className={[styles.bannerImage, className].filter(Boolean).join(' ')} {...rest}>
      <img src={src} alt={alt} className={styles.img} />
    </div>
  );
}
