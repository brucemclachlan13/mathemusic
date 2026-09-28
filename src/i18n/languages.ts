import { en } from './locales/en';

export const AVAILABLE_LANGUAGES = [
  { code: 'en', nativeName: 'English', load: () => Promise.resolve(en) },
  { code: 'af', nativeName: 'Afrikaans', load: () => import('./locales/af').then((m) => m.af) },
  // Remaining official South African languages, for when locale files are added:
  // { code: 'zu', nativeName: 'isiZulu', load: () => import('./locales/zu').then((m) => m.zu) },
  // { code: 'xh', nativeName: 'isiXhosa', load: () => import('./locales/xh').then((m) => m.xh) },
  // { code: 'st', nativeName: 'Sesotho', load: () => import('./locales/st').then((m) => m.st) },
  // { code: 'nso', nativeName: 'Sepedi', load: () => import('./locales/nso').then((m) => m.nso) },
  // { code: 'tn', nativeName: 'Setswana', load: () => import('./locales/tn').then((m) => m.tn) },
  // { code: 'ts', nativeName: 'Xitsonga', load: () => import('./locales/ts').then((m) => m.ts) },
  // { code: 'ss', nativeName: 'siSwati', load: () => import('./locales/ss').then((m) => m.ss) },
  // { code: 've', nativeName: 'Tshivenḓa', load: () => import('./locales/ve').then((m) => m.ve) },
  // { code: 'nr', nativeName: 'isiNdebele', load: () => import('./locales/nr').then((m) => m.nr) },
] as const;

export type LanguageCode = (typeof AVAILABLE_LANGUAGES)[number]['code'];

const SUPPORTED_CODES: readonly string[] = AVAILABLE_LANGUAGES.map((l) => l.code);

function isSupportedCode(code: string): code is LanguageCode {
  return SUPPORTED_CODES.includes(code);
}

/**
 * Pure so it's trivially testable without touching real `navigator`/`localStorage`.
 * Preference order: stored value → best `navigator.languages` prefix match → English.
 */
export function resolveInitialLanguage(
  stored: string | null,
  navigatorLanguages: readonly string[],
): LanguageCode {
  if (stored && isSupportedCode(stored)) return stored;

  for (const navLang of navigatorLanguages) {
    const prefix = navLang.split('-')[0].toLowerCase();
    if (isSupportedCode(prefix)) return prefix;
  }

  return 'en';
}
