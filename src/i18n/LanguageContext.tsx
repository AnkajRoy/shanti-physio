import { useEffect, useState, type ReactNode } from 'react';
import { translations } from './translations';
import type { AppLanguage } from './types';
import { LanguageContext } from './useLanguage';

const STORAGE_KEY = 'shanti_physio_lang';

function readStoredLanguage(): AppLanguage {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'en' || raw === 'hi' || raw === 'bn') return raw;
  } catch {
    // Ignore storage errors in private/restricted browsers
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(() =>
    typeof window === 'undefined' ? 'en' : readStoredLanguage(),
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in private/restricted browsers
    }
  }, [lang]);

  const setLang = (next: AppLanguage) => setLangState(next);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}
