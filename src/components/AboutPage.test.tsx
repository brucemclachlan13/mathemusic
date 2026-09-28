import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AboutPage } from './AboutPage';
import { CC_LICENSE_URL, CONTACT_EMAIL, RELATED_LINKS } from '../constants/about';
import { en } from '../i18n/locales/en';

describe('AboutPage', () => {
  it('renders exactly one h1, from InfoPageLayout', () => {
    render(<AboutPage />);

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: en.about.pageTitle })).toBeInTheDocument();
  });

  it('renders one h2 per section', () => {
    render(<AboutPage />);

    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4);
  });

  it('lists all four SANCP objectives', () => {
    render(<AboutPage />);

    const lists = screen.getAllByRole('list');
    const objectivesList = lists.find((list) => list.textContent?.includes(en.about.objectives[0]));
    expect(objectivesList?.querySelectorAll('li')).toHaveLength(4);
  });

  it('renders both images with non-empty alt text', () => {
    render(<AboutPage />);

    const sancLogo = screen.getByAltText(en.about.sancLogoAlt);
    const ccLogo = screen.getByAltText(en.about.ccLogoAlt);
    expect(sancLogo).toBeInTheDocument();
    expect(ccLogo).toBeInTheDocument();
  });

  it('renders related links to the expected SANCP URLs, as external links', () => {
    render(<AboutPage />);

    const anchors = screen.getAllByRole('link');
    for (const link of RELATED_LINKS) {
      const anchor = anchors.find((a) => a.getAttribute('href') === link.href);
      expect(anchor).toBeDefined();
      expect(anchor).toHaveAttribute('target', '_blank');
      expect(anchor?.getAttribute('rel')).toContain('noopener');
    }
  });

  it('renders a mailto link to the contact email', () => {
    render(<AboutPage />);

    const mailLink = screen.getByRole('link', { name: CONTACT_EMAIL });
    expect(mailLink).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
  });

  it('renders the CC license as an external link', () => {
    render(<AboutPage />);

    const ccLink = screen.getByRole('link', { name: new RegExp(en.about.ccLicenseLinkText) });
    expect(ccLink).toHaveAttribute('href', CC_LICENSE_URL);
    expect(ccLink).toHaveAttribute('target', '_blank');
    expect(ccLink.getAttribute('rel')).toContain('noopener');
  });
});
