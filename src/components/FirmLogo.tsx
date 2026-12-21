'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useBrandPreview } from '@/context/BrandPreviewContext';

interface FirmLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function FirmLogo({ variant = 'light', compact = false }: FirmLogoProps) {
  const { t } = useLanguage();
  const { brand } = useBrandPreview();
  const isDark = variant === 'dark';

  const displayName = brand.firmName.trim() || t.brand.name;
  const displaySubtitle = brand.firmSubtitle.trim() || t.brand.subTitle;
  const displayMotto = brand.motto.trim() || t.brand.motto;

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 shrink-0 select-none max-w-full">
      {brand.logoDataUrl ? (
        <div
          className={`rounded-lg overflow-hidden shrink-0 border flex items-center justify-center bg-white ${
            compact ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-10 h-10 sm:w-12 sm:h-12'
          } ${isDark ? 'border-brand-accent-light/60' : 'border-slate-200'}`}
        >
          <img
            src={brand.logoDataUrl}
            alt={displayName}
            className="w-full h-full object-contain p-0.5"
          />
        </div>
      ) : (
        <svg
          viewBox="0 0 64 64"
          className={
            compact
              ? 'w-9 h-9 sm:w-10 sm:h-10 shrink-0'
              : 'w-9 h-9 min-[375px]:w-10 min-[375px]:h-10 sm:w-11 sm:h-11 shrink-0'
          }
          aria-hidden="true"
        >
          <circle
            cx="32"
            cy="32"
            r="29"
            fill={isDark ? 'var(--brand-secondary)' : '#FFFFFF'}
            stroke="var(--brand-accent)"
            strokeWidth="2.2"
          />
          <circle
            cx="32"
            cy="32"
            r="25"
            fill="none"
            stroke={isDark ? 'var(--brand-accent-light)' : 'var(--brand-primary)'}
            strokeWidth="1.4"
          />
          <line
            x1="32"
            y1="14"
            x2="32"
            y2="41"
            stroke={isDark ? 'var(--brand-accent-light)' : 'var(--brand-primary)'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="18"
            y1="20"
            x2="46"
            y2="20"
            stroke={isDark ? 'var(--brand-accent-light)' : 'var(--brand-primary)'}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M18 20 L13.5 31.5 M18 20 L22.5 31.5"
            stroke="var(--brand-accent)"
            strokeWidth="1.3"
          />
          <path
            d="M12.5 31.5 Q18 35.5 23.5 31.5 Z"
            fill={isDark ? 'var(--brand-accent-light)' : 'var(--brand-primary)'}
          />
          <path
            d="M46 20 L41.5 31.5 M46 20 L50.5 31.5"
            stroke="var(--brand-accent)"
            strokeWidth="1.3"
          />
          <path
            d="M40.5 31.5 Q46 35.5 51.5 31.5 Z"
            fill={isDark ? 'var(--brand-accent-light)' : 'var(--brand-primary)'}
          />
          <path
            d="M19 42 Q26 39.5 32 43 Q38 39.5 45 42 L43.5 47.5 Q37.5 45.5 32 48.5 Q26.5 45.5 20.5 47.5 Z"
            fill="none"
            stroke={isDark ? '#FFFFFF' : 'var(--brand-primary)'}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line
            x1="32"
            y1="43"
            x2="32"
            y2="48.5"
            stroke="var(--brand-accent)"
            strokeWidth="1.4"
          />
        </svg>
      )}

      <div className="flex flex-col leading-none min-w-0 max-w-[170px] sm:max-w-[230px]">
        <span
          className={`font-serif text-[13px] min-[375px]:text-[14px] sm:text-[15.5px] font-bold tracking-[0.03em] truncate ${
            isDark ? 'text-white' : 'text-brand-primary'
          }`}
        >
          {displayName}
        </span>

        <div className="flex items-center gap-1.5 mt-1">
          <span className="h-[1px] w-2 bg-brand-accent shrink-0" aria-hidden="true" />
          <span
            className={`text-[8.5px] sm:text-[9px] font-semibold tracking-[0.14em] uppercase truncate ${
              isDark ? 'text-brand-accent-light' : 'text-brand-secondary'
            }`}
          >
            {displaySubtitle}
          </span>
          <span className="h-[1px] w-2 bg-brand-accent shrink-0" aria-hidden="true" />
        </div>

        <span
          className={`font-serif italic text-[9px] sm:text-[10px] mt-0.5 truncate ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {displayMotto}
        </span>
      </div>
    </div>
  );
}
