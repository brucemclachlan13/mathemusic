import { AVAILABLE_LANGUAGES } from '../i18n/languages';
import type { LanguageCode } from '../i18n/languages';
import { useTranslation } from '../i18n/useTranslation';

interface LanguageSelectorProps {
  className?: string;
}

// A plain native <select>, deliberately not a custom dropdown — Modal.tsx has no
// focus trap, and a hand-rolled listbox would need real accessibility work for no benefit here.
export function LanguageSelector({ className = '' }: LanguageSelectorProps) {
  const { t, lang, setLang } = useTranslation();

  return (
    <select
      aria-label={t.language.selectorLabel}
      value={lang}
      onChange={(e) => setLang(e.target.value as LanguageCode)}
      className={`h-11 rounded-cell border-2 border-mm-ink bg-mm-paper px-2 text-sm font-extrabold text-mm-ink ${className}`}
    >
      {AVAILABLE_LANGUAGES.map(({ code, nativeName }) => (
        <option key={code} value={code} lang={code}>
          {nativeName}
        </option>
      ))}
    </select>
  );
}
