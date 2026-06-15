import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useSettings } from '@/store/selectors';
import { buildTheme, Theme, ThemeMode } from './theme';

const ThemeContext = createContext<Theme>(buildTheme('light', false));

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const settings = useSettings();
  const systemScheme = useColorScheme();

  const mode: ThemeMode =
    settings.themePreference === 'system'
      ? systemScheme === 'dark'
        ? 'dark'
        : 'light'
      : settings.themePreference;

  const theme = useMemo(
    () => buildTheme(mode, settings.reducedMotion),
    [mode, settings.reducedMotion],
  );

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

/** Access the active, fully-resolved theme. */
export function useTheme(): Theme {
  return useContext(ThemeContext);
}
