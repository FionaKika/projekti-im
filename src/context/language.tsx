import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Language = 'sq' | 'en';

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (albanian: string, english: string) => string;
  categoryName: (category: string) => string;
};

const LANGUAGE_KEY = 'pricely.language';
const LanguageContext = createContext<LanguageContextValue | null>(null);

const categoryTranslations: Record<string, string> = {
  'Ushqime': 'Food',
  'Pije': 'Drinks',
  'Pastrimi': 'Cleaning',
  'Kujdes personal': 'Personal care',
  'Produkte shtëpiake': 'Household products',
  'Bulmet': 'Dairy',
  'Fruta dhe perime': 'Fruit and vegetables',
  'Ëmbëlsira': 'Sweets',
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('sq');

  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem(LANGUAGE_KEY).then((savedLanguage) => {
      if (active && (savedLanguage === 'sq' || savedLanguage === 'en')) {
        setLanguageState(savedLanguage);
      }
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    void AsyncStorage.setItem(LANGUAGE_KEY, nextLanguage).catch(() => undefined);
  }, []);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t: (albanian, english) => language === 'sq' ? albanian : english,
    categoryName: (category) => language === 'sq' ? category : categoryTranslations[category] ?? category,
  }), [language, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage duhet të përdoret brenda LanguageProvider.');
  return context;
}
