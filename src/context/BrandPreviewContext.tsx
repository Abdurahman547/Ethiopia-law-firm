'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_PALETTE,
  DEFAULT_THEME_ID,
  ThemePresetId,
  applyPaletteToRoot,
  isValidHex,
  resolvePalette,
} from '@/lib/brandThemes';

export type BrandViewMode = 'custom' | 'original';

export interface CustomBrandState {
  firmName: string;
  firmSubtitle: string;
  motto: string;
  location: string;
  logoDataUrl: string | null;
}

interface PersistedBrandState extends CustomBrandState {
  viewMode: BrandViewMode;
  themePreset: ThemePresetId;
  customPrimary: string;
  customAccent: string;
}

interface BrandPreviewContextValue {
  /** Raw saved custom brand inputs (preserved even when viewing Original Ethiopia Demo) */
  customBrand: CustomBrandState;
  /** Effective brand currently displayed across the website (empty when viewing Original Ethiopia Demo) */
  brand: CustomBrandState;
  viewMode: BrandViewMode;
  setViewMode: (mode: BrandViewMode) => void;
  hasCustomDetails: boolean;
  isCustomized: boolean;
  isDrawerOpen: boolean;
  storageWarning: boolean;
  themePreset: ThemePresetId;
  customPrimary: string;
  customAccent: string;
  isDefaultColor: boolean;
  setThemePreset: (preset: ThemePresetId) => void;
  setCustomColors: (primary: string, accent: string) => void;
  resetColors: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  updateBrand: (patch: Partial<CustomBrandState>) => void;
  resetBrand: () => void;
}

const STORAGE_KEY = 'ethiopia_law_demo_brand_preview';

const EMPTY_BRAND: CustomBrandState = {
  firmName: '',
  firmSubtitle: '',
  motto: '',
  location: '',
  logoDataUrl: null,
};

const VALID_PRESETS: ThemePresetId[] = [
  'navy-gold',
  'emerald-gold',
  'burgundy-gold',
  'slate-copper',
  'royal-silver',
  'teal-brass',
  'custom',
];

function isValidPreset(value: unknown): value is ThemePresetId {
  return typeof value === 'string' && VALID_PRESETS.includes(value as ThemePresetId);
}

const BrandPreviewContext = createContext<BrandPreviewContextValue>({
  customBrand: EMPTY_BRAND,
  brand: EMPTY_BRAND,
  viewMode: 'custom',
  setViewMode: () => {},
  hasCustomDetails: false,
  isCustomized: false,
  isDrawerOpen: false,
  storageWarning: false,
  themePreset: DEFAULT_THEME_ID,
  customPrimary: DEFAULT_PALETTE.primary,
  customAccent: DEFAULT_PALETTE.accent,
  isDefaultColor: true,
  setThemePreset: () => {},
  setCustomColors: () => {},
  resetColors: () => {},
  openDrawer: () => {},
  closeDrawer: () => {},
  updateBrand: () => {},
  resetBrand: () => {},
});

