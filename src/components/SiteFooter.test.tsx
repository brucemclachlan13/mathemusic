import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteFooter } from './SiteFooter';

describe('SiteFooter', () => {
  it('renders Play, About and Resources links to their hashes', () => {
    render(<SiteFooter currentRoute="app" />);

    expect(screen.getByRole('link', { name: 'Play' })).toHaveAttribute('href', '#play');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
    expect(screen.getByRole('link', { name: 'Resources' })).toHaveAttribute('href', '#resources');
  });

  it('marks only the link matching currentRoute with aria-current="page"', () => {
    render(<SiteFooter currentRoute="about" />);

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Play' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: 'Resources' })).not.toHaveAttribute('aria-current');
  });

  it('exposes the nav with an accessible name', () => {
    render(<SiteFooter currentRoute="resources" />);

    expect(screen.getByRole('navigation', { name: 'MatheMusic' })).toBeInTheDocument();
  });
});
