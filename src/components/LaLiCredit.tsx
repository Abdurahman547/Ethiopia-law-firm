'use client';

import React from 'react';
import { Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { LALI_AGENCY } from '@/lib/agency';
import { useLanguage } from '@/context/LanguageContext';

interface LaLiCreditProps {
  variant?: 'dark' | 'light';
  showLinks?: boolean;
}

export function LaLiCredit({ variant = 'dark', showLinks = false }: LaLiCreditProps) {
  const { t } = useLanguage();
  const isDark = variant === 'dark';

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-3 rounded-xl px-3.5 py-2.5 border ${
        isDark
          ? 'bg-[#0F172A] border-white/15 text-white'
          : 'bg-white border-slate-200 text-[#0F172A]'
      }`}
    >
      <div className="w-9 h-9 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0 overflow-hidden border border-slate-200/70">
        <img
          src={LALI_AGENCY.iconUrl}
          alt={LALI_AGENCY.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex flex-col leading-tight min-w-0">
        <span
          className={`text-[11px] font-medium ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {t.demoNotice.agencyAttribution}{' '}
          <strong className={isDark ? 'text-white font-semibold' : 'text-[#0F172A] font-semibold'}>
            {LALI_AGENCY.name}
          </strong>
        </span>
        <span className="text-[11px] font-semibold text-[#F72585]">
          {LALI_AGENCY.slogan}
        </span>
      </div>

      {showLinks && (
        <div
          className={`flex flex-wrap items-center gap-2 pl-2 border-l text-[11px] ${
            isDark ? 'border-white/15' : 'border-slate-200'
          }`}
        >
          <a
            href={LALI_AGENCY.phoneHref}
            className={`inline-flex items-center gap-1 font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F72585] rounded ${
              isDark
                ? 'text-slate-200 hover:text-white'
                : 'text-[#0F172A] hover:text-[#F72585]'
            }`}
          >
            <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">{LALI_AGENCY.phoneDisplay}</span>
          </a>
          <span aria-hidden="true" className={isDark ? 'text-white/25' : 'text-slate-300'}>
            ·
          </span>
          <a
            href={LALI_AGENCY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#F72585] hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F72585] rounded"
          >
            <MessageCircle className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{t.demoNotice.agencyWhatsappLabel}</span>
          </a>
          <span aria-hidden="true" className={isDark ? 'text-white/25' : 'text-slate-300'}>
            ·
          </span>
          <a
            href={LALI_AGENCY.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 font-medium whitespace-nowrap hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F72585] rounded ${
              isDark ? 'text-slate-200 hover:text-white' : 'text-[#0F172A]'
            }`}
          >
            <span>{t.demoNotice.agencyWebsiteShortLabel}</span>
            <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
