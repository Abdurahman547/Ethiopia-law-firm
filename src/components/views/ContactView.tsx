'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useBrandPreview } from '@/context/BrandPreviewContext';
import { LANGUAGE_OPTIONS, LanguageCode } from '@/lib/i18n';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { DemoNoticeBanner } from '@/components/DemoNoticeBanner';
import { LaLiAgencyCard } from '@/components/LaLiAgencyCard';

const VALID_AREAS = [
  'civil',
  'commercial',
  'family',
  'labor',
  'property',
  'criminal',
  'contracts',
];

type ValidationErrorKey =
  | 'validationNameRequired'
  | 'validationContactRequired'
  | 'validationEmailInvalid'
  | 'validationMessageRequired';

export function ContactView() {
  const { lang, t } = useLanguage();
  const { brand } = useBrandPreview();
  const searchParams = useSearchParams();
  const areaParam = searchParams.get('area');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [practiceArea, setPracticeArea] = useState(() =>
    areaParam && VALID_AREAS.includes(areaParam) ? areaParam : 'civil'
  );
  const [preferredLang, setPreferredLang] = useState<LanguageCode>(lang);
  const [message, setMessage] = useState('');
  const [errorKey, setErrorKey] = useState<ValidationErrorKey | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPreferredLang(lang);
  }, [lang]);

  useEffect(() => {
    if (areaParam && VALID_AREAS.includes(areaParam)) {
      setPracticeArea(areaParam);
    }
  }, [areaParam]);

  const resolvedError = errorKey ? t.contact[errorKey] : null;
  const displayCity = brand.location.trim() || t.contact.cityValue;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorKey(null);

    if (!name.trim()) {
      setErrorKey('validationNameRequired');
      return;
    }

    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedEmail && !trimmedPhone) {
      setErrorKey('validationContactRequired');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorKey('validationEmailInvalid');
      return;
    }

    if (message.trim().length < 10) {
      setErrorKey('validationMessageRequired');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrorKey(null);
    setSubmitted(false);
  };

  return (
    <div>
      <PageHeroBanner
        title={t.contact.pageTitle}
        subtitle={t.contact.pageSubtitle}
        breadcrumbLabel={t.nav.contact}
      />

      {/* Section 1: Demo Law Firm Consultation Form & Fictional Office Info */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-xs font-semibold text-brand-accent-dark tracking-wide">
            {t.contact.demoSectionBadge}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left: Demo Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
                    {t.contact.formTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    {t.contact.formSubtitle}
                  </p>
                </div>

                <DemoNoticeBanner variant="inline" />

                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1.5">
                        <h3 className="font-serif text-xl font-bold text-emerald-950">
                          {t.contact.successTitle}
                        </h3>
                        <p className="text-sm text-emerald-900 leading-relaxed">
                          {t.contact.successBody}
                        </p>
                        <p className="text-xs text-emerald-900/90 pt-2 border-t border-emerald-200/80">
                          {t.contact.successDemoNote}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 rounded-md bg-brand-primary text-white text-sm font-semibold hover:bg-brand-secondary transition-colors cursor-pointer"
                    >
                      {t.contact.sendAnother}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {resolvedError && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-sm text-red-800"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{resolvedError}</span>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-brand-primary mb-1.5"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errorKey === 'validationNameRequired') setErrorKey(null);
                        }}
                        placeholder={t.contact.namePlaceholder}
                        autoComplete="off"
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-semibold text-brand-primary mb-1.5"
                        >
                          {t.contact.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (
                              errorKey === 'validationContactRequired' ||
                              errorKey === 'validationEmailInvalid'
                            ) {
                              setErrorKey(null);
                            }
                          }}
                          placeholder={t.contact.emailPlaceholder}
                          autoComplete="off"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-semibold text-brand-primary mb-1.5"
                        >
                          {t.contact.phoneLabel}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errorKey === 'validationContactRequired') setErrorKey(null);
                          }}
                          placeholder={t.contact.phonePlaceholder}
                          autoComplete="off"
                          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-practice"
                          className="block text-sm font-semibold text-brand-primary mb-1.5"
                        >
                          {t.contact.practiceLabel}
                        </label>
                        <select
                          id="contact-practice"
                          value={practiceArea}
                          onChange={(e) => setPracticeArea(e.target.value)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                        >
                          {t.contact.practiceOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-language"
                          className="block text-sm font-semibold text-brand-primary mb-1.5"
                        >
                          {t.contact.preferredLangLabel}
                        </label>
                        <select
                          id="contact-language"
                          value={preferredLang}
                          onChange={(e) => setPreferredLang(e.target.value as LanguageCode)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                        >
                          {LANGUAGE_OPTIONS.map((opt) => (
                            <option key={opt.code} value={opt.code}>
                              {opt.fullName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-brand-primary mb-1.5"
                      >
                        {t.contact.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errorKey === 'validationMessageRequired') setErrorKey(null);
                        }}
                        placeholder={t.contact.messagePlaceholder}
                        className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-gold-metallic inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{t.contact.submitButton}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right: Demo Law Firm Office Details ONLY */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl bg-brand-primary text-white p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    {t.contact.officeTitle}
                  </h2>
                  <p className="mt-2 text-xs text-brand-accent-light leading-relaxed">
                    {t.contact.officeNotice}
                  </p>
                </div>

                <dl className="space-y-5 pt-4 border-t border-white/15">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-slate-300">
                        {t.contact.addressLabel}
                      </dt>
                      <dd className="text-sm text-white mt-0.5">
                        {t.contact.addressPlaceholder}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-slate-300">
                        {t.contact.phoneOfficeLabel}
                      </dt>
                      <dd className="text-sm text-white mt-0.5">
                        {t.contact.phoneOfficePlaceholder}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-slate-300">
                        {t.contact.emailOfficeLabel}
                      </dt>
                      <dd className="text-sm text-white mt-0.5">
                        {t.contact.emailOfficePlaceholder}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-brand-accent shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-slate-300">
                        {t.contact.hoursLabel}
                      </dt>
                      <dd className="text-sm text-white mt-0.5">
                        {t.contact.hoursPlaceholder}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-4 border-t border-white/15">
                  <div className="text-xs font-semibold text-slate-300">
                    {t.contact.cityLabel}
                  </div>
                  <div className="text-base font-serif font-semibold text-brand-accent-light mt-1">
                    {displayCity}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Completely SEPARATE Real Agency Contact — LaLi Digital Service */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LaLiAgencyCard />
        </div>
      </section>
    </div>
  );
}
