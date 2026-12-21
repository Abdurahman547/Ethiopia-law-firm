'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X, Upload, RotateCcw, Trash2, AlertCircle, Check, Palette } from 'lucide-react';
import { useBrandPreview } from '@/context/BrandPreviewContext';
import { useLanguage } from '@/context/LanguageContext';
import { THEME_PRESETS } from '@/lib/brandThemes';
import { lockScroll } from '@/lib/scrollLock';

const ALLOWED_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/svg+xml',
];
const MAX_BYTES = 2 * 1024 * 1024;

export function BrandCustomizerDrawer() {
  const {
    customBrand,
    viewMode,
    setViewMode,
    hasCustomDetails,
    isCustomized,
    isDrawerOpen,
    storageWarning,
    themePreset,
    customPrimary,
    customAccent,
    isDefaultColor,
    setThemePreset,
    setCustomColors,
    resetColors,
    closeDrawer,
    updateBrand,
    resetBrand,
  } = useBrandPreview();
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const [uploadError, setUploadError] = useState<'type' | 'size' | null>(null);

  // Lock background scrolling safely, handle Escape, and restore focus when closed
  useEffect(() => {
    if (!isDrawerOpen) {
      setUploadError(null);
      if (prevFocusRef.current?.isConnected) {
        prevFocusRef.current.focus();
      }
      prevFocusRef.current = null;
      return;
    }

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const releaseScroll = lockScroll();

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 0);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKey);
      releaseScroll();
    };
  }, [isDrawerOpen, closeDrawer]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      setUploadError('type');
      e.target.value = '';
      return;
    }

    if (file.size > MAX_BYTES) {
      setUploadError('size');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        updateBrand({ logoDataUrl: reader.result });
      } else {
        setUploadError('type');
      }
    };
    reader.onerror = () => {
      setUploadError('type');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleReset = () => {
    setUploadError(null);
    resetBrand();
  };

  const resolvedUploadError =
    uploadError === 'type'
      ? t.customizer.logoErrorType
      : uploadError === 'size'
        ? t.customizer.logoErrorSize
        : null;

  const isShowingOriginal = viewMode === 'original';
  const previewName = isShowingOriginal
    ? t.brand.name
    : customBrand.firmName.trim() || t.brand.name;
  const previewSubtitle = isShowingOriginal
    ? t.brand.subTitle
    : customBrand.firmSubtitle.trim() || t.brand.subTitle;
  const previewLocation = isShowingOriginal
    ? t.brand.location
    : customBrand.location.trim() || t.brand.location;
  const previewLogo = isShowingOriginal ? null : customBrand.logoDataUrl;

  if (!isDrawerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brand-customizer-title"
      className="fixed inset-0 z-[110] bg-slate-950/60 flex justify-end"
      onClick={closeDrawer}
    >
      <div
        className="w-full max-w-md bg-white h-[100dvh] shadow-2xl border-l border-slate-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-brand-primary text-white flex items-start justify-between gap-4 border-b border-brand-accent/40 shrink-0">
          <div className="space-y-1">
            <h2
              id="brand-customizer-title"
              className="font-serif text-xl font-bold text-white"
            >
              {t.customizer.title}
            </h2>
            <p className="text-xs text-slate-200/90 leading-relaxed">
              {t.customizer.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label={t.nav.menuClose}
            className="w-9 h-9 rounded-md border border-white/25 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent-light"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Brand Switcher: My Brand <-> Original Ethiopia Demo */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              {t.customizer.viewModeLabel}
            </span>
            <div
              role="group"
              aria-label={t.customizer.viewModeLabel}
              className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'custom'}
                onClick={() => setViewMode('custom')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  viewMode === 'custom'
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-slate-700 hover:text-brand-primary hover:bg-white/70'
                }`}
              >
                {t.customizer.viewModeCustom}
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'original'}
                onClick={() => setViewMode('original')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  viewMode === 'original'
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-slate-700 hover:text-brand-primary hover:bg-white/70'
                }`}
              >
                {t.customizer.viewModeOriginal}
              </button>
            </div>
            {isShowingOriginal && hasCustomDetails && (
              <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                {t.customizer.showingOriginalBanner}
              </p>
            )}
          </div>

          {/* Live Mini Preview */}
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 flex items-center gap-3">
            {previewLogo ? (
              <img
                src={previewLogo}
                alt={t.customizer.uploadedLogoAlt}
                className="w-11 h-11 rounded-lg object-contain bg-white border border-slate-200 p-0.5 shrink-0"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-brand-primary border border-brand-accent flex items-center justify-center text-brand-accent-light font-serif font-bold text-sm shrink-0">
                {previewName.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <div className="font-serif text-sm font-bold text-brand-primary truncate">
                {previewName}
              </div>
              <div className="text-xs text-slate-600 truncate">
                {previewSubtitle} · {previewLocation}
              </div>
            </div>
          </div>

          {/* Website Color Theme Picker */}
          <div className="space-y-3 pt-1 pb-4 border-b border-slate-200">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary">
                <Palette className="w-4 h-4 text-brand-accent-dark" aria-hidden="true" />
                <span>{t.customizer.colorSectionLabel}</span>
              </span>
              {!isDefaultColor && (
                <button
                  type="button"
                  onClick={resetColors}
                  className="text-xs font-medium text-brand-accent-dark hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded px-1"
                >
                  {t.customizer.colorResetButton}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {THEME_PRESETS.map((preset) => {
                const selected = themePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setThemePreset(preset.id)}
                    className={`px-3 py-2.5 rounded-lg border flex items-center justify-between gap-2 text-left text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                      selected
                        ? 'border-brand-primary bg-slate-50 text-brand-primary ring-1 ring-brand-primary'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="inline-flex items-center shrink-0 rounded-full overflow-hidden border border-slate-200"
                        aria-hidden="true"
                      >
                        <span
                          className="w-3.5 h-5"
                          style={{ backgroundColor: preset.palette.primary }}
                        />
                        <span
                          className="w-2.5 h-5"
                          style={{ backgroundColor: preset.palette.accent }}
                        />
                      </span>
                      <span className="truncate">{t.customizer.colorPresets[preset.id]}</span>
                    </span>
                    {selected && (
                      <Check className="w-3.5 h-3.5 text-brand-primary shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Custom Color Pickers */}
            <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 space-y-2">
              <span className="block text-xs font-semibold text-slate-600">
                {t.customizer.colorCustomLabel}
              </span>
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="color"
                    value={customPrimary}
                    onChange={(e) => setCustomColors(e.target.value, customAccent)}
                    aria-label={t.customizer.primaryColorLabel}
                    className="w-8 h-8 rounded border border-slate-300 bg-white p-0.5 cursor-pointer shrink-0"
                  />
                  <span className="min-w-0 truncate">
                    {t.customizer.primaryColorLabel}
                  </span>
                </label>

                <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer">
                  <input
                    type="color"
                    value={customAccent}
                    onChange={(e) => setCustomColors(customPrimary, e.target.value)}
                    aria-label={t.customizer.accentColorLabel}
                    className="w-8 h-8 rounded border border-slate-300 bg-white p-0.5 cursor-pointer shrink-0"
                  />
                  <span className="min-w-0 truncate">
                    {t.customizer.accentColorLabel}
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Firm Name */}
          <div>
            <label
              htmlFor="brand-firm-name"
              className="block text-sm font-semibold text-brand-primary mb-1.5"
            >
              {t.customizer.nameLabel}
            </label>
            <input
              ref={nameInputRef}
              id="brand-firm-name"
              type="text"
              maxLength={48}
              value={customBrand.firmName}
              onChange={(e) => updateBrand({ firmName: e.target.value })}
              placeholder={t.customizer.namePlaceholder}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
            />
          </div>

          {/* Subtitle */}
          <div>
            <label
              htmlFor="brand-subtitle"
              className="block text-sm font-semibold text-brand-primary mb-1.5"
            >
              {t.customizer.subtitleLabel}
            </label>
            <input
              id="brand-subtitle"
              type="text"
              maxLength={36}
              value={customBrand.firmSubtitle}
              onChange={(e) => updateBrand({ firmSubtitle: e.target.value })}
              placeholder={t.customizer.subtitlePlaceholder}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
            />
          </div>

          {/* Motto */}
          <div>
            <label
              htmlFor="brand-motto"
              className="block text-sm font-semibold text-brand-primary mb-1.5"
            >
              {t.customizer.mottoLabel}
            </label>
            <input
              id="brand-motto"
              type="text"
              maxLength={40}
              value={customBrand.motto}
              onChange={(e) => updateBrand({ motto: e.target.value })}
              placeholder={t.customizer.mottoPlaceholder}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
            />
          </div>

          {/* Location */}
          <div>
            <label
              htmlFor="brand-location"
              className="block text-sm font-semibold text-brand-primary mb-1.5"
            >
              {t.customizer.locationLabel}
            </label>
            <input
              id="brand-location"
              type="text"
              maxLength={44}
              value={customBrand.location}
              onChange={(e) => updateBrand({ location: e.target.value })}
              placeholder={t.customizer.locationPlaceholder}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
            />
          </div>

          {/* Logo Upload */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-brand-primary">
              {t.customizer.logoLabel}
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-brand-primary bg-white text-brand-primary text-sm font-semibold hover:bg-brand-primary hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <Upload className="w-4 h-4" aria-hidden="true" />
                <span>{t.customizer.logoUploadCta}</span>
              </button>

              {customBrand.logoDataUrl && (
                <button
                  type="button"
                  onClick={() => updateBrand({ logoDataUrl: null })}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-red-200 bg-red-50 text-red-700 text-sm font-medium hover:bg-red-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>{t.customizer.logoRemoveCta}</span>
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500">{t.customizer.logoHint}</p>

            {resolvedUploadError && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 flex items-start gap-2 text-xs text-red-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{resolvedUploadError}</span>
              </div>
            )}

            {storageWarning && (
              <div
                role="status"
                className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 flex items-start gap-2 text-xs text-amber-900"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.customizer.storageWarning}</span>
              </div>
            )}
          </div>

          <p className="text-xs text-slate-500 bg-[#F8FAFC] border border-slate-200 rounded-lg px-3.5 py-2.5 leading-relaxed">
            {t.customizer.privacyNote}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 bg-[#F8FAFC] flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            disabled={!isCustomized}
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-slate-600 hover:text-brand-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t.customizer.resetButton}</span>
          </button>

          <button
            type="button"
            onClick={closeDrawer}
            className="px-5 py-2.5 rounded-lg bg-brand-primary text-white text-sm font-semibold hover:bg-brand-secondary transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            {t.customizer.doneButton}
          </button>
        </div>
      </div>
    </div>
  );
}
