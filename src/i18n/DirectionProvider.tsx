import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { I18nManager, Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Locale } from '@/models/types';
import { useSettings } from '@/store/selectors';
import { setLocale, deviceLocale } from './index';
import { isRTLLocale, startAlign, startRow } from './RTL';
import { dayjs } from '@/utils/date';
import 'dayjs/locale/he';

export interface DirectionInfo {
  locale: Locale;
  isRTL: boolean;
  /** Text alignment toward the reading start edge. */
  textAlign: 'left' | 'right';
  /** Flex direction for a row that flows from the start edge. */
  row: 'row' | 'row-reverse';
}

const DirectionContext = createContext<DirectionInfo>({
  locale: 'en',
  isRTL: false,
  textAlign: 'left',
  row: 'row',
});

/**
 * Resolves the active locale from settings (or the device), drives i18next and
 * dayjs, and exposes direction info. On web we also set `document.dir` so the
 * browser mirrors scrollbars and native inputs. Native RTL (I18nManager) is
 * applied too; a full native mirror takes effect on next app reload.
 */
export function DirectionProvider({ children }: { children: React.ReactNode }) {
  const settings = useSettings();
  const { i18n } = useTranslation();

  const locale: Locale = settings.followSystemLocale ? deviceLocale() : settings.locale;
  const isRTL = isRTLLocale(locale);

  useEffect(() => {
    setLocale(locale);
    dayjs.locale(locale);
    I18nManager.allowRTL(isRTL);
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
      document.documentElement.setAttribute('lang', locale);
    } else if (I18nManager.isRTL !== isRTL) {
      // Native: request the mirror; it fully applies after a reload.
      I18nManager.forceRTL(isRTL);
    }
  }, [locale, isRTL, i18n]);

  const value = useMemo<DirectionInfo>(
    () => ({ locale, isRTL, textAlign: startAlign(isRTL), row: startRow(isRTL) }),
    [locale, isRTL],
  );

  return <DirectionContext.Provider value={value}>{children}</DirectionContext.Provider>;
}

export function useDirection(): DirectionInfo {
  return useContext(DirectionContext);
}
