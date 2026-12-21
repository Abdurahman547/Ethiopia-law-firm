'use client';

import React from 'react';
import Link from 'next/link';
import {
  Scale,
  ShieldCheck,
  Handshake,
  Landmark,
  ArrowRight,
  Globe2,
  Pencil,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useBrandPreview } from '@/context/BrandPreviewContext';
import { ResilientImage } from '@/components/ResilientImage';
import { DemoNoticeBanner } from '@/components/DemoNoticeBanner';
import { LaLiAgencyCard } from '@/components/LaLiAgencyCard';

export function HomeView() {
  const { t } = useLanguage();
  const { brand, isCustomized, openDrawer } = useBrandPreview();

  const pillars = [
    { key: 'professional', icon: Scale, label: t.trustPillars.professional },
    { key: 'integrity', icon: ShieldCheck, label: t.trustPillars.integrity },
    { key: 'clientFocused', icon: Handshake, label: t.trustPillars.clientFocused },
    { key: 'justiceForAll', icon: Landmark, label: t.trustPillars.justiceForAll },
  ];

  const featuredServices = t.services.items.slice(0, 6);
  const featuredCases = t.cases.items.slice(0, 3);

  const displayFirmName = brand.firmName.trim();
  const displayLocation = brand.location.trim() || t.brand.location;
  const displayMotto = brand.motto.trim() || t.hero.motto;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-brand-primary text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src="/images/hero_gavel_scales.jpg"
            alt="Mahogany gavel, brass scales of justice, and law books"
            fallbackTitle="Ethiopia Law Firm Demo"
            className="w-full h-full object-cover object-center lg:object-right opacity-85"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/90 to-brand-primary/25"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-primary/35"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-brand-accent-light tracking-wide mb-4">
              {displayFirmName
                ? `${displayFirmName} · ${displayLocation}`
                : t.hero.demoEyebrow}
            </p>

            {displayFirmName ? (
              <div className="flex items-center gap-4">
                {brand.logoDataUrl && (
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-white p-1.5 border border-brand-accent-light/60 shrink-0 flex items-center justify-center">
                    <img
                      src={brand.logoDataUrl}
                      alt={displayFirmName}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
                <h1 className="font-serif font-bold tracking-[0.02em] leading-[1.08] text-3xl sm:text-5xl lg:text-[54px] text-white text-balance">
                  {displayFirmName}
                </h1>
              </div>
            ) : (
              <h1 className="font-serif font-bold tracking-[0.02em] sm:tracking-[0.03em] leading-[1.06] text-balance break-words">
                <span className="block text-[32px] min-[375px]:text-4xl sm:text-5xl lg:text-[58px] text-white">
                  {t.hero.titleTop}
                </span>
                <span className="block text-[32px] min-[375px]:text-4xl sm:text-5xl lg:text-[58px] text-brand-accent-light mt-1">
                  {t.hero.titleBottom}
                </span>
              </h1>
            )}

            <div className="flex items-center gap-2.5 sm:gap-4 mt-5 max-w-md">
              <span
                className="h-[1.5px] flex-1 max-w-[2.5rem] sm:max-w-[4rem] bg-gradient-to-r from-transparent to-brand-accent-light"
                aria-hidden="true"
              />
              <span className="font-serif italic text-lg min-[375px]:text-xl sm:text-2xl text-white/95 tracking-wide text-center">
                {displayMotto}
              </span>
              <span
                className="h-[1.5px] flex-1 max-w-[2.5rem] sm:max-w-[4rem] bg-gradient-to-l from-transparent to-brand-accent-light"
                aria-hidden="true"
              />
            </div>

            <p className="mt-5 font-serif italic text-lg sm:text-2xl text-slate-100/95 max-w-xl leading-snug">
              {brand.firmSubtitle.trim() || t.hero.subtitle}
            </p>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="btn-gold-metallic inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-bold tracking-wide whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-primary"
              >
                <span>{t.hero.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full border border-white/30 bg-brand-secondary/65 text-white text-sm sm:text-base font-semibold hover:border-brand-accent-light hover:text-brand-accent-light transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light"
              >
                <Pencil className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isCustomized
                    ? t.customizer.openButtonActive
                    : t.hero.secondaryCta}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 4-Pillar Trust Strip */}
        <div className="relative bg-brand-dark/95 border-t border-brand-accent/35">
          <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 [&>*:nth-child(odd)]:border-r [&>*:nth-child(odd)]:border-brand-accent/35 [&>*:nth-child(n+3)]:border-t [&>*:nth-child(n+3)]:border-brand-accent/35 lg:[&>*]:border-t-0 lg:[&>*:not(:last-child)]:border-r lg:[&>*]:border-brand-accent/40">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.key}
                    className="flex flex-col items-center justify-center text-center py-5 sm:py-6 px-2.5 sm:px-4 gap-2 min-w-0"
                  >
                    <Icon
                      className="w-6 h-6 sm:w-7 sm:h-7 text-white/95 stroke-[1.6] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm font-medium text-slate-100 tracking-wide leading-snug">
                      {pillar.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Demo Notice & Live Brand Preview Trigger */}
      <DemoNoticeBanner variant="banner" />

      {/* Firm Overview */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight text-balance">
                {t.homeOverview.sectionTitle}
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {t.homeOverview.sectionSubtitle}
              </p>

              <div className="pt-4 border-t border-slate-200 space-y-2.5">
                <div className="flex items-center gap-2 text-brand-primary font-semibold text-base">
                  <Globe2 className="w-5 h-5 text-brand-accent shrink-0" aria-hidden="true" />
                  <h3>{t.homeOverview.localHeading}</h3>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {t.homeOverview.localBody}
                </p>
              </div>

              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-brand-primary text-brand-primary text-sm font-semibold hover:bg-brand-primary hover:text-white transition-colors duration-150"
                >
                  <span>{t.homeOverview.learnMoreAbout}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
                <ResilientImage
                  src="/images/about_law_office.jpg"
                  alt="Law firm consultation room interior"
                  fallbackTitle={displayLocation}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas Preview */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight">
                {t.homeOverview.practiceHeading}
              </h2>
              <p className="mt-1.5 text-base text-slate-600 max-w-2xl">
                {t.homeOverview.practiceSubheading}
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-accent-dark transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.homeOverview.viewAllServices}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredServices.map((item, idx) => (
              <Link
                key={item.id}
                href={`/services?area=${item.id}`}
                className="group bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between hover:border-brand-accent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <div>
                  <div className="text-xs font-semibold text-brand-accent-dark tracking-wide mb-2 tabular-nums">
                    0{idx + 1}. {item.placeholderNote}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-primary group-hover:text-brand-secondary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-primary group-hover:text-brand-accent-dark">
                  <span>{t.services.inquireCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fictional Case Studies */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary tracking-tight">
                {t.homeOverview.casesHeading}
              </h2>
              <p className="mt-1.5 text-base text-slate-600 max-w-2xl">
                {t.homeOverview.casesSubheading}
              </p>
            </div>
            <Link
              href="/cases"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-primary hover:text-brand-accent-dark transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.homeOverview.viewAllCases}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCases.map((item) => (
              <Link
                key={item.id}
                href={`/cases?case=${item.id}`}
                className="group rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-brand-accent transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <div>
                  <div className="aspect-[16/10] bg-brand-secondary overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackTitle={item.categoryLabel}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs text-slate-500">
                      <span className="font-semibold text-brand-accent-dark">
                        {item.categoryLabel}
                      </span>{' '}
                      · <span>{t.homeOverview.fictionalCaseLabel}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-brand-primary leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 line-clamp-2">
                      {item.legalIssue}
                    </p>
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-primary group-hover:text-brand-accent-dark">
                  <span>{t.cases.readCaseCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Separate Agency Contact Section — LaLi Digital Service */}
      <section className="py-12 sm:py-14 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LaLiAgencyCard />
        </div>
      </section>
    </div>
  );
}
