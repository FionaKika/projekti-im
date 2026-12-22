import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { palettes, type Palette, type ThemeName } from '../design/tokens';

type ThemeContextValue = {
  theme: ThemeName;
  palette: Palette;
  setTheme: (theme: ThemeName) => void;
};

const THEME_KEY = 'pricely.theme';
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>('emerald');

  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem(THEME_KEY).then((savedTheme) => {
      if (active && (savedTheme === 'dark' || savedTheme === 'emerald' || savedTheme === 'lavender' || savedTheme === 'burgundy')) {
        setThemeState(savedTheme);
      }
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  const setTheme = useCallback((nextTheme: ThemeName) => {
    setThemeState(nextTheme);
    void AsyncStorage.setItem(THEME_KEY, nextTheme).catch(() => undefined);
  }, []);

  const value = useMemo<ThemeContextValue>(() => ({ theme, palette: palettes[theme], setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme duhet të përdoret brenda ThemeProvider.');
  return context;
}
