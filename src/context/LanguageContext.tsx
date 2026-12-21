'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { LanguageCode, TRANSLATIONS, TranslationSchema } from '@/lib/i18n';

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: TranslationSchema;
}

const STORAGE_KEY = 'ethiopia_law_demo_language';

function isValidLanguage(value: string | null): value is LanguageCode {
  return value !== null && Object.prototype.hasOwnProperty.call(TRANSLATIONS, value);
}

function getRouteDocumentTitle(pathname: string, t: TranslationSchema): string {
  const suffix = 'Ethiopia Law Firm Demo';
  if (pathname === '/') return `${suffix} | ${t.brand.location}`;
  if (pathname === '/about') return `${t.about.pageTitle} | ${suffix}`;
  if (pathname === '/services') return `${t.services.pageTitle} | ${suffix}`;
  if (pathname === '/cases') return `${t.cases.pageTitle} | ${suffix}`;
  if (pathname === '/team') return `${t.team.pageTitle} | ${suffix}`;
  if (pathname === '/articles') return `${t.articles.pageTitle} | ${suffix}`;
  if (pathname.startsWith('/articles/')) {
    const id = pathname.slice('/articles/'.length).replace(/\/$/, '');
    const matched = t.articles.items.find((item) => item.id === id);
    if (matched) return `${matched.titlePlaceholder} | ${suffix}`;
    return `${t.articles.pageTitle} | ${suffix}`;
  }
  if (pathname === '/contact') return `${t.contact.pageTitle} | ${suffix}`;
  return `${suffix} | ${t.brand.location}`;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: TRANSLATIONS.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<LanguageCode>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLanguage(saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.title = getRouteDocumentTitle(pathname, TRANSLATIONS[lang]);
  }, [lang, pathname]);

  const setLang = useCallback((next: LanguageCode) => {
    if (!isValidLanguage(next)) return;
    setLangState(next);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: TRANSLATIONS[lang],
    }),
    [lang, setLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
