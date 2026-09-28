import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SharedPatternBanner } from './SharedPatternBanner';

describe('SharedPatternBanner', () => {
  it('shows the loaded message and a Save button for the "loaded" variant', async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();
    render(<SharedPatternBanner variant="loaded" onSave={onSave} onDismiss={vi.fn()} />);

    expect(screen.getByText(/loaded a shared pattern/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Save to My Patterns' }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it('shows the unreadable-link message and no Save button for the "invalid" variant', () => {
    render(<SharedPatternBanner variant="invalid" onSave={vi.fn()} onDismiss={vi.fn()} />);

    expect(screen.getByText(/couldn't be read/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Save to My Patterns' })).not.toBeInTheDocument();
  });

  it('calls onDismiss when the close button is clicked', async () => {
    const onDismiss = vi.fn();
    const user = userEvent.setup();
    render(<SharedPatternBanner variant="loaded" onSave={vi.fn()} onDismiss={onDismiss} />);

    await user.click(screen.getByRole('button', { name: 'Dismiss' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
