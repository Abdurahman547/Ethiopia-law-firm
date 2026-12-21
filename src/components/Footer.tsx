'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Info } from 'lucide-react';
import { FirmLogo } from '@/components/FirmLogo';
import { LaLiCredit } from '@/components/LaLiCredit';
import { useLanguage } from '@/context/LanguageContext';
import { useBrandPreview } from '@/context/BrandPreviewContext';

export function Footer() {
  const { t } = useLanguage();
  const { brand } = useBrandPreview();
  const year = new Date().getFullYear();

  const quickLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/cases', label: t.nav.cases },
    { href: '/articles', label: t.nav.articles },
    { href: '/team', label: t.nav.team },
    { href: '/contact', label: t.nav.contact },
  ];

  const displayCopyright = brand.firmName.trim()
    ? `${brand.firmName.trim()} ${t.footer.demoPreviewSuffix}`
    : t.footer.copyright;

  return (
    <footer className="bg-brand-dark text-slate-200 border-t border-brand-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top: Demo Law Firm Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <FirmLogo variant="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              {t.footer.description}
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-brand-accent-light">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{brand.location.trim() || t.contact.cityValue}</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 hover:text-brand-accent-light transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              {t.footer.practiceAreasTitle}
            </h3>
            <ul className="space-y-2">
              {t.services.items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/services?area=${item.id}`}
                    className="text-sm text-slate-300 hover:text-brand-accent-light transition-colors duration-150"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white tracking-wide">
              {t.footer.officeTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.contact.addressPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.contact.phoneOfficePlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.contact.emailOfficePlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.contact.hoursPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Short Demo Notice */}
        <div className="mt-10 rounded-xl border border-white/10 bg-brand-primary/70 px-4 py-3 flex items-start gap-2.5 text-xs text-slate-300">
          <Info className="w-4 h-4 text-brand-accent-light shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.demoNotice.shortFooterNotice}</span>
        </div>

        {/* Separate Bottom Agency Credit Bar — Real LaLi Digital Service */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-0.5 text-xs text-slate-400">
            <p>
              © <span suppressHydrationWarning>{year}</span> {displayCopyright}
            </p>
            <p>{t.footer.disclaimer}</p>
          </div>
          <LaLiCredit variant="dark" showLinks />
        </div>
      </div>
    </footer>
  );
}
