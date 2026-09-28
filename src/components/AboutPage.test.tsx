import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AboutPage } from './AboutPage';
import { CC_LICENSE_URL, CONTACT_EMAIL, RELATED_LINKS } from '../constants/about';

describe('AboutPage', () => {
  it('renders exactly one h1, from InfoPageLayout', () => {
    render(<AboutPage />);

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'About MatheMusic' })).toBeInTheDocument();
  });

  it('renders one h2 per section', () => {
    render(<AboutPage />);

    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4);
  });

  it('lists all four SANCP objectives', () => {
    render(<AboutPage />);

    const lists = screen.getAllByRole('list');
    const objectivesList = lists.find((list) => list.textContent?.includes('in-service support'));
    expect(objectivesList?.querySelectorAll('li')).toHaveLength(4);
  });

  it('renders both images with non-empty alt text', () => {
    render(<AboutPage />);

    const sancLogo = screen.getByAltText('South African Numeracy Chair Project logo');
    const ccLogo = screen.getByAltText('Creative Commons Attribution-NonCommercial-ShareAlike 4.0 licence');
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

    const ccLink = screen.getByRole('link', {
      name: /Creative Commons Attribution-NonCommercial-ShareAlike 4\.0 International License/,
    });
    expect(ccLink).toHaveAttribute('href', CC_LICENSE_URL);
    expect(ccLink).toHaveAttribute('target', '_blank');
    expect(ccLink.getAttribute('rel')).toContain('noopener');
  });
});
