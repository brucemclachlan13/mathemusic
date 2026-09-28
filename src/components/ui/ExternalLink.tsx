import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { useTranslation } from '../../i18n/useTranslation';

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  /** mailto: links don't open "in a new tab" — set false to skip that behavior and the suffix. */
  newTab?: boolean;
}

export function ExternalLink({ href, children, newTab = true, ...rest }: ExternalLinkProps) {
  const { t } = useTranslation();

  return (
    <a href={href} {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
      {newTab && <span className="sr-only">{t.common.opensInNewTab}</span>}
    </a>
  );
}
