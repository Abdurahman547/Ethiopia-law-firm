'use client';

import React from 'react';
import Link from 'next/link';
import { UserRound, ArrowRight, Info } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PageHeroBanner } from '@/components/PageHeroBanner';

export function TeamView() {
  const { t } = useLanguage();

  return (
    <div>
      <PageHeroBanner
        title={t.team.pageTitle}
        subtitle={t.team.pageSubtitle}
        breadcrumbLabel={t.nav.team}
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Honesty Notice */}
          <div className="rounded-xl border border-brand-accent/60 bg-[#F8FAFC] px-5 py-4 flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
            <Info className="w-5 h-5 text-brand-accent-dark shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t.team.placeholderNotice}</span>
          </div>

          {/* Sample Practitioner Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.team.members.map((member, idx) => (
              <article
                key={member.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="bg-gradient-to-br from-brand-primary to-brand-secondary h-48 flex flex-col items-center justify-center text-white border-b border-brand-accent/30 px-4">
                    <div className="w-16 h-16 rounded-full border border-brand-accent-light/65 bg-brand-primary flex items-center justify-center mb-3 font-serif text-lg font-bold text-brand-accent-light">
                      <UserRound className="w-7 h-7 text-brand-accent-light" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-slate-200 tracking-wide">
                      0{idx + 1}. {member.sampleNotice}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div>
                      <h2 className="font-serif text-xl font-bold text-brand-primary">
                        {member.namePlaceholder}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-brand-accent-dark">
                        {member.rolePlaceholder}
                      </p>
                    </div>

                    <dl className="space-y-3 pt-3 border-t border-slate-100 text-sm">
                      <div>
                        <dt className="text-xs font-semibold text-slate-500">
                          {t.team.credentialsLabel}
                        </dt>
                        <dd className="text-slate-700 mt-0.5">
                          {member.credentialsPlaceholder}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-slate-500">
                          {t.team.focusLabel}
                        </dt>
                        <dd className="text-slate-700 mt-0.5">
                          {member.focusPlaceholder}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-slate-500">
                          {t.team.languagesLabel}
                        </dt>
                        <dd className="text-slate-700 mt-0.5">
                          {member.languagesPlaceholder}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
                {t.homeOverview.consultationBannerTitle}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {t.homeOverview.consultationBannerBody}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-brand-primary text-white text-sm font-semibold hover:bg-brand-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.team.contactTeamCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
