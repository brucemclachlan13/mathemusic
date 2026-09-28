import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SharedPatternBanner } from './SharedPatternBanner';
import { en } from '../../i18n/locales/en';

describe('SharedPatternBanner', () => {
  it('shows the loaded message and a Save button for the "loaded" variant', async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();
    render(<SharedPatternBanner variant="loaded" onSave={onSave} onDismiss={vi.fn()} />);

    expect(screen.getByText(en.banner.loaded)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: en.banner.saveToMyPatterns }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });

  it('shows the unreadable-link message and no Save button for the "invalid" variant', () => {
    render(<SharedPatternBanner variant="invalid" onSave={vi.fn()} onDismiss={vi.fn()} />);

    expect(screen.getByText(en.banner.invalid)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: en.banner.saveToMyPatterns })).not.toBeInTheDocument();
  });

  it('calls onDismiss when the close button is clicked', async () => {
    const onDismiss = vi.fn();
    const user = userEvent.setup();
    render(<SharedPatternBanner variant="loaded" onSave={vi.fn()} onDismiss={onDismiss} />);

    await user.click(screen.getByRole('button', { name: en.banner.dismiss }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
