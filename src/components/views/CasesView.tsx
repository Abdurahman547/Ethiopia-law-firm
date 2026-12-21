'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Info, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { CaseStudyItem, PracticeCategoryKey } from '@/lib/i18n';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { ResilientImage } from '@/components/ResilientImage';
import { lockScroll } from '@/lib/scrollLock';

export function CasesView() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const caseParam = searchParams.get('case');

  const [filter, setFilter] = useState<'all' | PracticeCategoryKey>('all');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  // Sync deep-linked ?case=<id> parameter (e.g., from Home featured case cards)
  useEffect(() => {
    if (!caseParam) {
      setSelectedCaseId(null);
      return;
    }
    const exists = t.cases.items.some((item) => item.id === caseParam);
    if (exists) {
      setSelectedCaseId(caseParam);
    }
  }, [caseParam, t.cases.items]);

  const selectedCase: CaseStudyItem | undefined = t.cases.items.find(
    (c) => c.id === selectedCaseId
  );

  const openCaseModal = useCallback((id: string) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedCaseId(id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/cases?case=${encodeURIComponent(id)}`);
    }
  }, []);

  const closeCaseModal = useCallback(() => {
    setSelectedCaseId(null);
    if (typeof window !== 'undefined' && window.location.search.includes('case=')) {
      window.history.replaceState(null, '', '/cases');
    }
  }, []);

  // Lock background scroll safely, handle Escape, and manage modal focus
  useEffect(() => {
    if (!selectedCase) {
      if (lastFocusedRef.current?.isConnected) {
        lastFocusedRef.current.focus();
      }
      lastFocusedRef.current = null;
      return;
    }

    const releaseScroll = lockScroll();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeCaseModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      releaseScroll();
    };
  }, [selectedCase, closeCaseModal]);

  const categories = Array.from(
    new Map(t.cases.items.map((item) => [item.category, item.categoryLabel])).entries()
  );

  const filteredCases =
    filter === 'all'
      ? t.cases.items
      : t.cases.items.filter((item) => item.category === filter);

  return (
    <div>
      <PageHeroBanner
        title={t.cases.pageTitle}
        subtitle={t.cases.pageSubtitle}
        breadcrumbLabel={t.nav.cases}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Honesty / Fictional Demo Notice */}
          <div className="rounded-xl border border-brand-accent/60 bg-[#F8FAFC] px-5 py-4 flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
            <Info className="w-5 h-5 text-brand-accent-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.cases.demoBanner}</span>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label={t.cases.pageTitle}
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 border border-slate-200 w-full sm:w-fit max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold sm:whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                filter === 'all'
                  ? 'bg-brand-primary text-white'
                  : 'text-slate-700 hover:text-brand-primary hover:bg-white/80'
              }`}
            >
              {t.cases.filterAll}
            </button>
            {categories.map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold sm:whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  filter === key
                    ? 'bg-brand-primary text-white'
                    : 'text-slate-700 hover:text-brand-primary hover:bg-white/80'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Case Studies Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCases.map((item) => (
              <article
                key={item.id}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-brand-accent transition-colors duration-150"
              >
                <div>
                  <div className="relative aspect-[16/10] bg-brand-secondary overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.categoryLabel}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-brand-primary/65 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-brand-accent-dark">
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{t.cases.fictionalTag}</span>
                    </div>

                    <h2 className="font-serif text-xl font-bold text-brand-primary leading-snug">
                      {item.title}
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      <span className="font-semibold text-brand-primary">
                        {t.cases.issueLabel}:
                      </span>{' '}
                      {item.legalIssue}
                    </p>

                    <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-slate-100">
                      {item.demoStatement}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => openCaseModal(item.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-accent-dark transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded"
                  >
                    <span>{t.cases.readCaseCta}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
          onClick={closeCaseModal}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[88dvh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0">
                <span className="font-semibold text-brand-accent-dark truncate">
                  {selectedCase.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{t.cases.fictionalTag}</span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeCaseModal}
                aria-label={t.cases.closeCaseCta}
                className="w-9 h-9 rounded-md border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[16/9] bg-brand-secondary overflow-hidden">
              <ResilientImage
                src={selectedCase.image}
                alt={selectedCase.imageAlt}
                fallbackTitle={selectedCase.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <h2
                id="case-modal-title"
                className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary leading-tight"
              >
                {selectedCase.title}
              </h2>

              <dl className="space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
                <div className="pt-4 border-t border-slate-100">
                  <dt className="text-xs font-semibold text-brand-accent-dark mb-1">
                    {t.cases.issueLabel}
                  </dt>
                  <dd>{selectedCase.legalIssue}</dd>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <dt className="text-xs font-semibold text-brand-accent-dark mb-1">
                    {t.cases.backgroundLabel}
                  </dt>
                  <dd>{selectedCase.background}</dd>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <dt className="text-xs font-semibold text-brand-accent-dark mb-1">
                    {t.cases.approachLabel}
                  </dt>
                  <dd>{selectedCase.approach}</dd>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <dt className="text-xs font-semibold text-brand-accent-dark mb-1">
                    {t.cases.outcomeLabel}
                  </dt>
                  <dd className="font-medium text-brand-primary">{selectedCase.outcome}</dd>
                </div>
              </dl>

              <div className="rounded-xl border border-brand-accent/60 bg-[#F8FAFC] p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <Info className="w-4 h-4 text-brand-accent-dark shrink-0 mt-0.5" aria-hidden="true" />
                <span>{selectedCase.demoStatement}</span>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/contact?area=${selectedCase.category}`}
                  className="btn-gold-metallic inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                >
                  <span>{t.cases.inquireSimilarCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={closeCaseModal}
                  className="px-5 py-2.5 rounded-md bg-brand-primary text-white text-sm font-semibold hover:bg-brand-secondary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  {t.cases.closeCaseCta}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
