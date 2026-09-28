import { LanguageSelector } from './LanguageSelector';
import { useTranslation } from '../i18n/useTranslation';

export function Header() {
  const { t } = useTranslation();

  return (
    <header className="relative">
      <img
        src="/images/mathemusic-header.png"
        alt={t.common.headerImageAlt}
        className="h-auto w-full"
        fetchPriority="high"
      />
      <LanguageSelector className="absolute right-2 top-2 z-10 shadow-md" />
    </header>
  );
}
