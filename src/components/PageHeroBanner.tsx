'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useBrandPreview } from '@/context/BrandPreviewContext';

interface PageHeroBannerProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
}

export function PageHeroBanner({
  title,
  subtitle,
  breadcrumbLabel,
}: PageHeroBannerProps) {
  const { t } = useLanguage();
  const { brand } = useBrandPreview();
  const displayMotto = brand.motto.trim() || t.brand.motto;

  return (
    <section className="relative bg-brand-primary text-white overflow-hidden border-b border-brand-accent/30">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,color-mix(in_srgb,var(--brand-accent)_16%,transparent),transparent_55%)] pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <nav
          aria-label={t.nav.breadcrumbLabel}
          className="flex items-center gap-1.5 text-xs text-slate-300 mb-4"
        >
          <Link
            href="/"
            className="hover:text-brand-accent-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light rounded"
          >
            {t.nav.home}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-accent" aria-hidden="true" />
          <span className="text-brand-accent-light font-medium">{breadcrumbLabel}</span>
        </nav>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white max-w-3xl text-balance">
          {title}
        </h1>
        <div className="flex items-center gap-3 mt-4">
          <span className="h-[1px] w-12 bg-brand-accent" aria-hidden="true" />
          <span className="font-serif italic text-sm text-brand-accent-light">
            {displayMotto}
          </span>
        </div>
        <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
