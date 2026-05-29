import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon } from './Icon';
import type { IconName } from './Icon';

const ALL_ICONS: IconName[] = [
  'star',
  'bell',
  'id-card',
  'more',
  'home',
  'benefit',
  'invest',
  'hamburger',
  'kakaobank-ai',
];

describe('Icon', () => {
  it('renders an SVG element', () => {
    const { container } = render(<Icon name="home" />);
    expect(container.querySelector('svg')).toBeTruthy();
  });

  it('applies aria-hidden when no aria-label is provided', () => {
    const { container } = render(<Icon name="home" />);
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
  });

  it('applies role="img" and aria-label when aria-label is provided', () => {
    const { getByRole } = render(<Icon name="home" aria-label="홈" />);
    const svg = getByRole('img', { name: '홈' });
    expect(svg).toBeTruthy();
  });

  it('applies custom size via style', () => {
    const { container } = render(<Icon name="home" size={32} />);
    const svg = container.querySelector('svg') as SVGElement;
    expect(svg.style.width).toBe('32px');
    expect(svg.style.height).toBe('32px');
  });

  it('defaults size to 24', () => {
    const { container } = render(<Icon name="home" />);
    const svg = container.querySelector('svg') as SVGElement;
    expect(svg.style.width).toBe('24px');
    expect(svg.style.height).toBe('24px');
  });

  it.each(ALL_ICONS)('renders "%s" without throwing', (name) => {
    expect(() => render(<Icon name={name} />)).not.toThrow();
  });

  describe('state variants', () => {
    it('renders home in default state', () => {
      const { container } = render(<Icon name="home" state="default" />);
      // default: stroke path が存在する
      expect(container.querySelector('path[stroke]')).toBeTruthy();
    });

    it('renders home in active state', () => {
      const { container } = render(<Icon name="home" state="active" />);
      // active: fill path が存在する
      expect(container.querySelector('path[fill="currentColor"]')).toBeTruthy();
    });

    it('renders kakaobank-ai in color state without error', () => {
      expect(() => render(<Icon name="kakaobank-ai" state="color" />)).not.toThrow();
    });
  });

  it('merges custom style props', () => {
    const { container } = render(<Icon name="home" style={{ color: 'red' }} />);
    const svg = container.querySelector('svg') as SVGElement;
    expect(svg.style.color).toBe('red');
  });
});
