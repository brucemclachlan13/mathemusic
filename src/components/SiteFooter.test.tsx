import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteFooter } from './SiteFooter';
import { en } from '../i18n/locales/en';

describe('SiteFooter', () => {
  it('renders Play, About and Resources links to their hashes', () => {
    render(<SiteFooter currentRoute="app" />);

    expect(screen.getByRole('link', { name: en.footer.play })).toHaveAttribute('href', '#play');
    expect(screen.getByRole('link', { name: en.footer.about })).toHaveAttribute('href', '#about');
    expect(screen.getByRole('link', { name: en.footer.resources })).toHaveAttribute('href', '#resources');
  });

  it('marks only the link matching currentRoute with aria-current="page"', () => {
    render(<SiteFooter currentRoute="about" />);

    expect(screen.getByRole('link', { name: en.footer.about })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: en.footer.play })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: en.footer.resources })).not.toHaveAttribute('aria-current');
  });

  it('exposes the nav with an accessible name', () => {
    render(<SiteFooter currentRoute="resources" />);

    expect(screen.getByRole('navigation', { name: en.footer.navAriaLabel })).toBeInTheDocument();
  });
});
