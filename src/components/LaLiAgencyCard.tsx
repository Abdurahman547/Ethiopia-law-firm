'use client';

import React from 'react';
import { Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { LALI_AGENCY } from '@/lib/agency';
import { useLanguage } from '@/context/LanguageContext';

export function LaLiAgencyCard() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={LALI_AGENCY.name}
      className="rounded-2xl border border-[#0F172A]/15 bg-[#0F172A] text-white overflow-hidden"
    >
      <div className="p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 max-w-2xl">
          <div className="bg-white rounded-xl px-4 py-2.5 shrink-0 border border-white/20">
            <img
              src={LALI_AGENCY.logoUrl}
              alt={`${LALI_AGENCY.name} — ${LALI_AGENCY.slogan}`}
              referrerPolicy="no-referrer"
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#F72585] tracking-wide">
              {t.demoNotice.agencyBadge}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {t.demoNotice.agencyCardTitle}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t.demoNotice.agencyCardBody}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={LALI_AGENCY.phoneHref}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/25 bg-white/5 text-white text-sm font-semibold hover:bg-white/15 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F72585]"
          >
            <Phone className="w-4 h-4 text-[#F72585]" aria-hidden="true" />
            <span className="tabular-nums">
              {t.demoNotice.agencyCallLabel}: {LALI_AGENCY.phoneDisplay}
            </span>
          </a>

          <a
            href={LALI_AGENCY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F72585] text-white text-sm font-semibold hover:bg-[#e11d77] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t.demoNotice.agencyWhatsappLabel}</span>
          </a>

          <a
            href={LALI_AGENCY.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#0F172A] text-sm font-semibold hover:bg-slate-100 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F72585]"
          >
            <span>{t.demoNotice.agencyWebsiteLabel}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
