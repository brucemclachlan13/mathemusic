import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ShareDialog } from './ShareDialog';
import { createInitialPattern } from '../../state/patternReducer';
import { en } from '../../i18n/locales/en';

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

    const link = screen.getByLabelText(en.share.linkAria) as HTMLInputElement;
    expect(link.value).toContain('#p=1.1.4.c.90.');

    await user.click(screen.getByRole('button', { name: en.share.copyLink }));

    expect(writeText).toHaveBeenCalledWith(link.value);
    expect(await screen.findByRole('button', { name: en.share.copied })).toBeInTheDocument();
  });

  it('falls back to select-and-instruct when the clipboard API is unavailable', () => {
    // Plain fireEvent here (not userEvent) so nothing re-installs a virtual clipboard behind our back.
    defineNavigatorProp('clipboard', undefined);
    const selectSpy = vi.spyOn(HTMLInputElement.prototype, 'select').mockImplementation(() => {});

    render(<ShareDialog pattern={createInitialPattern()} onClose={vi.fn()} />);

    expect(screen.getByText(en.share.manualCopyHint)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: en.share.copyLink }));

    expect(selectSpy).toHaveBeenCalled();
    expect(screen.queryByRole('button', { name: en.share.copied })).not.toBeInTheDocument();
  });

  it('shows a Share button that calls navigator.share when it exists', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    defineNavigatorProp('share', share);
    const user = userEvent.setup();

    render(<ShareDialog pattern={createInitialPattern()} onClose={vi.fn()} />);

    const shareButton = screen.getByRole('button', { name: en.share.shareEllipsis });
    await user.click(shareButton);

    expect(share).toHaveBeenCalledWith(expect.objectContaining({ title: en.share.shareTitle }));
  });

  it('omits the Share button when navigator.share does not exist', () => {
    defineNavigatorProp('share', undefined);
    render(<ShareDialog pattern={createInitialPattern()} onClose={vi.fn()} />);
    expect(screen.queryByRole('button', { name: en.share.shareEllipsis })).not.toBeInTheDocument();
  });
});
