import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { useStoredState } from '../hooks/useStoredState';
import { en } from './en';
import { ru, type Dictionary } from './ru';
import { uk } from './uk';

const dictionaries = { ru, uk, en } satisfies Record<string, Dictionary>;

export type Language = keyof typeof dictionaries;

/** `label` is what the switcher shows, `name` is what screen readers announce. */
export const languages: { id: Language; label: string; name: string }[] = [
  { id: 'ru', label: 'RU', name: 'Русский' },
  { id: 'uk', label: 'UA', name: 'Українська' },
  { id: 'en', label: 'EN', name: 'English' },
];

const parseLanguage = (stored: unknown): Language =>
  languages.find((language) => language.id === stored)?.id ?? 'ru';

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
    document.title = t.meta.title;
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
