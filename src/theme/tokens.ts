/**
 * Cairn design tokens.
 *
 * The single source of truth for color, type, spacing, radius, elevation and
 * motion. Components never hard-code raw values — they read semantic tokens from
 * the active theme so light/dark, RTL and reduced-motion all stay consistent.
 *
 * Color contrast: foreground/background pairs are chosen to meet WCAG 2.1 AA
 * (>= 4.5:1 for body text, >= 3:1 for large text and UI affordances).
 */

/** Raw, mode-agnostic scales. Semantic tokens below reference these. */
export const palette = {
  // Warm "energizing" clay — the brand accent.
  clay: {
    50: '#FBEEE7',
    100: '#F6D9C9',
    300: '#E8A07E',
    500: '#BE4B2B',
    600: '#A23E22',
    700: '#85311A',
  },
  // Calm "grounding" teal — the secondary.
  teal: {
    50: '#E6F4F2',
    300: '#4FD1C5',
    500: '#0F766E',
    700: '#0B564F',
  },
  // Neutral ink ramp.
  ink: {
    0: '#FFFFFF',
    25: '#F7F5F1',
    50: '#EFEBE4',
    100: '#E2DDD3',
    300: '#B4C0CC',
    400: '#8A97A4',
    500: '#6B7682',
    600: '#4A5560',
    800: '#1A1F26',
    900: '#10151B',
    950: '#0B0F14',
    surfaceDark: '#18202A',
    surfaceAltDark: '#212C38',
    borderDark: '#2A3643',
  },
  green: { 500: '#15803D', 300: '#4ADE80' },
  amber: { 500: '#B45309', 300: '#FBBF24' },
  red: { 500: '#B91C1C', 300: '#F87171' },
} as const;

/** Shape of a fully-resolved color theme. */
export interface ColorTheme {
  bg: string;
  surface: string;
  surfaceAlt: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  accent: string;
  onAccent: string;
  accentSoft: string; // tinted background for accent chips/fills
  secondary: string;
  onSecondary: string;
  success: string;
  atRisk: string;
  danger: string;
  overlay: string;
  /** Series colors for the compounding chart: [good habit, neutral baseline]. */
  chartGood: string;
  chartBaseline: string;
}

export const lightColors: ColorTheme = {
  bg: palette.ink[25],
  surface: palette.ink[0],
  surfaceAlt: palette.ink[50],
  textPrimary: palette.ink[800],
  textSecondary: palette.ink[600],
  textMuted: palette.ink[500],
  border: palette.ink[100],
  accent: palette.clay[500],
  onAccent: palette.ink[0],
  accentSoft: palette.clay[50],
  secondary: palette.teal[500],
  onSecondary: palette.ink[0],
  success: palette.green[500],
  atRisk: palette.amber[500],
  danger: palette.red[500],
  overlay: 'rgba(16, 21, 27, 0.45)',
  chartGood: palette.clay[500],
  chartBaseline: palette.ink[300],
};

export const darkColors: ColorTheme = {
  bg: palette.ink[900],
  surface: palette.ink.surfaceDark,
  surfaceAlt: palette.ink.surfaceAltDark,
  textPrimary: '#F2F5F8',
  textSecondary: palette.ink[300],
  textMuted: palette.ink[400],
  border: palette.ink.borderDark,
  accent: palette.clay[300],
  onAccent: palette.ink[950],
  accentSoft: 'rgba(232, 160, 126, 0.16)',
  secondary: palette.teal[300],
  onSecondary: palette.ink[950],
  success: palette.green[300],
  atRisk: palette.amber[300],
  danger: palette.red[300],
  overlay: 'rgba(0, 0, 0, 0.6)',
  chartGood: palette.clay[300],
  chartBaseline: palette.ink[500],
};

/** Modular type scale (roles → size/line-height/weight). */
export const typography = {
  display: { fontSize: 34, lineHeight: 40, fontWeight: '700' as const },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700' as const },
  heading: { fontSize: 20, lineHeight: 26, fontWeight: '600' as const },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
  bodyStrong: { fontSize: 16, lineHeight: 24, fontWeight: '600' as const },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600' as const },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '500' as const },
};
export type TypeRole = keyof typeof typography;

/** 4-pt spacing scale. */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 28,
  pill: 999,
} as const;

/** Elevation presets (cross-platform: iOS shadow + Android elevation). */
export const elevation = {
  none: {},
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  raised: {
    shadowColor: '#000',
    shadowOpacity: 0.16,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
} as const;

/** Motion tokens. Durations are halved/zeroed when reduced-motion is on. */
export const motion = {
  duration: { instant: 0, fast: 140, base: 240, slow: 420 },
  easing: { standard: [0.2, 0, 0, 1] as const, decelerate: [0, 0, 0, 1] as const },
} as const;