export function BrandPreviewProvider({ children }: { children: React.ReactNode }) {
  const [customBrand, setCustomBrand] = useState<CustomBrandState>(EMPTY_BRAND);
  const [viewMode, setViewModeState] = useState<BrandViewMode>('custom');
  const [themePreset, setThemePresetState] = useState<ThemePresetId>(DEFAULT_THEME_ID);
  const [customPrimary, setCustomPrimary] = useState<string>(DEFAULT_PALETTE.primary);
  const [customAccent, setCustomAccent] = useState<string>(DEFAULT_PALETTE.accent);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate saved brand & theme from localStorage on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedBrandState>;
        setCustomBrand({
          firmName: typeof parsed.firmName === 'string' ? parsed.firmName : '',
          firmSubtitle: typeof parsed.firmSubtitle === 'string' ? parsed.firmSubtitle : '',
          motto: typeof parsed.motto === 'string' ? parsed.motto : '',
          location: typeof parsed.location === 'string' ? parsed.location : '',
          logoDataUrl:
            typeof parsed.logoDataUrl === 'string' &&
            parsed.logoDataUrl.startsWith('data:image/')
              ? parsed.logoDataUrl
              : null,
        });
        if (parsed.viewMode === 'original' || parsed.viewMode === 'custom') {
          setViewModeState(parsed.viewMode);
        }
        if (isValidPreset(parsed.themePreset)) {
          setThemePresetState(parsed.themePreset);
        }
        if (isValidHex(parsed.customPrimary)) {
          setCustomPrimary(parsed.customPrimary.toUpperCase());
        }
        if (isValidHex(parsed.customAccent)) {
          setCustomAccent(parsed.customAccent.toUpperCase());
        }
      }
    } catch {
      // Ignore storage errors in restricted iframes
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist changes after hydration
  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedBrandState = {
      ...customBrand,
      viewMode,
      themePreset,
      customPrimary,
      customAccent,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setStorageWarning(false);
    } catch {
      setStorageWarning(true);
    }
  }, [hydrated, customBrand, viewMode, themePreset, customPrimary, customAccent]);

  // Apply active color palette to CSS custom properties immediately
  useEffect(() => {
    const palette = resolvePalette(themePreset, customPrimary, customAccent);
    applyPaletteToRoot(palette);
  }, [themePreset, customPrimary, customAccent]);

  const updateBrand = useCallback((patch: Partial<CustomBrandState>) => {
    setCustomBrand((prev) => ({ ...prev, ...patch }));
    // Automatically show the user's brand when they actively edit it
    setViewModeState('custom');
  }, []);

  const setViewMode = useCallback((mode: BrandViewMode) => {
    setViewModeState(mode);
  }, []);

  const setThemePreset = useCallback((preset: ThemePresetId) => {
    setThemePresetState(preset);
  }, []);

  const setCustomColors = useCallback((primary: string, accent: string) => {
    if (isValidHex(primary)) setCustomPrimary(primary.toUpperCase());
    if (isValidHex(accent)) setCustomAccent(accent.toUpperCase());
    setThemePresetState('custom');
  }, []);

  const resetColors = useCallback(() => {
    setThemePresetState(DEFAULT_THEME_ID);
    setCustomPrimary(DEFAULT_PALETTE.primary);
    setCustomAccent(DEFAULT_PALETTE.accent);
  }, []);

  const resetBrand = useCallback(() => {
    setCustomBrand(EMPTY_BRAND);
    setViewModeState('custom');
    setThemePresetState(DEFAULT_THEME_ID);
    setCustomPrimary(DEFAULT_PALETTE.primary);
    setCustomAccent(DEFAULT_PALETTE.accent);
    setStorageWarning(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const hasCustomDetails = Boolean(
    customBrand.firmName.trim() ||
      customBrand.firmSubtitle.trim() ||
      customBrand.motto.trim() ||
      customBrand.location.trim() ||
      customBrand.logoDataUrl
  );

  const isDefaultColor = themePreset === DEFAULT_THEME_ID;
  const isCustomized = hasCustomDetails || !isDefaultColor;

  const brand = useMemo<CustomBrandState>(
    () => (viewMode === 'custom' ? customBrand : EMPTY_BRAND),
    [viewMode, customBrand]
  );

  const value = useMemo<BrandPreviewContextValue>(
    () => ({
      customBrand,
      brand,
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
      openDrawer,
      closeDrawer,
      updateBrand,
      resetBrand,
    }),
    [
      customBrand,
      brand,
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
      openDrawer,
      closeDrawer,
      updateBrand,
      resetBrand,
    ]
  );

  return (
    <BrandPreviewContext.Provider value={value}>
      {children}
    </BrandPreviewContext.Provider>
  );
}

export function useBrandPreview(): BrandPreviewContextValue {
  return useContext(BrandPreviewContext);
}
