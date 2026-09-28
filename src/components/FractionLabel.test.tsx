import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FractionLabel } from './FractionLabel';

describe('FractionLabel', () => {
  it('shows the numerator and denominator', () => {
    render(<FractionLabel fraction={{ numerator: 3, denominator: 4 }} />);
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
  });

  it('shows a simplified hint when the fraction reduces', () => {
    const { container } = render(<FractionLabel fraction={{ numerator: 2, denominator: 4 }} />);
    expect(container).toHaveTextContent('=1/2');
  });

  it('omits the simplified hint when already in lowest terms', () => {
    const { container } = render(<FractionLabel fraction={{ numerator: 3, denominator: 4 }} />);
    expect(container).not.toHaveTextContent('=');
  });

  it('omits the simplified hint above 8 beats per bar even if reducible', () => {
    const { container } = render(<FractionLabel fraction={{ numerator: 4, denominator: 16 }} />);
    expect(container).not.toHaveTextContent('=');
  });
});
