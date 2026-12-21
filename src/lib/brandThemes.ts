export type ThemePresetId =
  | 'navy-gold'
  | 'emerald-gold'
  | 'burgundy-gold'
  | 'slate-copper'
  | 'royal-silver'
  | 'teal-brass'
  | 'custom';

export interface BrandPalette {
  primary: string;
  secondary: string;
  dark: string;
  accent: string;
  accentLight: string;
  accentDark: string;
  ctaStart: string;
  ctaMid: string;
  ctaEnd: string;
  ctaText: string;
}

export interface ThemePreset {
  id: Exclude<ThemePresetId, 'custom'>;
  palette: BrandPalette;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'navy-gold',
    palette: {
      primary: '#081E3B',
      secondary: '#0C264A',
      dark: '#061830',
      accent: '#C6A15B',
      accentLight: '#D4AF6A',
      accentDark: '#9D7834',
      ctaStart: '#E2C583',
      ctaMid: '#C6A15B',
      ctaEnd: '#B18B42',
      ctaText: '#081E3B',
    },
  },
  {
    id: 'emerald-gold',
    palette: {
      primary: '#0C2E24',
      secondary: '#134234',
      dark: '#082019',
      accent: '#C9A45A',
      accentLight: '#DEC07D',
      accentDark: '#8B6B28',
      ctaStart: '#E5CA88',
      ctaMid: '#C9A45A',
      ctaEnd: '#AD863E',
      ctaText: '#082019',
    },
  },
  {
    id: 'burgundy-gold',
    palette: {
      primary: '#3B0F1A',
      secondary: '#521827',
      dark: '#290A12',
      accent: '#C9A45C',
      accentLight: '#DFC180',
      accentDark: '#8A6A2C',
      ctaStart: '#E6CB8A',
      ctaMid: '#C9A45C',
      ctaEnd: '#AD863D',
      ctaText: '#290A12',
    },
  },
  {
    id: 'slate-copper',
    palette: {
      primary: '#1C232B',
      secondary: '#2A3440',
      dark: '#12171D',
      accent: '#C27E48',
      accentLight: '#D99E6D',
      accentDark: '#8F5729',
      ctaStart: '#E2AC7C',
      ctaMid: '#C27E48',
      ctaEnd: '#A46431',
      ctaText: '#12171D',
    },
  },
  {
    id: 'royal-silver',
    palette: {
      primary: '#182047',
      secondary: '#253063',
      dark: '#101633',
      accent: '#9AA8C2',
      accentLight: '#CBD5E6',
      accentDark: '#4F6080',
      ctaStart: '#DDE5F2',
      ctaMid: '#B8C4DA',
      ctaEnd: '#98A6C2',
      ctaText: '#101633',
    },
  },
  {
    id: 'teal-brass',
    palette: {
      primary: '#0B2D3A',
      secondary: '#124152',
      dark: '#071F29',
      accent: '#C4A052',
      accentLight: '#DBC07C',
      accentDark: '#866927',
      ctaStart: '#E2C986',
      ctaMid: '#C4A052',
      ctaEnd: '#A68239',
      ctaText: '#071F29',
    },
  },
];

export const DEFAULT_THEME_ID: Exclude<ThemePresetId, 'custom'> = 'navy-gold';
export const DEFAULT_PALETTE: BrandPalette = THEME_PRESETS[0].palette;

const HEX_RE = /^#[0-9a-fA-F]{6}$/;

export function isValidHex(value: unknown): value is string {
  return typeof value === 'string' && HEX_RE.test(value);
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return rgbToHex(r1 + (r2 - r1) * w, g1 + (g2 - g1) * w, b1 + (b2 - b1) * w);
}

function getRelativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function deriveCustomPalette(primaryHex: string, accentHex: string): BrandPalette {
  const primary = isValidHex(primaryHex) ? primaryHex.toUpperCase() : DEFAULT_PALETTE.primary;
  const accent = isValidHex(accentHex) ? accentHex.toUpperCase() : DEFAULT_PALETTE.accent;

  const secondary = mixHex(primary, '#FFFFFF', 0.09);
  const dark = mixHex(primary, '#000000', 0.28);
  const accentLight = mixHex(accent, '#FFFFFF', 0.22);
  const accentDark = mixHex(accent, '#000000', 0.25);
  const ctaStart = mixHex(accent, '#FFFFFF', 0.28);
  const ctaEnd = mixHex(accent, '#000000', 0.16);
  const ctaText = getRelativeLuminance(accent) > 0.36 ? dark : '#FFFFFF';

  return {
    primary,
    secondary,
    dark,
    accent,
    accentLight,
    accentDark,
    ctaStart,
    ctaMid: accent,
    ctaEnd,
    ctaText,
  };
}

export function resolvePalette(
  presetId: ThemePresetId,
  customPrimary: string,
  customAccent: string
): BrandPalette {
  if (presetId === 'custom') {
    return deriveCustomPalette(customPrimary, customAccent);
  }
  return THEME_PRESETS.find((p) => p.id === presetId)?.palette ?? DEFAULT_PALETTE;
}

export function applyPaletteToRoot(palette: BrandPalette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-accent', palette.accent);
  root.style.setProperty('--brand-accent-light', palette.accentLight);
  root.style.setProperty('--brand-accent-dark', palette.accentDark);
  root.style.setProperty('--brand-cta-start', palette.ctaStart);
  root.style.setProperty('--brand-cta-mid', palette.ctaMid);
  root.style.setProperty('--brand-cta-end', palette.ctaEnd);
  root.style.setProperty('--brand-cta-text', palette.ctaText);
}
