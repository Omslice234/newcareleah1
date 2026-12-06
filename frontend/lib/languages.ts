export const SUPPORTED_LANGUAGES = ['en', 'fr', 'ar'] as const;

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number];

export type LanguageDirection = 'ltr' | 'rtl';

export interface LanguageConfig {
  name: string;
  nativeName: string;
  direction: LanguageDirection;
  languageLabel: string;
  startButtonText: string;
  conversationHint: string;
}

export const DEFAULT_LANGUAGE: LanguageCode = 'en';

export const LANGUAGE_CONFIG: Record<LanguageCode, LanguageConfig> = {
  en: {
    name: 'English',
    nativeName: 'English',
    direction: 'ltr',
    languageLabel: 'Choose your language',
    startButtonText: 'Start intake',
    conversationHint: 'Speak with Leah in English.',
  },

  fr: {
    name: 'French',
    nativeName: 'Français',
    direction: 'ltr',
    languageLabel: 'Choisissez votre langue',
    startButtonText: 'Commencer le formulaire',
    conversationHint: 'Parlez avec Leah en français.',
  },

  ar: {
    name: 'Arabic',
    nativeName: 'العربية',
    direction: 'rtl',
    languageLabel: 'اختر لغتك',
    startButtonText: 'بدء تعبئة النموذج',
    conversationHint: 'تحدث مع ليا باللغة العربية.',
  },
};

export const LANGUAGE_OPTIONS = SUPPORTED_LANGUAGES.map((code) => ({
  code,
  ...LANGUAGE_CONFIG[code],
}));

export function isLanguageCode(value: unknown): value is LanguageCode {
  return value === 'en' || value === 'fr' || value === 'ar';
}

export function getLanguageConfig(value: unknown): LanguageConfig {
  const code = isLanguageCode(value) ? value : DEFAULT_LANGUAGE;

  return LANGUAGE_CONFIG[code];
}