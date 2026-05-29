import type { CSSProperties, ReactElement, SVGProps } from 'react';

export type IconName =
  | 'star'
  | 'bell'
  | 'id-card'
  | 'more'
  | 'home'
  | 'benefit'
  | 'invest'
  | 'hamburger'
  | 'kakaobank-ai';

export type IconState = 'default' | 'active' | 'color';

export interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
  state?: IconState;
  /** aria-label이 없으면 aria-hidden="true"로 처리 */
  'aria-label'?: string;
  /** SVG 접근성 title 텍스트 */
  title?: string;
}

// ─── SVG 패스 정의 ──────────────────────────────────────────────────────────

function StarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M6 1L7.545 4.13L11 4.635L8.5 7.07L9.09 10.51L6 8.885L2.91 10.51L3.5 7.07L1 4.635L4.455 4.13L6 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function BellIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* 알림 도트 */}
      <circle cx="27" cy="7.5" r="2.5" fill="var(--color-interactive-danger)" />
      {/* 벨 몸통 */}
      <path
        d="M16 6C11.582 6 8 9.582 8 14v6l-2 2v1h20v-1l-2-2v-6c0-4.418-3.582-8-8-8Z"
        fill="currentColor"
      />
      {/* 벨 클래퍼 */}
      <path d="M14 26c0 1.105.895 2 2 2s2-.895 2-2h-4Z" fill="currentColor" />
    </svg>
  );
}

function IdCardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* 카드 외곽 */}
      <rect x="1" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      {/* 아바타 원 */}
      <circle cx="6.5" cy="9" r="2" stroke="currentColor" strokeWidth="1.25" />
      {/* 이름줄 */}
      <rect x="10.5" y="8" width="5.5" height="1.25" rx="0.625" fill="currentColor" />
      {/* 서브줄 */}
      <rect x="10.5" y="10.5" width="3.5" height="1" rx="0.5" fill="currentColor" />
    </svg>
  );
}

function MoreIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 8" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="3" cy="4" r="2.25" fill="currentColor" />
      <circle cx="10" cy="4" r="2.25" fill="currentColor" />
      <circle cx="17" cy="4" r="2.25" fill="currentColor" />
    </svg>
  );
}

