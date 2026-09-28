import type { ReactNode } from 'react';
import { useTranslation } from '../i18n/useTranslation';

interface InfoPageLayoutProps {
  title: string;
  children: ReactNode;
}

export function InfoPageLayout({ title, children }: InfoPageLayoutProps) {
  const { t } = useTranslation();

  return (
    <main className="mx-auto flex max-w-2xl flex-1 flex-col gap-4 px-3 py-4 text-mm-ink">
      <a
        href="#play"
        className="flex h-11 w-fit items-center justify-center rounded-cell border-2 border-mm-ink bg-mm-paper px-4 font-extrabold uppercase tracking-tight text-mm-ink"
      >
        {t.common.backToMatheMusic}
      </a>
      <h1 className="text-2xl font-extrabold uppercase tracking-tight text-mm-ink">{title}</h1>
      {children}
    </main>
  );
}
