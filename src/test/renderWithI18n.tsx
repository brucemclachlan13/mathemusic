import { render } from '@testing-library/react';
import type { RenderOptions, RenderResult } from '@testing-library/react';
import type { ReactElement } from 'react';
import { I18nProvider } from '../i18n/I18nProvider';
import { writeLanguage } from '../i18n/languageStorage';
import type { LanguageCode } from '../i18n/languages';

interface RenderWithI18nOptions extends RenderOptions {
  /** Pre-seeds storage so I18nProvider's lazy init resolves to this language. */
  lang?: LanguageCode;
}

/**
 * Wraps `render` with a real `I18nProvider` for tests that need to exercise
 * actual language switching or provider behavior. Most component tests don't
 * need this — the context's default value is already English.
 */
export function renderWithI18n(ui: ReactElement, { lang, ...options }: RenderWithI18nOptions = {}): RenderResult {
  if (lang) writeLanguage(lang);
  return render(ui, { wrapper: I18nProvider, ...options });
}
