import { createContext, useContext, useMemo, type ReactNode } from 'react';

import { palettes, type Palette } from '../design/tokens';

type ThemeContextValue = {
  theme: 'dark';
  palette: Palette;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const value = useMemo<ThemeContextValue>(() => ({ theme: 'dark', palette: palettes.dark }), []);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme duhet të përdoret brenda ThemeProvider.');
  return context;
}
