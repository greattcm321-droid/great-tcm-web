import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Language, LocalizedText } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

const STORAGE_KEY = 'great_tcm_lang';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (typeof TRANSLATIONS)['zh-HK'];
  pick: (item: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'zh-HK' || saved === 'en-US') {
      return saved;
    }
  } catch {
    // Ignore storage read failures in restricted contexts
  }
  return 'zh-HK';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'zh-HK' ? 'en-US' : 'zh-HK');
  }, [language, setLanguage]);

  const pick = useCallback(
    (item: LocalizedText): string => (language === 'zh-HK' ? item.zh : item.en),
    [language]
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value: LanguageContextValue = {
    language,
    setLanguage,
    toggleLanguage,
    t: TRANSLATIONS[language],
    pick,
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