function HomeIcon({
  state = 'default',
  ...props
}: { state?: IconState } & SVGProps<SVGSVGElement>) {
  const isActive = state === 'active';
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {isActive ? (
        /* active: filled */
        <path d="M3 10.5L12 3L21 10.5V21H15V15H9V21H3V10.5Z" fill="currentColor" />
      ) : (
        /* default: outline */
        <path
          d="M3 10.5L12 3L21 10.5V21H15V15H9V21H3V10.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function BenefitIcon({
  state = 'default',
  ...props
}: { state?: IconState } & SVGProps<SVGSVGElement>) {
  const isActive = state === 'active';
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {/* 알림 도트 */}
      <circle cx="18.5" cy="4.5" r="2" fill="var(--color-interactive-danger)" />
      {isActive ? (
        /* active: filled 선물상자 */
        <>
          <rect x="3" y="11" width="18" height="10" rx="1" fill="currentColor" />
          <rect x="2" y="7.5" width="20" height="4" rx="1" fill="currentColor" />
          <path d="M12 7.5V21" stroke="var(--color-bg-primary)" strokeWidth="1.5" />
          {/* 리본 루프 */}
          <path
            d="M12 7.5C12 7.5 9 5 9 3.5C9 2.672 9.672 2 10.5 2C11.328 2 12 2.672 12 3.5"
            stroke="var(--color-bg-primary)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M12 7.5C12 7.5 15 5 15 3.5C15 2.672 14.328 2 13.5 2C12.672 2 12 2.672 12 3.5"
            stroke="var(--color-bg-primary)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </>
      ) : (
        /* default: outline 선물상자 */
        <>
          <rect
            x="3"
            y="11"
            width="18"
            height="10"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="2"
            y="7.5"
            width="20"
            height="4"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M12 7.5V21" stroke="currentColor" strokeWidth="1.5" />
          {/* 리본 루프 */}
          <path
            d="M12 7.5C12 7.5 9 5 9 3.5C9 2.672 9.672 2 10.5 2C11.328 2 12 2.672 12 3.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M12 7.5C12 7.5 15 5 15 3.5C15 2.672 14.328 2 13.5 2C12.672 2 12 2.672 12 3.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

function InvestIcon({
  state = 'default',
  ...props
}: { state?: IconState } & SVGProps<SVGSVGElement>) {
  const isActive = state === 'active';
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {isActive ? (
        /* active: filled */
        <path d="M3 18L9 11L13 15L17 9L21 12V18H3ZM3 18L9 11L13 15L17 9L21 6" fill="currentColor" />
      ) : (
        /* default: outline 차트 */
        <path
          d="M3 18L9 11L13 15L17 9L21 6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function HamburgerIcon({
  state = 'default',
  ...props
}: { state?: IconState } & SVGProps<SVGSVGElement>) {
  const isActive = state === 'active';
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {isActive ? (
        /* active: bold 햄버거 */
        <>
          <rect x="3" y="5.5" width="18" height="2.5" rx="1.25" fill="currentColor" />
          <rect x="3" y="10.75" width="18" height="2.5" rx="1.25" fill="currentColor" />
          <rect x="3" y="16" width="18" height="2.5" rx="1.25" fill="currentColor" />
        </>
      ) : (
        /* default: outline 햄버거 */
        <>
          <line
            x1="3"
            y1="6.5"
            x2="21"
            y2="6.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="3"
            y1="12"
            x2="21"
            y2="12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <line
            x1="3"
            y1="17.5"
            x2="21"
            y2="17.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

function KakaobankAiIcon({
  state = 'default',
  ...props
}: { state?: IconState } & SVGProps<SVGSVGElement>) {
  /* 카카오뱅크 AI 로고 심볼 — 다이아몬드/스파크 형태 */
  const isColor = state === 'color';

  const sparkFill = isColor ? 'url(#kakaobank-ai-gradient)' : 'currentColor';
  const opacity = state === 'default' ? 0.8 : 1;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
      {...props}
    >
      {isColor && (
        <defs>
          <linearGradient
            id="kakaobank-ai-gradient"
            x1="5"
            y1="3"
            x2="21.5"
            y2="22"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--primitive-yellow-300)" />
            <stop offset="100%" stopColor="var(--primitive-yellow-600)" />
          </linearGradient>
        </defs>
      )}
      {/* 큰 스파크 (위쪽) */}
      <path
        d="M12 3L13.5 8.5L19 10L13.5 11.5L12 17L10.5 11.5L5 10L10.5 8.5L12 3Z"
        fill={sparkFill}
      />
      {/* 작은 스파크 (오른쪽 아래) */}
      <path
        d="M18 15L18.9 17.6L21.5 18.5L18.9 19.4L18 22L17.1 19.4L14.5 18.5L17.1 17.6L18 15Z"
        fill={sparkFill}
      />
    </svg>
  );
}

// ─── 메인 Icon 컴포넌트 ────────────────────────────────────────────────────

const ICON_COMPONENTS: Record<
  IconName,
  (props: { state?: IconState } & SVGProps<SVGSVGElement>) => ReactElement
> = {
  star: (p) => <StarIcon {...p} />,
  bell: (p) => <BellIcon {...p} />,
  'id-card': (p) => <IdCardIcon {...p} />,
  more: (p) => <MoreIcon {...p} />,
  home: HomeIcon,
  benefit: BenefitIcon,
  invest: InvestIcon,
  hamburger: HamburgerIcon,
  'kakaobank-ai': KakaobankAiIcon,
};

export function Icon({
  name,
  size = 24,
  state = 'default',
  'aria-label': ariaLabel,
  style,
  ...rest
}: IconProps) {
  const Component = ICON_COMPONENTS[name];

  const svgStyle: CSSProperties = {
    width: size,
    height: size,
    display: 'inline-block',
    flexShrink: 0,
    color: 'var(--color-icon-primary)',
    ...style,
  };

  const a11yProps = ariaLabel
    ? { role: 'img' as const, 'aria-label': ariaLabel }
    : { 'aria-hidden': true as const };

  return <Component state={state} style={svgStyle} {...a11yProps} {...rest} />;
}
