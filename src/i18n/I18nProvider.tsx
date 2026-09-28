import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { I18nContext } from './context';
import type { I18nValue } from './context';
import { AVAILABLE_LANGUAGES, resolveInitialLanguage } from './languages';
import type { LanguageCode } from './languages';
import { readStoredLanguage, writeLanguage } from './languageStorage';
import { en } from './locales/en';
import type { Translations } from './types';

interface I18nProviderProps {
  children: ReactNode;
}

export function I18nProvider({ children }: I18nProviderProps) {
  const [lang, setLang] = useState<LanguageCode>(() =>
    resolveInitialLanguage(readStoredLanguage(), navigator.languages),
  );
  const [t, setT] = useState<Translations>(en);
  // The last language whose bundle actually finished loading, so a failed
  // load can fall back to it instead of leaving `lang` pointing at strings that never arrived.
  const lastLoadedLangRef = useRef<LanguageCode>('en');

  useEffect(() => {
    let cancelled = false;
    const entry = AVAILABLE_LANGUAGES.find((l) => l.code === lang);
    if (!entry) return;

    entry
      .load()
      .then((translations) => {
        if (cancelled) return;
        setT(translations);
        lastLoadedLangRef.current = lang;
        // Set together with `t`, not eagerly on `lang`: otherwise a returning user whose
        // stored/detected language is non-English gets `<html lang="af">` announced by
        // assistive tech while the still-loading page renders English text underneath.
        document.documentElement.lang = lang;
      })
      .catch(() => {
        if (cancelled) return;
        // Never leave <html lang="af"> showing English text (or vice versa) after a failed switch.
        if (lang !== lastLoadedLangRef.current) setLang(lastLoadedLangRef.current);
      });

    return () => {
      cancelled = true;
    };
  }, [lang]);

  useEffect(() => {
    writeLanguage(lang);
  }, [lang]);

  // BeatCell and other memoized components downstream would re-render on every
  // provider render if this value weren't stable across renders that don't change lang/t.
  const value: I18nValue = useMemo(() => ({ t, lang, setLang }), [lang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
