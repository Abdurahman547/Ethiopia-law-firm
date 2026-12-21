'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Globe, ChevronDown, Check, ArrowRight } from 'lucide-react';
import { FirmLogo } from '@/components/FirmLogo';
import { useLanguage } from '@/context/LanguageContext';
import { useBrandPreview } from '@/context/BrandPreviewContext';
import { LANGUAGE_OPTIONS, LanguageCode } from '@/lib/i18n';
import { lockScroll } from '@/lib/scrollLock';

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const { brand, isDrawerOpen } = useBrandPreview();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const langContainerRef = useRef<HTMLDivElement>(null);
  const langTriggerRef = useRef<HTMLButtonElement>(null);
  const langOptionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const restoreMenuFocusRef = useRef(false);

  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? LANGUAGE_OPTIONS[0];

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: '/cases', label: t.nav.cases },
    { href: '/articles', label: t.nav.articles },
    { href: '/team', label: t.nav.team },
    { href: '/contact', label: t.nav.contact },
  ];

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMobileMenu = useCallback((restoreFocus: boolean) => {
    restoreMenuFocusRef.current = restoreFocus;
    setMobileOpen(false);
  }, []);

  // Close menus whenever route changes (do not steal focus on navigation)
  useEffect(() => {
    restoreMenuFocusRef.current = false;
    setMobileOpen(false);
    setLangDropdownOpen(false);
  }, [pathname]);

  // Close header menus if the Brand Customizer drawer opens
  useEffect(() => {
    if (isDrawerOpen) {
      restoreMenuFocusRef.current = false;
      setMobileOpen(false);
      setLangDropdownOpen(false);
    }
  }, [isDrawerOpen]);

  // Auto-close mobile menu when resizing up to desktop breakpoint
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        restoreMenuFocusRef.current = false;
        setMobileOpen(false);
      }
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Lock background scrolling safely while mobile navigation drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    return lockScroll();
  }, [mobileOpen]);

  // Focus management when mobile menu opens or explicitly closes
  useEffect(() => {
    if (mobileOpen) {
      const timer = window.setTimeout(() => {
        mobileCloseRef.current?.focus();
      }, 0);
      return () => window.clearTimeout(timer);
    }
    if (restoreMenuFocusRef.current) {
      restoreMenuFocusRef.current = false;
      if (menuToggleRef.current?.isConnected) {
        menuToggleRef.current.focus();
      }
    }
  }, [mobileOpen]);

  // Close language dropdown on outside pointerdown (mouse + touch) and Escape
  useEffect(() => {
    const handleOutside = (e: Event) => {
      if (!langDropdownOpen) return;
      const target = e.target as Node | null;
      if (target && langContainerRef.current && !langContainerRef.current.contains(target)) {
        setLangDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (langDropdownOpen) {
          e.preventDefault();
          setLangDropdownOpen(false);
          langTriggerRef.current?.focus();
          return;
        }
        if (mobileOpen) {
          e.preventDefault();
          closeMobileMenu(true);
        }
      }
    };

    document.addEventListener('pointerdown', handleOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [langDropdownOpen, mobileOpen, closeMobileMenu]);

  const handleSelectLanguage = (code: LanguageCode, returnFocusToTrigger = false) => {
    setLang(code);
    setLangDropdownOpen(false);
    if (returnFocusToTrigger) {
      window.setTimeout(() => langTriggerRef.current?.focus(), 0);
    }
  };

  const handleLangTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      restoreMenuFocusRef.current = false;
      setMobileOpen(false);
      setLangDropdownOpen(true);
      const currentIdx = Math.max(
        0,
        LANGUAGE_OPTIONS.findIndex((opt) => opt.code === lang)
      );
      window.setTimeout(() => langOptionRefs.current[currentIdx]?.focus(), 0);
    }
  };

  const handleLangMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = langOptionRefs.current.findIndex(
      (el) => el === document.activeElement
    );
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (currentIndex + 1) % LANGUAGE_OPTIONS.length;
      langOptionRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev =
        (currentIndex - 1 + LANGUAGE_OPTIONS.length) % LANGUAGE_OPTIONS.length;
      langOptionRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      langOptionRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      langOptionRefs.current[LANGUAGE_OPTIONS.length - 1]?.focus();
    } else if (e.key === 'Tab') {
      setLangDropdownOpen(false);
    }
  };

  const toggleMobileMenu = () => {
    setLangDropdownOpen(false);
    if (mobileOpen) {
      closeMobileMenu(true);
    } else {
      restoreMenuFocusRef.current = false;
      setMobileOpen(true);
    }
  };

  const toggleLangDropdown = () => {
    restoreMenuFocusRef.current = false;
    setMobileOpen(false);
    setLangDropdownOpen((prev) => !prev);
  };

  const displayLocation = brand.location.trim() || t.brand.location;
  const displayMotto = brand.motto.trim() || t.brand.motto;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[72px] sm:h-20 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="min-w-0 shrink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-md py-1"
            onClick={() => {
              closeMobileMenu(false);
              setLangDropdownOpen(false);
            }}
          >
            <FirmLogo variant="light" />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label={t.nav.primaryNavLabel}
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
          >
            {navItems.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setLangDropdownOpen(false)}
                  className={`px-2.5 xl:px-3.5 py-2 rounded-md text-[13px] xl:text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                    active
                      ? 'bg-brand-primary text-white'
                      : 'text-[#1E293B] hover:text-brand-primary hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Unified Language Selector Dropdown + Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div ref={langContainerRef} className="relative">
              <button
                ref={langTriggerRef}
                type="button"
                id="language-menu-button"
                onClick={toggleLangDropdown}
                onKeyDown={handleLangTriggerKeyDown}
                aria-label={`${t.nav.languageLabel}: ${currentLangOption.fullName}`}
                aria-haspopup="listbox"
                aria-expanded={langDropdownOpen}
                aria-controls="language-menu-listbox"
                className={`inline-flex items-center gap-1.5 sm:gap-2 h-10 sm:h-11 px-2.5 sm:px-3.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  langDropdownOpen
                    ? 'border-brand-primary bg-brand-primary text-white'
                    : 'border-slate-300 bg-slate-50 text-brand-primary hover:bg-slate-100 hover:border-slate-400'
                }`}
              >
                <Globe
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                    langDropdownOpen ? 'text-brand-accent-light' : 'text-brand-accent-dark'
                  }`}
                  aria-hidden="true"
                />
                <span>{currentLangOption.shortLabel}</span>
                <span className="hidden xl:inline text-xs font-medium opacity-90">
                  {currentLangOption.fullName}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                    langDropdownOpen ? 'rotate-180 text-brand-accent-light' : 'text-slate-500'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {langDropdownOpen && (
                <div
                  id="language-menu-listbox"
                  role="listbox"
                  aria-labelledby="language-menu-button"
                  onKeyDown={handleLangMenuKeyDown}
                  className="absolute right-0 mt-2 w-52 max-w-[calc(100vw-1.5rem)] rounded-xl bg-white border border-slate-200 shadow-xl py-1.5 z-50"
                >
                  <div className="px-3.5 pt-1.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100 mb-1">
                    {t.nav.languageLabel}
                  </div>
                  {LANGUAGE_OPTIONS.map((option, idx) => {
                    const selected = lang === option.code;
                    return (
                      <button
                        key={option.code}
                        ref={(el) => {
                          langOptionRefs.current[idx] = el;
                        }}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => handleSelectLanguage(option.code, true)}
                        className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent ${
                          selected
                            ? 'bg-brand-primary text-white font-semibold'
                            : 'text-slate-800 hover:bg-slate-100 active:bg-slate-200'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`text-xs font-bold w-7 shrink-0 ${
                              selected ? 'text-brand-accent-light' : 'text-brand-accent-dark'
                            }`}
                          >
                            {option.shortLabel}
                          </span>
                          <span className="truncate">{option.fullName}</span>
                        </span>
                        {selected && (
                          <Check className="w-4 h-4 text-brand-accent-light shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Mobile & Tablet Hamburger Toggle Button */}
            <button
              ref={menuToggleRef}
              type="button"
              onClick={toggleMobileMenu}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-md border transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                mobileOpen
                  ? 'border-brand-primary bg-brand-primary text-white'
                  : 'border-slate-300 bg-white text-brand-primary hover:bg-slate-100 active:bg-slate-200'
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Navigation Drawer with Outside-Click Backdrop */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.mobileNavLabel}
          className="lg:hidden fixed inset-0 z-[100] bg-slate-950/60 flex justify-end"
          onClick={() => closeMobileMenu(true)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-brand-primary text-white flex flex-col h-[100dvh] shadow-2xl border-l border-brand-accent/35"
          >
            {/* Drawer Header */}
            <div className="px-4 sm:px-5 h-[72px] sm:h-20 flex items-center justify-between gap-3 border-b border-brand-accent/30 shrink-0">
              <Link
                href="/"
                onClick={() => closeMobileMenu(false)}
                className="min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light rounded-md"
              >
                <FirmLogo variant="dark" compact />
              </Link>

              <button
                ref={mobileCloseRef}
                type="button"
                onClick={() => closeMobileMenu(true)}
                aria-label={t.nav.menuClose}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-brand-accent/55 bg-brand-secondary text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Navigation Links */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 flex flex-col justify-between gap-6">
              <nav
                aria-label={t.nav.mobileNavLabel}
                className="flex flex-col gap-1.5"
              >
                {navItems.map((item) => {
                  const active = isRouteActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => closeMobileMenu(false)}
                      className={`min-h-[48px] px-4 py-2.5 rounded-lg flex items-center justify-between text-base font-serif font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light ${
                        active
                          ? 'bg-brand-accent text-brand-primary'
                          : 'text-white hover:bg-white/10 active:bg-white/20 hover:text-brand-accent-light'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-brand-primary' : 'text-brand-accent'
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Language Selector Inside Mobile Menu */}
              <div className="pt-5 border-t border-white/15">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent-light mb-3">
                  {t.nav.languageLabel}
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {LANGUAGE_OPTIONS.map((option) => {
                    const selected = lang === option.code;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        onClick={() => handleSelectLanguage(option.code)}
                        aria-pressed={selected}
                        className={`min-h-[44px] px-3.5 py-2.5 rounded-lg border flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light ${
                          selected
                            ? 'bg-white text-brand-primary border-white'
                            : 'bg-brand-secondary/75 text-slate-100 border-white/20 hover:border-brand-accent'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`text-xs font-bold w-7 shrink-0 text-left ${
                              selected ? 'text-brand-accent-dark' : 'text-brand-accent-light'
                            }`}
                          >
                            {option.shortLabel}
                          </span>
                          <span className="truncate">{option.fullName}</span>
                        </span>
                        {selected && (
                          <Check className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="px-4 py-3.5 border-t border-white/10 text-center space-y-1 text-xs text-slate-300 shrink-0">
              <p className="truncate">
                {displayLocation} · {displayMotto}
              </p>
              <p className="text-[11px] text-slate-400">
                {t.demoNotice.agencyAttribution}{' '}
                <span className="text-white font-medium">LaLi Digital Service</span>
                {' · '}
                <span className="text-[#F72585]">See Digital. Grow Better.</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
