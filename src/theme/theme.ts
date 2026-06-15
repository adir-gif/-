import {
  ColorTheme,
  darkColors,
  elevation,
  lightColors,
  motion,
  radius,
  spacing,
  typography,
} from './tokens';

export type ThemeMode = 'light' | 'dark';

/** A fully-resolved theme handed to every component via context. */
export interface Theme {
  mode: ThemeMode;
  colors: ColorTheme;
  spacing: typeof spacing;
  radius: typeof radius;
  elevation: typeof elevation;
  typography: typeof typography;
  motion: typeof motion;
  /** When true, animations collapse to instant transitions. */
  reducedMotion: boolean;
}

export function buildTheme(mode: ThemeMode, reducedMotion: boolean): Theme {
  return {
    mode,
    colors: mode === 'dark' ? darkColors : lightColors,
    spacing,
    radius,
    elevation,
    typography,
    motion,
    reducedMotion,
  };
}
