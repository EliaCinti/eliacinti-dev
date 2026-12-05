import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { COPY, type SiteCopy } from '../data/copy';
import type { Language } from '../data/projects';

export type Theme = 'light' | 'dark';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  copy: SiteCopy;
}

const AppContext = createContext<AppContextValue | null>(null);

function getInitialLang(): Language {
  try {
    const stored = localStorage.getItem('ec-lang');
    if (stored === 'it' || stored === 'en') return stored;
    if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('en')) {
      return 'en';
    }
  } catch {
    // Fallback to Italian if storage is unavailable
  }
  return 'it';
}

function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem('ec-theme');
    if (stored === 'light' || stored === 'dark') return stored;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback to light if storage is unavailable
  }
  return 'light';
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem('ec-lang', next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('ec-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('ec-theme')) {
          setTheme(event.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(event.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const currentCopy = COPY[lang];
    document.documentElement.lang = lang;
    document.title = currentCopy.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', currentCopy.metaDescription);
    }
  }, [lang]);

  return (
    <AppContext.Provider value={{ lang, setLang, theme, toggleTheme, copy: COPY[lang] }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
