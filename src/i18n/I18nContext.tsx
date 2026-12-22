import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { useStoredState } from '../hooks/useStoredState';
import { de } from './de';
import { en, type Dictionary } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { pl } from './pl';

const dictionaries = { en, de, fr, es, it, pl } satisfies Record<string, Dictionary>;

export type Language = keyof typeof dictionaries;

/** `label` is what the closed switcher shows, `name` is the language in its own words. */
export const languages: { id: Language; label: string; name: string }[] = [
  { id: 'en', label: 'EN', name: 'English' },
  { id: 'de', label: 'DE', name: 'Deutsch' },
  { id: 'fr', label: 'FR', name: 'Français' },
  { id: 'es', label: 'ES', name: 'Español' },
  { id: 'it', label: 'IT', name: 'Italiano' },
  { id: 'pl', label: 'PL', name: 'Polski' },
];

const parseLanguage = (stored: unknown): Language =>
  languages.find((language) => language.id === stored)?.id ?? 'en';

interface I18n {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Dictionary;
}

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useStoredState<Language>('zhar-testo:language', parseLanguage);
  const t = dictionaries[language];

  // index.html is static, so the language-dependent parts of <head> are updated here.
  useEffect(() => {
    document.documentElement.lang = language;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  }, [language, t]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside <I18nProvider>');
  return context;
}
