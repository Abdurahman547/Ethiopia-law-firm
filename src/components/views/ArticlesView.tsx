'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Info, Search, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PracticeCategoryKey } from '@/lib/i18n';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export function ArticlesView() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<'all' | PracticeCategoryKey | 'general'>('all');
  const [query, setQuery] = useState('');

  const categories = Array.from(
    new Map(t.articles.items.map((item) => [item.category, item.categoryLabel])).entries()
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredArticles = t.articles.items.filter((article) => {
    const matchesCategory = filter === 'all' || article.category === filter;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      article.titlePlaceholder.toLowerCase().includes(normalizedQuery) ||
      article.summaryPlaceholder.toLowerCase().includes(normalizedQuery) ||
      article.categoryLabel.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div>
      <PageHeroBanner
        title={t.articles.pageTitle}
        subtitle={t.articles.pageSubtitle}
        breadcrumbLabel={t.nav.articles}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Honesty Notice */}
          <div className="rounded-xl border border-brand-accent/60 bg-[#F8FAFC] px-5 py-4 flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
            <Info className="w-5 h-5 text-brand-accent-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.articles.placeholderNotice}</span>
          </div>

          {/* Search & Category Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label={t.articles.pageTitle}
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 border border-slate-200 w-full lg:w-fit"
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
                {t.articles.filterAll}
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

            <div className="relative w-full lg:w-80">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={t.articles.searchLabel}
                placeholder={t.articles.searchPlaceholder}
                className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={t.articles.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Articles Grid linking to dedicated Article Detail Pages */}
          {filteredArticles.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-10 text-center space-y-3">
              <p className="text-sm sm:text-base text-slate-600">
                {t.articles.noResults}
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setQuery('');
                }}
                className="px-4 py-2 rounded-md bg-brand-primary text-white text-xs sm:text-sm font-semibold hover:bg-brand-secondary transition-colors cursor-pointer"
              >
                {t.articles.clearSearch}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="group rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between gap-5 hover:border-brand-accent transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-brand-accent-dark">
                        {article.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.datePlaceholder}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary leading-snug group-hover:text-brand-secondary">
                      <Link
                        href={`/articles/${article.id}`}
                        className="hover:underline decoration-brand-accent underline-offset-4"
                      >
                        {article.titlePlaceholder}
                      </Link>
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {article.summaryPlaceholder}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <Link
                      href={`/articles/${article.id}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary group-hover:text-brand-accent-dark transition-colors"
                    >
                      <span>{t.articles.readArticle}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <span className="text-xs text-slate-400">
                      {article.authorPlaceholder}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
