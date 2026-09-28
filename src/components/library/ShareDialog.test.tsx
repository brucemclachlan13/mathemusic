import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ShareDialog } from './ShareDialog';
import { createInitialPattern } from '../../state/patternReducer';

function defineNavigatorProp(name: 'clipboard' | 'share', value: unknown) {
  Object.defineProperty(navigator, name, { value, configurable: true });
}

afterEach(() => {
  defineNavigatorProp('clipboard', undefined);
  defineNavigatorProp('share', undefined);
  vi.restoreAllMocks();
});

describe('ShareDialog', () => {
  it('copies the share URL via the clipboard API and shows a persistent "Copied!" confirmation', async () => {
    // userEvent.setup() installs its own virtual clipboard, so our stub must be defined after it.
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    defineNavigatorProp('clipboard', { writeText });

    render(<ShareDialog pattern={createInitialPattern()} onClose={vi.fn()} />);

    const link = screen.getByLabelText('Shareable link') as HTMLInputElement;
    expect(link.value).toContain('#p=1.1.4.c.90.');

    await user.click(screen.getByRole('button', { name: 'Copy Link' }));

    expect(writeText).toHaveBeenCalledWith(link.value);
    expect(await screen.findByRole('button', { name: 'Copied!' })).toBeInTheDocument();
  });

  it('falls back to select-and-instruct when the clipboard API is unavailable', () => {
    // Plain fireEvent here (not userEvent) so nothing re-installs a virtual clipboard behind our back.
    defineNavigatorProp('clipboard', undefined);
    const selectSpy = vi.spyOn(HTMLInputElement.prototype, 'select').mockImplementation(() => {});

    render(<ShareDialog pattern={createInitialPattern()} onClose={vi.fn()} />);

    expect(screen.getByText(/select the link above and copy it manually/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Copy Link' }));

    expect(selectSpy).toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: 'Copied!' })).not.toBeInTheDocument();
  });

  it('shows a Share button that calls navigator.share when it exists', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    defineNavigatorProp('share', share);
    const user = userEvent.setup();

    render(<ShareDialog pattern={createInitialPattern()} onClose={vi.fn()} />);

    const shareButton = screen.getByRole('button', { name: 'Share…' });
    await user.click(shareButton);

    expect(share).toHaveBeenCalledWith(expect.objectContaining({ title: 'MatheMusic pattern' }));
  });

  it('omits the Share button when navigator.share does not exist', () => {
    defineNavigatorProp('share', undefined);
    render(<ShareDialog pattern={createInitialPattern()} onClose={vi.fn()} />);
    expect(screen.queryByRole('button', { name: /share…/i })).not.toBeInTheDocument();
  });
});
