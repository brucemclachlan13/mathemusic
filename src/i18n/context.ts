import { createContext } from 'react';
import { en } from './locales/en';
import type { LanguageCode } from './languages';
import type { Translations } from './types';

export interface I18nValue {
  t: Translations;
  lang: LanguageCode;
  setLang: (code: LanguageCode) => void;
}

// Default value is backed by English so components/tests that render without
// wrapping in <I18nProvider> (the ~11 existing component tests) keep working unchanged.
export const I18nContext = createContext<I18nValue>({
  t: en,
  lang: 'en',
  setLang: () => {},
});
