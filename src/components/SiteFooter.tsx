import type { Route } from '../lib/route';
import { useTranslation } from '../i18n/useTranslation';

interface SiteFooterProps {
  currentRoute: Route;
}

export function SiteFooter({ currentRoute }: SiteFooterProps) {
  const { t } = useTranslation();

  const links: { label: string; href: string; route: Route }[] = [
    { label: t.footer.play, href: '#play', route: 'app' },
    { label: t.footer.about, href: '#about', route: 'about' },
    { label: t.footer.resources, href: '#resources', route: 'resources' },
  ];

  return (
    <footer className="border-t-2 border-mm-ink bg-mm-paper px-3 py-2">
      <nav aria-label={t.footer.navAriaLabel} className="flex items-center justify-center gap-4">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            aria-current={currentRoute === link.route ? 'page' : undefined}
            className="flex h-11 items-center justify-center px-2 text-xs font-extrabold uppercase tracking-tight text-mm-ink aria-[current=page]:text-mm-teal"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <p className="pb-1 text-center text-[11px] text-mm-muted">{t.footer.credit}</p>
    </footer>
  );
}
