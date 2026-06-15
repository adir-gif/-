import { Locale } from '@/models/types';

/** Locales that lay out right-to-left. */
const RTL_LOCALES: Locale[] = ['he'];

export function isRTLLocale(locale: Locale): boolean {
  return RTL_LOCALES.includes(locale);
}

/** Text alignment for the start edge given direction. */
export function startAlign(isRTL: boolean): 'left' | 'right' {
  return isRTL ? 'right' : 'left';
}

export function endAlign(isRTL: boolean): 'left' | 'right' {
  return isRTL ? 'left' : 'right';
}

/** Flex row that flows from the start edge (auto-mirrors for RTL). */
export function startRow(isRTL: boolean): 'row' | 'row-reverse' {
  return isRTL ? 'row-reverse' : 'row';
}

/** Chevron/arrow that points toward "forward/next" given direction. */
export function forwardChevron(isRTL: boolean): '‹' | '›' {
  return isRTL ? '‹' : '›';
}
