'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { Language } from './i18n';

type Theme = 'light' | 'dark';

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('es');
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    const savedLang = localStorage.getItem('lang') as Language | null;
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    const prefersLight = !window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedLang) setLang(savedLang);
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      setTheme(prefersLight ? 'light' : 'dark');
    }
    setMounted(true);
  }, []);

  // Persist language
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('lang', lang);
  }, [lang, mounted]);

  // Persist theme
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme, mounted]);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <AppContext.Provider value={{ lang, setLang, theme, setTheme }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
