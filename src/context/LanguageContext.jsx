import React, { createContext, useContext, useMemo, useState } from 'react';
import { APP_LANGUAGES } from '../utils/uiTranslation';

const LanguageContext = createContext(null);

export function readSavedLanguage(storage = globalThis.localStorage) {
  try {
    const saved = storage?.getItem('foodlens_language');
    return APP_LANGUAGES.some(({ id }) => id === saved) ? saved : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }) {
  const [language, setSelectedLanguage] = useState(readSavedLanguage);
  const setLanguage = (nextLanguage) => {
    if (!APP_LANGUAGES.some(({ id }) => id === nextLanguage)) return;
    setSelectedLanguage(nextLanguage);
    try { globalThis.localStorage?.setItem('foodlens_language', nextLanguage); } catch { /* Keep the current session language. */ }
  };
  const value = useMemo(() => ({ language, setLanguage }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider.');
  return context;
}
