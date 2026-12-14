import React from 'react';
import { ProviderId } from '../types';

interface ProviderBadgeProps {
  providerId?: ProviderId;
  shortCode: string;
  badgeColor: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  shape?: 'squircle' | 'circle';
  compact?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-11 h-11',
};

const SHAPE_CLASSES = {
  squircle: 'rounded-[11px]',
  circle: 'rounded-full',
};

export const PROVIDER_BRAND_COLORS: Record<ProviderId, string> = {
  grab: '#00B14F',
  lineman: '#06C755',
  bolt: '#34D186',
  indrive: '#C0F11C',
  maxim: '#FFD100',
  tada: '#1D39FF',
};

function inferProviderId(providerId?: ProviderId, shortCode?: string): ProviderId | null {
  if (providerId) return providerId;
  switch (shortCode) {
    case 'G':
      return 'grab';
    case 'L':
      return 'lineman';
    case 'B':
      return 'bolt';
    case 'i':
      return 'indrive';
    case 'M':
      return 'maxim';
    case 'T':
      return 'tada';
    default:
      return null;
  }
}

const ProviderLogoSvg: React.FC<{ providerId: ProviderId; compact?: boolean }> = ({
  providerId,
  compact = false,
}) => {
  switch (providerId) {
    case 'grab':
      // Official Grab green (#00B14F) with white stylized Grab double-line wordmark
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#00B14F" />
          {/* Stylized Grab white wordmark with signature double-line ribbon cut */}
          <text
            x="50"
            y="61"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Kanit', 'Arial Rounded MT Bold', -apple-system, sans-serif"
            fontWeight="800"
            fontSize={compact ? '35' : '33'}
            letterSpacing="-1.2"
          >
            Grab
          </text>
          {/* Signature subtle double-line ribbon highlight across letters */}
          <text
            x="50"
            y="61"
            textAnchor="middle"
            fill="none"
            stroke="#00B14F"
            strokeWidth={compact ? '1.3' : '1.5'}
            fontFamily="'Kanit', 'Arial Rounded MT Bold', -apple-system, sans-serif"
            fontWeight="800"
            fontSize={compact ? '35' : '33'}
            letterSpacing="-1.2"
          >
            Grab
          </text>
        </svg>
      );

    case 'lineman':
      // Official LINE MAN green (#06C755) with white LINE bubble + bold MAN wordmark
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#06C755" />
          {/* Iconic white LINE speech bubble on top */}
          <path
            d="M50 14 C29 14 14 26 14 41.5 C14 54.4 24.8 65.1 40.4 68.1 C41.9 68.4 42.7 69.2 42.4 70.6 L41.5 75.4 C41.2 76.9 42.3 77.7 43.7 76.9 C54.1 71.1 86 58.6 86 41.5 C86 26 71 14 50 14 Z"
            fill="#FFFFFF"
          />
          {/* Bold green LINE inside bubble */}
          <text
            x="50"
            y="49"
            textAnchor="middle"
            fill="#06C755"
            fontFamily="'Kanit', -apple-system, sans-serif"
            fontWeight="800"
            fontSize={compact ? '23' : '22'}
            letterSpacing="0.4"
          >
            LINE
          </text>
          {/* Crisp white MAN label at base */}
          <text
            x="50"
            y="89"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Kanit', -apple-system, sans-serif"
            fontWeight="800"
            fontSize={compact ? '19' : '18'}
            letterSpacing="1.2"
          >
            MAN
          </text>
        </svg>
      );

    case 'bolt':
      // Official Bolt green (#34D186) with bold white Bolt wordmark and signature dot under the 'l'
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#34D186" />
          <text
            x="49"
            y="62"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Kanit', 'Inter', -apple-system, sans-serif"
            fontWeight="800"
            fontSize={compact ? '39' : '37'}
            letterSpacing="-1.4"
          >
            Bolt
          </text>
          {/* Signature Bolt dot tucked beneath the letter 'l' */}
          <circle cx="62.5" cy="70.5" r={compact ? '4.8' : '4.4'} fill="#FFFFFF" />
        </svg>
      );

    case 'indrive':
      // Official inDrive neon lime (#C0F11C) with integrated black 'iD' monogram
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#C0F11C" />
          {/* Lowercase 'i' dot */}
          <circle cx="28" cy="28" r="8.2" fill="#141414" />
          {/* Lowercase 'i' stem */}
          <rect x="20.5" y="42" width="15" height="35" rx="4" fill="#141414" />
          {/* Integrated bold uppercase 'D' seamlessly paired with 'i' */}
          <path
            d="M42 23 H58 C73.5 23 84 34 84 50 C84 66 73.5 77 58 77 H42 V23 Z M56.5 36.5 V63.5 H58.2 C65.5 63.5 69.5 58.2 69.5 50 C69.5 41.8 65.5 36.5 58.2 36.5 H56.5 Z"
            fill="#141414"
            fillRule="evenodd"
          />
        </svg>
      );

    case 'maxim':
      // Official Maxim yellow (#FFD100) with black 'm' + signature red 'a' + black 'xim'
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#FFD100" />
          {compact ? (
            <>
              {/* Compact pin emblem: bold black 'm' + signature red 'a' */}
              <text
                x="35"
                y="65"
                textAnchor="middle"
                fill="#141414"
                fontFamily="'Kanit', -apple-system, sans-serif"
                fontWeight="800"
                fontSize="44"
              >
                m
              </text>
              <text
                x="71"
                y="65"
                textAnchor="middle"
                fill="#E62B25"
                fontFamily="'Kanit', -apple-system, sans-serif"
                fontWeight="800"
                fontSize="44"
              >
                a
              </text>
            </>
          ) : (
            <>
              {/* Full authentic Maxim lowercase wordmark with red 'a' */}
              <text
                x="50"
                y="60"
                textAnchor="middle"
                fontFamily="'Kanit', -apple-system, sans-serif"
                fontWeight="800"
                fontSize="27"
                letterSpacing="-0.8"
              >
                <tspan fill="#141414">m</tspan>
                <tspan fill="#E62B25">a</tspan>
                <tspan fill="#141414">xim</tspan>
              </text>
              {/* Subtle red speed accent bar */}
              <rect x="24" y="68" width="52" height="4.5" rx="2.25" fill="#E62B25" />
            </>
          )}
        </svg>
      );

    case 'tada':
      // Official TADA royal blue (#1D39FF) with crisp geometric white 'TADA' wordmark
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full" aria-hidden="true">
          <rect width="100" height="100" fill="#1D39FF" />
          {/* Subtle bright cyan-white geometric spark accent */}
          <path d="M50 18 L53 26 L61 29 L53 32 L50 40 L47 32 L39 29 L47 26 Z" fill="#60A5FA" opacity="0.9" />
          <text
            x="50"
            y="68"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Kanit', -apple-system, sans-serif"
            fontWeight="800"
            fontSize={compact ? '30' : '29'}
            letterSpacing="0.5"
          >
            TADA
          </text>
        </svg>
      );
  }
};

export const ProviderBadge: React.FC<ProviderBadgeProps> = ({
  providerId,
  shortCode,
  badgeColor,
  name,
  size = 'md',
  shape = 'squircle',
  compact = false,
  className = '',
}) => {
  const resolvedId = inferProviderId(providerId, shortCode);
  const bg = resolvedId ? PROVIDER_BRAND_COLORS[resolvedId] : badgeColor;

  return (
    <div
      className={`${SIZE_CLASSES[size]} ${SHAPE_CLASSES[shape]} overflow-hidden flex items-center justify-center shrink-0 select-none shadow-[0_2px_6px_rgba(0,0,0,0.12)] ring-1 ring-black/8 dark:ring-white/15 ${className}`}
      style={{ backgroundColor: bg }}
      aria-label={name ? `${name} logo` : undefined}
    >
      {resolvedId ? (
        <ProviderLogoSvg providerId={resolvedId} compact={compact || size === 'xs'} />
      ) : (
        <span className="font-display font-bold text-white leading-none">{shortCode}</span>
      )}
    </div>
  );
};
