'use client';

import React, { useState } from 'react';
import { Info, ShieldAlert, ChevronDown, ChevronUp, Pencil, ArrowLeftRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useBrandPreview } from '@/context/BrandPreviewContext';
import { LaLiCredit } from '@/components/LaLiCredit';

interface DemoNoticeBannerProps {
  variant?: 'banner' | 'inline';
}

export function DemoNoticeBanner({ variant = 'banner' }: DemoNoticeBannerProps) {
  const { t } = useLanguage();
  const {
    hasCustomDetails,
    isCustomized,
    viewMode,
    setViewMode,
    openDrawer,
  } = useBrandPreview();
  const [expanded, setExpanded] = useState(true);

  if (variant === 'inline') {
    return (
      <div
        role="note"
        aria-label={t.demoNotice.contactWarningTitle}
        className="rounded-xl border border-brand-accent/60 bg-[#F8FAFC] px-5 py-4 flex items-start gap-3"
      >
        <ShieldAlert
          className="w-5 h-5 text-brand-accent-dark shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1 text-sm leading-relaxed text-slate-700">
          <p className="font-semibold text-brand-primary">
            {t.demoNotice.contactWarningTitle}
          </p>
          <p>{t.demoNotice.contactWarningBody}</p>
        </div>
      </div>
    );
  }

  return (
    <section
      aria-label={t.demoNotice.badge}
      className="bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="rounded-2xl border border-brand-accent/45 bg-white overflow-hidden">
          <div className="px-5 sm:px-6 py-3.5 bg-brand-secondary text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Info className="w-4 h-4 text-brand-accent-light shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold text-brand-accent-light tracking-wide whitespace-nowrap">
                {t.demoNotice.badge}
              </span>
              <span aria-hidden="true" className="text-white/30 hidden sm:inline">
                ·
              </span>
              <span className="text-sm font-medium text-white truncate hidden sm:inline">
                {viewMode === 'original' && hasCustomDetails
                  ? t.customizer.showingOriginalBanner
                  : t.demoNotice.heading}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {hasCustomDetails && (
                <button
                  type="button"
                  onClick={() => setViewMode(viewMode === 'custom' ? 'original' : 'custom')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/30 bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {viewMode === 'custom'
                      ? t.customizer.viewModeOriginal
                      : t.customizer.viewModeCustom}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-brand-accent-light text-brand-primary text-xs font-bold hover:brightness-105 transition-all cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isCustomized
                    ? t.customizer.openButtonActive
                    : t.customizer.openButton}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-200 hover:text-brand-accent-light transition-colors cursor-pointer whitespace-nowrap px-2 py-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light"
              >
                <span>{expanded ? t.demoNotice.dismissLabel : t.demoNotice.badge}</span>
                {expanded ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {expanded && (
            <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5 text-sm text-slate-700 leading-relaxed max-w-2xl">
                {t.demoNotice.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
              <div className="shrink-0">
                <LaLiCredit variant="light" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
