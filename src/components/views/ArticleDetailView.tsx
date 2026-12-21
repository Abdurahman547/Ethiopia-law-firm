'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PageHeroBanner } from '@/components/PageHeroBanner';

interface ArticleDetailViewProps {
  articleId: string;
}

export function ArticleDetailView({ articleId }: ArticleDetailViewProps) {
  const { t } = useLanguage();
  const article =
    t.articles.items.find((item) => item.id === articleId) ?? t.articles.items[0];
  const related = t.articles.items
    .filter((item) => item.id !== article.id)
    .slice(0, 2);

  return (
    <div>
      <PageHeroBanner
        title={article.titlePlaceholder}
        subtitle={`${article.categoryLabel} · ${article.datePlaceholder} · ${article.readTime}`}
        breadcrumbLabel={t.nav.articles}
      />

      <article className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-accent-dark transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.articles.backToArticles}</span>
            </Link>
            <div className="text-xs text-slate-500">
              <span>{t.articles.authorLabel}:</span>{' '}
              <span className="font-medium text-slate-700">{article.authorPlaceholder}</span>
            </div>
          </div>

          <div className="rounded-xl border border-brand-accent/60 bg-[#F8FAFC] px-5 py-4 flex items-start gap-3 text-sm text-slate-700">
            <Info className="w-5 h-5 text-brand-accent-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span>{article.disclaimer}</span>
          </div>

          <p className="text-lg sm:text-xl font-serif text-brand-primary leading-relaxed">
            {article.summaryPlaceholder}
          </p>

          <div className="space-y-5 text-base sm:text-[17px] text-slate-700 leading-[1.75]">
            {article.bodyParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {article.keyTakeaways.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 space-y-4">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
                {t.articles.keyTakeawaysHeading}
              </h2>
              <ul className="space-y-2.5">
                {article.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <CheckCircle2
                      className="w-4 h-4 text-brand-accent shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related Articles */}
          <div className="pt-8 border-t border-slate-200 space-y-5">
            <h2 className="font-serif text-2xl font-bold text-brand-primary">
              {t.articles.relatedHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/articles/${item.id}`}
                  className="group rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between gap-4 hover:border-brand-accent transition-colors"
                >
                  <div className="space-y-2">
                    <div className="text-xs text-slate-500">
                      <span className="font-semibold text-brand-accent-dark">
                        {item.categoryLabel}
                      </span>{' '}
                      · <span>{item.readTime}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-brand-primary group-hover:text-brand-secondary leading-snug">
                      {item.titlePlaceholder}
                    </h3>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary group-hover:text-brand-accent-dark">
                    <span>{t.articles.readArticle}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
