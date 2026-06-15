import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';
import { Locale } from '@/models/types';
import en from './en.json';
import he from './he.json';

export const SUPPORTED_LOCALES: Locale[] = ['en', 'he'];

/** Best-effort device locale, constrained to what we support. */
export function deviceLocale(): Locale {
  const tag = getLocales()[0]?.languageCode ?? 'en';
  return SUPPORTED_LOCALES.includes(tag as Locale) ? (tag as Locale) : 'en';
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    he: { translation: he },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnNull: false,
});

/** Switch the active language. RTL mirroring is applied by DirectionProvider. */
export function setLocale(locale: Locale): void {
  void i18n.changeLanguage(locale);
}

export default i18n;
