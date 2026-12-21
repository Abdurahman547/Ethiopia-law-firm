import { enTranslations } from './i18n-en';
import { omTranslations } from './i18n-om';
import { amTranslations } from './i18n-am';
import type { LanguageCode, TranslationSchema } from './types';

export type {
  LanguageCode,
  PracticeCategoryKey,
  PracticeItem,
  CaseStudyItem,
  TeamPlaceholderItem,
  ArticlePlaceholderItem,
  DemoNoticeSchema,
  CustomizerSchema,
  TranslationSchema,
} from './types';

export const LANGUAGE_OPTIONS: { code: LanguageCode; shortLabel: string; fullName: string }[] = [
  { code: 'en', shortLabel: 'EN', fullName: 'English' },
  { code: 'om', shortLabel: 'OM', fullName: 'Afaan Oromo' },
  { code: 'am', shortLabel: 'አማ', fullName: 'አማርኛ' },
];

export const TRANSLATIONS: Record<LanguageCode, TranslationSchema> = {
  en: enTranslations,
  om: omTranslations,
  am: amTranslations,
};
