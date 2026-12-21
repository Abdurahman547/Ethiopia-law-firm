'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin, FileText, ShieldAlert, UserRound } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useBrandPreview } from '@/context/BrandPreviewContext';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { ResilientImage } from '@/components/ResilientImage';

export function AboutView() {
  const { t } = useLanguage();
  const { brand } = useBrandPreview();
  const displayLocation = brand.location.trim() || t.contact.cityValue;

  return (
    <div>
      <PageHeroBanner
        title={t.about.pageTitle}
        subtitle={t.about.pageSubtitle}
        breadcrumbLabel={t.nav.about}
      />

      {/* Lawyer Profile Placeholder & Mission */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-2xl border border-dashed border-brand-accent bg-[#F8FAFC] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-brand-primary border border-brand-accent flex items-center justify-center shrink-0">
              <UserRound className="w-9 h-9 text-brand-accent-light" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-brand-accent-dark">
                {t.about.profileLabel}
              </p>
              <h2 className="font-serif text-2xl font-bold text-brand-primary">
                {t.about.profileTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                {t.about.profileBody}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
                  {t.about.missionTitle}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {t.about.missionBody}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
                  {t.about.visionTitle}
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {t.about.visionBody}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3]">
                <ResilientImage
                  src="/images/about_law_office.jpg"
                  alt="Law firm consultation room"
                  fallbackTitle={t.about.pageTitle}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary mb-8">
            {t.about.valuesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.about.valuesList.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-2.5"
              >
                <div className="text-xs font-semibold text-brand-accent-dark tabular-nums">
                  0{idx + 1}.
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-primary">
                  {val.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clearly Marked Placeholders for Firm History & Bar Credentials */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-xl border border-dashed border-brand-accent bg-amber-50/35 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-brand-accent-dark">
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.about.historyPlaceholderNotice}</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-primary">
                {t.about.historySectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {t.about.historyPlaceholderBody}
              </p>
            </div>

            <div className="rounded-xl border border-dashed border-brand-accent bg-amber-50/35 p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-brand-accent-dark">
                <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.about.historyPlaceholderNotice}</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-primary">
                {t.about.credentialsTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {t.about.credentialsPlaceholderBody}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-brand-primary text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-accent-light tracking-wide">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{displayLocation}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                {t.about.presenceTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t.about.presenceBody}
              </p>
            </div>

            <Link
              href="/contact"
              className="btn-gold-metallic inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap shrink-0"
            >
              <span>{t.hero.cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
