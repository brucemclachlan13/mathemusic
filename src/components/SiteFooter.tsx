import type { Route } from '../lib/route';

interface SiteFooterProps {
  currentRoute: Route;
}

const LINKS: { label: string; href: string; route: Route }[] = [
  { label: 'Play', href: '#play', route: 'app' },
  { label: 'About', href: '#about', route: 'about' },
  { label: 'Resources', href: '#resources', route: 'resources' },
];

export function SiteFooter({ currentRoute }: SiteFooterProps) {
  return (
    <footer className="border-t-2 border-mm-ink bg-mm-paper px-3 py-2">
      <nav aria-label="MatheMusic" className="flex items-center justify-center gap-4">
        {LINKS.map((link) => (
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
      <p className="pb-1 text-center text-[11px] text-mm-muted">
        A research project with the South African Numeracy Chair Project, Rhodes University
      </p>
    </footer>
  );
}
