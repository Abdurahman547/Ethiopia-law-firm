'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useBrandPreview } from '@/context/BrandPreviewContext';
import { PracticeCategoryKey } from '@/lib/i18n';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { ResilientImage } from '@/components/ResilientImage';

const VALID_AREAS: PracticeCategoryKey[] = [
  'civil',
  'commercial',
  'family',
  'labor',
  'property',
  'criminal',
  'contracts',
];

function isValidArea(value: string | null): value is PracticeCategoryKey {
  return value !== null && VALID_AREAS.includes(value as PracticeCategoryKey);
}

export function ServicesView() {
  const { t } = useLanguage();
  const { brand } = useBrandPreview();
  const searchParams = useSearchParams();
  const areaParam = searchParams.get('area');

  const [activeFilter, setActiveFilter] = useState<'all' | PracticeCategoryKey>(() =>
    isValidArea(areaParam) ? areaParam : 'all'
  );

  // Sync filter whenever route query parameter changes (e.g. clicking footer links while on /services)
  useEffect(() => {
    if (isValidArea(areaParam)) {
      setActiveFilter(areaParam);
    } else if (areaParam === null) {
      setActiveFilter('all');
    }
  }, [areaParam]);

  const handleSelectFilter = (next: 'all' | PracticeCategoryKey) => {
    setActiveFilter(next);
    if (typeof window !== 'undefined') {
      const nextUrl = next === 'all' ? '/services' : `/services?area=${next}`;
      window.history.replaceState(null, '', nextUrl);
    }
  };

  const displayLocation = brand.location.trim() || t.brand.location;

  const filteredItems =
    activeFilter === 'all'
      ? t.services.items
      : t.services.items.filter((item) => item.id === activeFilter);

  return (
    <div>
      <PageHeroBanner
        title={t.services.pageTitle}
        subtitle={t.services.pageSubtitle}
        breadcrumbLabel={t.nav.services}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Honesty Notice */}
          <div className="rounded-xl border border-brand-accent/60 bg-[#F8FAFC] px-5 py-4 flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
            <Info className="w-5 h-5 text-brand-accent-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.services.placeholderBanner}</span>
          </div>

          {/* Interactive Practice Category Filter Tabs (7 categories + All) */}
          <div
            role="tablist"
            aria-label={t.services.pageTitle}
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 border border-slate-200 w-full sm:w-fit max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => handleSelectFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-left sm:whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                activeFilter === 'all'
                  ? 'bg-brand-primary text-white'
                  : 'text-slate-700 hover:text-brand-primary hover:bg-white/80'
              }`}
            >
              {t.services.filterAll}
            </button>
            {t.services.items.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === item.id}
                onClick={() => handleSelectFilter(item.id)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold text-left sm:whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  activeFilter === item.id
                    ? 'bg-brand-primary text-white'
                    : 'text-slate-700 hover:text-brand-primary hover:bg-white/80'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>

          {/* Practice Area Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredItems.map((item) => {
              const originalIndex = t.services.items.findIndex((entry) => entry.id === item.id);
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-brand-accent transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                      <span className="font-semibold text-brand-accent-dark tabular-nums">
                        0{originalIndex + 1}. {item.placeholderNote}
                      </span>
                      <span>{displayLocation}</span>
                    </div>

                    <div>
                      <h2 className="font-serif text-2xl font-bold text-brand-primary">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-slate-500">
                        {item.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="pt-4 border-t border-slate-100">
                      <h3 className="text-xs font-semibold text-slate-500 mb-3">
                        {t.services.scopeHeading}
                      </h3>
                      <ul className="space-y-2">
                        {item.scopeItems.map((scope) => (
                          <li
                            key={scope}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-brand-accent shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{scope}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-xs text-slate-500 italic">
                      {t.services.confirmationNote}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
                    <Link
                      href={`/contact?area=${item.id}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-brand-primary text-white text-sm font-semibold hover:bg-brand-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      <span>{t.services.inquireCta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Editorial Legal Library Highlight */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 aspect-[4/3] lg:h-full">
              <ResilientImage
                src="/images/services_legal_books.jpg"
                alt="Classic legal code volumes and desk pen"
                fallbackTitle={t.services.pageTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
                {t.homeOverview.consultationBannerTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.homeOverview.consultationBannerBody}
              </p>
              <Link
                href="/contact"
                className="btn-gold-metallic inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                <span>{t.homeOverview.consultationBannerCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
